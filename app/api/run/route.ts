import { NextResponse } from "next/server";
import { weightedScore, recommendAction } from "@/lib/scoring";
import type { RadarCompany, Category, Action, RunMeta } from "@/lib/radar-data";

type RawCandidate = {
  name: string;
  url: string;
  description: string;
  source: "github" | "hn";
  stars?: number;
  forks?: number;
  last_updated?: string;
};

function uniqByUrl(items: RawCandidate[]) {
  const seen = new Set<string>();
  const out: RawCandidate[] = [];
  for (const it of items) {
    if (seen.has(it.url)) continue;
    seen.add(it.url);
    out.push(it);
  }
  return out;
}

const PRESET_KEYWORDS: Record<string, string[]> = {
  "ai-infra": ["inference", "serving", "gpu", "edge", "gateway", "latency"],
  "ai-dev-tools": ["sdk", "prompt", "eval", "observability", "tracing", "guardrails"],
  "ai-agents": ["agent", "orchestration", "workflow", "tools", "planner", "multi-agent"],
  "ai-data": ["rag", "retrieval", "vector", "embedding", "index", "pipeline", "connector"],
  "full-scan": ["inference", "rag", "agent", "eval", "gateway", "edge", "vector", "observability"],
};

async function fetchGitHubCandidates(keywords: string[], maxPerSource: number): Promise<RawCandidate[]> {
  if (keywords.length === 0) return [];
  const q = keywords.map((k) => `"${k.trim()}"`).join(" OR ");
  const query = `${q} in:name,description,readme stars:>200 pushed:>2024-01-01`;

  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${Math.min(
    maxPerSource,
    25
  )}`;

  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    cache: "no-store",
  });

  if (!res.ok) return [];

  const data = await res.json();
  const items = (data.items ?? []) as any[];

  return items.map((r) => ({
    name: r.full_name,
    url: r.html_url,
    description: r.description ?? "",
    source: "github",
    stars: r.stargazers_count ?? 0,
    forks: r.forks_count ?? 0,
    last_updated: r.pushed_at ?? r.updated_at ?? "",
  }));
}

async function fetchHNCandidates(keywords: string[], maxPerSource: number): Promise<RawCandidate[]> {
  if (keywords.length === 0) return [];
  const q = keywords.slice(0, 3).join(" OR ");
  const url = `https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(q)}&tags=story&hitsPerPage=${Math.min(
    maxPerSource,
    25
  )}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];

  const data = await res.json();
  const hits = (data.hits ?? []) as any[];

  return hits
    .filter((h) => h.url)
    .map((h) => ({
      name: h.title,
      url: h.url,
      description: h.story_text ?? "",
      source: "hn",
      last_updated: h.created_at ?? "",
    }));
}

function pickCategory(text: string): Category {
  const t = text.toLowerCase();

  const rules: Array<{ category: Category; keywords: string[] }> = [
    { category: "Observability", keywords: ["eval", "evaluation", "observability", "tracing", "monitor", "guardrail"] },
    { category: "Vector DB", keywords: ["vector", "embedding", "retrieval", "rag", "index", "chunk"] },
    { category: "Inference", keywords: ["inference", "serving", "gpu", "cuda", "throughput", "batch"] },
    { category: "AI Gateway", keywords: ["gateway", "router", "rate limit", "caching", "policy"] },
    { category: "Agent Framework", keywords: ["agent", "orchestration", "workflow", "tools", "planner", "multi-agent"] },
    { category: "Fine-tuning", keywords: ["fine-tune", "finetune", "lora", "sft", "rlhf"] },
    { category: "Data Pipeline", keywords: ["etl", "pipeline", "connector", "streaming", "cdc"] },
    { category: "Edge AI", keywords: ["edge", "wasm", "webassembly", "low latency", "realtime", "streaming"] },
    { category: "Model Serving", keywords: ["endpoint", "autoscaling", "deployment", "inference server"] },
  ];

  let best: { category: Category; score: number } = { category: "Inference", score: 0 };
  for (const rule of rules) {
    const score = rule.keywords.reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
    if (score > best.score) best = { category: rule.category, score };
  }
  return best.score === 0 ? "Inference" : best.category;
}

function momentumFromDate(lastUpdated?: string, source?: string): "rising" | "stable" | "declining" {
  if (source === "hn") return "rising";
  if (!lastUpdated) return "stable";
  const ts = Date.parse(lastUpdated);
  if (Number.isNaN(ts)) return "stable";

  const days = (Date.now() - ts) / (1000 * 60 * 60 * 24);
  if (days <= 30) return "rising";
  if (days <= 180) return "stable";
  return "declining";
}

function confidenceFromSignals(c: RawCandidate): "high" | "medium" | "low" {
  if (c.source === "github") {
    const stars = c.stars ?? 0;
    if (stars >= 15000) return "high";
    if (stars >= 4000) return "medium";
    return "low";
  }
  return "medium";
}

function overlapRisk(category: Category): "Low" | "Medium" | "High" {
  if (category === "Inference" || category === "AI Gateway" || category === "Model Serving") return "Medium";
  return "Low";
}

