import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI Cloud Radar — Walkthrough",
  description:
    "How the Corp Dev AI Cloud Radar works: workflow, scoring model, action rules, and roadmap.",
}

/* ── tiny helper components ────────────────────────────────────────── */

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-3 mt-10 text-sm font-semibold uppercase tracking-wide text-foreground first:mt-0">
      {children}
    </h2>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5 pl-4 text-[13px] leading-relaxed text-muted-foreground">
      {items.map((t) => (
        <li key={t} className="list-disc marker:text-border">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground">
      {children}
    </span>
  )
}

/* ── page ──────────────────────────────────────────────────────────── */

export default function WalkthroughPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* ── top bar ──────────────────────────────────────────────── */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border px-5">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold tracking-tight text-foreground">
            AI Cloud Radar
          </h1>
          <span className="text-xs text-muted-foreground">Walkthrough</span>
        </div>
        <Link
          href="/"
          className="text-xs text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          Back to Radar
        </Link>
      </header>

      {/* ── body ─────────────────────────────────────────────────── */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">

        {/* 1 — Problem ─────────────────────────────────────────── */}
        <SectionHeading id="problem">Problem</SectionHeading>
        <Bullets
          items={[
            "Corp Dev spends hours manually searching GitHub, Hacker News, and Twitter for AI cloud startups.",
            "No consistent scoring framework — decisions rely on gut feel and stale spreadsheets.",
            "High-signal companies slip through the cracks between quarterly reviews.",
            "AI Cloud Radar automates sourcing, structures every signal into a repeatable score, and surfaces a prioritised action list.",
          ]}
        />

        {/* 2 — Workflow ────────────────────────────────────────── */}
        <SectionHeading id="workflow">Workflow</SectionHeading>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {["Source", "Structure", "Prioritize", "Act"].map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <Pill>{step}</Pill>
              {i < 3 && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-border">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          ))}
        </div>
        <Bullets
          items={[
            "Source: query GitHub Search API and Hacker News Algolia API with preset or custom keywords.",
            "Structure: normalise results into a unified candidate schema (name, repo URL, description, stars, recency, category).",
            "Prioritize: apply deterministic six-factor scoring model to produce a 0-100 total score and recommended action.",
            "Act: surface ranked table with filters — Corp Dev reviews, stars favourites, exports CSV or drills into the inspector.",
          ]}
        />

        {/* 3 — Data sources ────────────────────────────────────── */}
        <SectionHeading id="data-sources">Data Sources & Signals</SectionHeading>
        <div className="overflow-hidden rounded-md border border-border">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border bg-secondary text-left text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <th className="px-3 py-2">Source</th>
                <th className="px-3 py-2">Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              {([
                ["GitHub Search API", "Repo name, description, stars, language, last push date"],
                ["HN Algolia API", "Story title, points, comment count, post date"],
                ["Star count", "Proxy for developer mindshare and community traction"],
                ["Recency", "Last commit or post within 90 days signals active development"],
                ["Keyword category", "Maps to Vercel-relevant taxonomy (Infra, DevTool, AI/ML, Edge, Observability)"],
                ["Deterministic scoring", "Weighted sum of six factors, no LLM involved — fully reproducible"],
              ] as const).map(([src, signal]) => (
                <tr key={src}>
                  <td className="whitespace-nowrap px-3 py-2 font-medium text-foreground">{src}</td>
                  <td className="px-3 py-2">{signal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4 — Scoring model ───────────────────────────────────── */}
        <SectionHeading id="scoring">Scoring Model</SectionHeading>
        <p className="mb-3 text-[13px] leading-relaxed text-muted-foreground">
          Each candidate is scored 0-100 as a weighted sum of six sub-scores (each 0-100). No machine-learning model is used — the formula is fully deterministic.
        </p>
        <div className="overflow-hidden rounded-md border border-border">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border bg-secondary text-left text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                <th className="px-3 py-2">Factor</th>
                <th className="px-3 py-2 text-right">Weight</th>
                <th className="px-3 py-2">What it captures</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              {([
                ["Adjacency", "25%", "How close the product is to Vercel's platform surface"],
                ["Dev Love", "20%", "GitHub stars, HN points, community signal strength"],
                ["Edge Fit", "15%", "Alignment with edge-first, serverless architecture"],
                ["Integration Feasibility", "15%", "Technical lift to plug into Vercel's stack"],
                ["Defensibility", "15%", "Moat depth — proprietary data, network effects, switching cost"],
                ["Deal Feasibility", "10%", "Team size, likely valuation, founder openness signals"],
              ] as const).map(([factor, weight, desc]) => (
                <tr key={factor}>
                  <td className="whitespace-nowrap px-3 py-2 font-medium text-foreground">{factor}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-right font-mono text-foreground">{weight}</td>
                  <td className="px-3 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[12px] text-muted-foreground">
          Total = 0.25 * adjacency + 0.20 * dev_love + 0.15 * edge_fit + 0.15 * integration + 0.15 * defensibility + 0.10 * deal
        </p>

        {/* 5 — Action rules ────────────────────────────────────── */}
        <SectionHeading id="actions">Action Rules</SectionHeading>
        <div className="flex flex-wrap gap-2">
          {([
            ["M&A Now", "Score >= 75 and adjacency >= 80", "bg-foreground text-background"],
            ["Venture Now", "Score >= 60 and deal_feasibility >= 70", "bg-secondary text-foreground border border-border"],
            ["Partner Now", "Score >= 50 and integration >= 75", "bg-secondary text-foreground border border-border"],
            ["Monitor", "Everything else", "bg-secondary text-muted-foreground border border-border"],
          ] as const).map(([label, rule, cls]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className={`inline-flex rounded px-2 py-0.5 text-[11px] font-semibold ${cls}`}>{label}</span>
              <span className="text-[11px] text-muted-foreground">{rule}</span>
            </div>
          ))}
        </div>

        {/* 6 — How to use ──────────────────────────────────────── */}
        <SectionHeading id="usage">How to Use</SectionHeading>
        <ol className="flex flex-col gap-1.5 pl-5 text-[13px] leading-relaxed text-muted-foreground">
          {[
            "Choose a preset (e.g. \"AI Infra\") or type custom keywords in the sidebar.",
            "Click Run to fetch and score candidates from GitHub + Hacker News.",
            "Use the filter row to narrow by category, action, or minimum score.",
            "Click a row to open the Inspector and review score breakdown, integration surface, and overlap risk.",
            "Star promising targets, then Export CSV to share with the team.",
          ].map((s, i) => (
            <li key={i} className="list-decimal marker:font-mono marker:text-muted-foreground">
              {s}
            </li>
          ))}
        </ol>

        {/* 7 — Architecture ────────────────────────────────────── */}
        <SectionHeading id="architecture">Architecture</SectionHeading>
        <div className="rounded-md border border-border bg-secondary px-4 py-3">
          <div className="flex items-center gap-2 overflow-x-auto font-mono text-[12px] text-foreground">
            <span className="rounded border border-border bg-background px-2 py-1">UI</span>
            <Arrow />
            <span className="rounded border border-border bg-background px-2 py-1">/api/run</span>
            <Arrow />
            <span className="flex flex-col items-center gap-0.5">
              <span className="rounded border border-border bg-background px-2 py-1">GitHub API</span>
              <span className="text-[10px] text-muted-foreground">+</span>
              <span className="rounded border border-border bg-background px-2 py-1">HN API</span>
            </span>
            <Arrow />
            <span className="rounded border border-border bg-background px-2 py-1">Scoring</span>
            <Arrow />
            <span className="rounded border border-border bg-background px-2 py-1">Table</span>
          </div>
        </div>

        {/* 8 — Limitations ─────────────────────────────────────── */}
        <SectionHeading id="limitations">Limitations (v0)</SectionHeading>
        <Bullets
          items={[
            "No npm download data — cannot gauge install-base velocity.",
            "No hiring or headcount signals — team growth is a strong intent indicator.",
            "No funding data — valuation and runway are estimated heuristically.",
            "LLM synthesis is not used — \"why Vercel\" bullets are template-driven, not generative.",
            "Single-run only — no saved history, scheduled runs, or trend tracking yet.",
          ]}
        />

        {/* 9 — Next iterations ─────────────────────────────────── */}
        <SectionHeading id="roadmap">Next Iterations</SectionHeading>
        <Bullets
          items={[
            "Add npm download counts and weekly delta as a dev_love signal.",
            "Pull hiring velocity from job boards (Lever, Greenhouse) as a growth proxy.",
            "Integrate Crunchbase / PitchBook for funding, valuation, and investor data.",
            "Optional LLM synthesis pass — generate \"why Vercel\" bullets with citations from source data.",
            "Slack integration — post weekly digest of new high-score targets to #corp-dev.",
            "CRM push — one-click export starred targets into HubSpot / Salesforce pipeline.",
            "Saved lists — persist starred sets per user with share links.",
            "Scheduled runs — cron trigger with diff alerting (new entrants, score changes).",
          ]}
        />

        {/* ── footer ─────────────────────────────────────────────── */}
        <div className="mt-12 border-t border-border pt-6 pb-10">
          <Link
            href="/"
            className="text-xs text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          >
            Back to Radar
          </Link>
        </div>
      </main>
    </div>
  )
}

function Arrow() {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" fill="none" className="shrink-0 text-muted-foreground">
      <path d="M4 8h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