function whyVercel(category: Category): string[] {
  const map: Record<Category, string[]> = {
    Inference: ["Low-latency inference complements Vercel’s runtime", "AI Cloud compute/serving adjacency"],
    "Vector DB": ["Serverless-native retrieval for AI apps", "Could power managed RAG workflows"],
    Observability: ["Tracing/evals improve production reliability", "Natural DevEx layer for Vercel-hosted apps"],
    "AI Gateway": ["Routing, policy, caching for model calls", "Extends AI Cloud control plane"],
    "Fine-tuning": ["Productizes model customization flows", "Integrates with AI app lifecycle on Vercel"],
    "Data Pipeline": ["Connectors + streaming into AI apps", "Supports enterprise data access patterns"],
    "Agent Framework": ["Rises with agentic app patterns", "TS-first frameworks align with Vercel devs"],
    "Edge AI": ["Pairs with Vercel’s edge strengths", "Enables realtime global AI UX"],
    "Model Serving": ["Managed endpoints + autoscaling", "AI Cloud infra adjacency"],
  };
  return map[category];
}

function scoresFromSignals(c: RawCandidate, category: Category) {
  const stars = c.stars ?? 0;
  const dev_love = c.source === "github" ? (stars > 20000 ? 5 : stars > 8000 ? 4 : stars > 2000 ? 3 : 2) : 3;
  const adjacency =
    category === "Observability" || category === "AI Gateway" || category === "Agent Framework" ? 5 :
    category === "Edge AI" ? 4 : 3;
  const edge_fit = category === "Edge AI" ? 5 : category === "Observability" || category === "AI Gateway" ? 4 : 3;

  const integration_feasibility = c.source === "github" ? 4 : 3;
  const defensibility = dev_love >= 4 ? 4 : 3;
  const deal_feasibility = c.source === "github" ? 3 : 2;

  return { adjacency, dev_love, edge_fit, integration_feasibility, defensibility, deal_feasibility };
}

function actionFromRecommendation(rec: string): Action {
  if (rec === "M&A now") return "Acquire";
  if (rec === "Venture now") return "Invest";
  if (rec === "Partner now") return "Partner";
  return "Monitor";
}

export async function POST(req: Request) {
  const body = await req.json();

  const preset = String(body.preset ?? "ai-infra");
  const keywordsRaw = String(body.keywords ?? "");
  const maxPerSource = Math.max(5, Math.min(25, Number(body.maxPerSource ?? 25)));

  let keywords = keywordsRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 8);

  if (keywords.length === 0) {
    keywords = PRESET_KEYWORDS[preset] ?? PRESET_KEYWORDS["ai-infra"];
  }

  const [gh, hn] = await Promise.all([
    fetchGitHubCandidates(keywords, maxPerSource),
    fetchHNCandidates(keywords, maxPerSource),
  ]);

  const candidates = uniqByUrl([...gh, ...hn]).slice(0, 60);

  const mapped: Omit<RadarCompany, "rank">[] = candidates.map((c, i) => {
    const text = `${c.name} ${c.description}`;
    const category = pickCategory(text);

    const s = scoresFromSignals(c, category);
    const total_1_to_5 = weightedScore(s);
    const total_score = Math.round((total_1_to_5 / 5) * 100);

    const rec = recommendAction({
      total_score: total_1_to_5,
      deal_feasibility: s.deal_feasibility,
      stage_est: c.source === "github" ? "OSS-only" : "Unknown",
      integration_feasibility: s.integration_feasibility,
      overlap_risk: overlapRisk(category),
    });

    const breakdown = {
      adjacency: Math.round((s.adjacency / 5) * 100),
      dev_love: Math.round((s.dev_love / 5) * 100),
      edge_fit: Math.round((s.edge_fit / 5) * 100),
      integration_feasibility: Math.round((s.integration_feasibility / 5) * 100),
      defensibility: Math.round((s.defensibility / 5) * 100),
      deal_feasibility: Math.round((s.deal_feasibility / 5) * 100),
    };

    return {
      id: `${i}-${encodeURIComponent(c.url)}`,
      name: c.name,
      url: c.url,
      category,
      total_score,
      recommended_action: actionFromRecommendation(rec),
      momentum: momentumFromDate(c.last_updated, c.source),
      confidence: confidenceFromSignals(c),
      why_vercel: whyVercel(category),
      summary: c.description || "Unknown",
      integration_surface: c.source === "github" ? "SDK/OSS" : "API",
      overlap_risk: overlapRisk(category),
      stage_est: c.source === "github" ? "OSS-only" : "Unknown",
      team_est: "Unknown",
      sources: [{ label: c.source === "github" ? "GitHub" : "Hacker News", url: c.url }],
      breakdown,
    };
  });

  mapped.sort((a, b) => b.total_score - a.total_score);
  const targets: RadarCompany[] = mapped.map((t, idx) => ({ ...t, rank: idx + 1 }));

  const meta: RunMeta = {
    mode: "no-LLM",
    candidates_count: candidates.length,
    sources_used: ["GitHub", "HN"],
    last_run: new Date().toISOString(),
  };

  return NextResponse.json({ targets, meta });
}
