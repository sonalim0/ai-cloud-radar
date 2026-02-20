export type Action = "Acquire" | "Partner" | "Invest" | "Monitor" | "Ignore"
export type Category =
  | "Inference"
  | "Vector DB"
  | "Observability"
  | "AI Gateway"
  | "Fine-tuning"
  | "Data Pipeline"
  | "Agent Framework"
  | "Edge AI"
  | "Model Serving"

export interface ScoreBreakdown {
  adjacency: number
  dev_love: number
  edge_fit: number
  integration_feasibility: number
  defensibility: number
  deal_feasibility: number
}

export interface RadarCompany {
  id: string
  rank: number
  name: string
  url: string
  category: Category
  total_score: number
  recommended_action: Action
  momentum: "rising" | "stable" | "declining"
  confidence: "high" | "medium" | "low"
  why_vercel: string[]
  summary: string
  integration_surface: string
  overlap_risk: "Low" | "Medium" | "High"
  stage_est: string
  team_est: string
  sources: { label: string; url: string }[]
  breakdown: ScoreBreakdown
}

export interface RunMeta {
  mode: string
  candidates_count: number
  sources_used: string[]
  last_run: string
}

export const PRESETS = [
  { value: "ai-infra", label: "AI Infrastructure" },
  { value: "ai-dev-tools", label: "AI Dev Tools" },
  { value: "ai-agents", label: "AI Agents & Frameworks" },
  { value: "ai-data", label: "AI Data & Pipelines" },
  { value: "full-scan", label: "Full Scan (All)" },
] as const

export const CATEGORIES: Category[] = [
  "Inference",
  "Vector DB",
  "Observability",
  "AI Gateway",
  "Fine-tuning",
  "Data Pipeline",
  "Agent Framework",
  "Edge AI",
  "Model Serving",
]

export const ACTIONS: Action[] = [
  "Acquire",
  "Partner",
  "Invest",
  "Monitor",
  "Ignore",
]

export const MOCK_COMPANIES: RadarCompany[] = [
  {
    id: "1",
    rank: 1,
    name: "NovaTensor",
    url: "https://novatensor.ai",
    category: "Inference",
    total_score: 94,
    recommended_action: "Acquire",
    momentum: "rising",
    confidence: "high",
    why_vercel: [
      "Edge inference at sub-50ms latency",
      "Direct Vercel Functions integration path",
    ],
    summary:
      "NovaTensor provides ultra-low-latency inference infrastructure optimized for edge deployment. Their runtime is built on a custom WASM-based execution engine that compiles ONNX models to highly optimized edge binaries.",
    integration_surface: "Edge Functions, Build Pipeline, AI SDK provider",
    overlap_risk: "Low",
    stage_est: "Series B ($42M)",
    team_est: "Ex-Google Brain, ex-Cloudflare. 38 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/novatensor" },
      { label: "HN Discussion", url: "https://news.ycombinator.com/item?id=1" },
    ],
    breakdown: {
      adjacency: 92,
      dev_love: 88,
      edge_fit: 96,
      integration_feasibility: 95,
      defensibility: 90,
      deal_feasibility: 82,
    },
  },
  {
    id: "2",
    rank: 2,
    name: "VectorForge",
    url: "https://vectorforge.dev",
    category: "Vector DB",
    total_score: 89,
    recommended_action: "Partner",
    momentum: "rising",
    confidence: "high",
    why_vercel: [
      "Serverless-native vector search",
      "Built-in RAG pipeline support",
    ],
    summary:
      "VectorForge offers a serverless vector database with built-in embedding generation and hybrid search. Their architecture uses a distributed B+ tree variant optimized for high-dimensional vectors.",
    integration_surface: "AI SDK, Vercel Storage, serverless connection pooling",
    overlap_risk: "Low",
    stage_est: "Series A ($18M)",
    team_est: "Ex-Pinecone, ex-Neon. 22 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/vectorforge" },
      { label: "Blog", url: "https://vectorforge.dev/blog" },
    ],
    breakdown: {
      adjacency: 85,
      dev_love: 90,
      edge_fit: 78,
      integration_feasibility: 92,
      defensibility: 88,
      deal_feasibility: 86,
    },
  },
  {
    id: "3",
    rank: 3,
    name: "Traceweave",
    url: "https://traceweave.io",
    category: "Observability",
    total_score: 86,
    recommended_action: "Invest",
    momentum: "stable",
    confidence: "medium",
    why_vercel: [
      "AI-specific tracing and cost analysis",
      "OpenTelemetry-native, fits existing infra",
    ],
    summary:
      "Traceweave provides AI-specific observability with prompt tracing, token cost analysis, and model performance monitoring. Built on OpenTelemetry with custom semantic conventions for LLM workloads.",
    integration_surface: "Observability dashboard, Log Drains, AI SDK hooks",
    overlap_risk: "Medium",
    stage_est: "Seed ($6M)",
    team_est: "Ex-Datadog, ex-Anthropic. 11 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/traceweave" },
      { label: "HN Discussion", url: "https://news.ycombinator.com/item?id=3" },
    ],
    breakdown: {
      adjacency: 80,
      dev_love: 72,
      edge_fit: 68,
      integration_feasibility: 88,
      defensibility: 85,
      deal_feasibility: 90,
    },
  },
  {
    id: "4",
    rank: 4,
    name: "GateShift",
    url: "https://gateshift.ai",
    category: "AI Gateway",
    total_score: 83,
    recommended_action: "Acquire",
    momentum: "rising",
    confidence: "high",
    why_vercel: [
      "Intelligent model routing and fallback",
      "Extends Vercel AI Gateway capabilities",
    ],
    summary:
      "GateShift provides an intelligent AI gateway with automatic model routing, semantic caching, and cost-optimized fallback chains. Their system learns from request patterns to dynamically route to optimal providers.",
    integration_surface: "AI Gateway, Edge Middleware, AI SDK",
    overlap_risk: "High",
    stage_est: "Series A ($24M)",
    team_est: "Ex-Vercel, ex-AWS. 19 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/gateshift" },
    ],
    breakdown: {
      adjacency: 90,
      dev_love: 78,
      edge_fit: 88,
      integration_feasibility: 82,
      defensibility: 72,
      deal_feasibility: 68,
    },
  },
  {
    id: "5",
    rank: 5,
    name: "TuneForge",
    url: "https://tuneforge.dev",
    category: "Fine-tuning",
    total_score: 80,
    recommended_action: "Partner",
    momentum: "stable",
    confidence: "medium",
    why_vercel: [
      "One-click fine-tuning from production data",
      "Natural fit for AI SDK model management",
    ],
    summary:
      "TuneForge provides managed fine-tuning infrastructure with automated data curation, training orchestration, and model evaluation. Supports all major base models with LoRA and full fine-tune options.",
    integration_surface: "AI SDK, Build Pipeline, Vercel Storage",
    overlap_risk: "Low",
    stage_est: "Series A ($15M)",
    team_est: "Ex-Hugging Face, ex-Meta FAIR. 16 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/tuneforge" },
      { label: "Blog", url: "https://tuneforge.dev/blog" },
    ],
    breakdown: {
      adjacency: 75,
      dev_love: 84,
      edge_fit: 60,
      integration_feasibility: 82,
      defensibility: 78,
      deal_feasibility: 85,
    },
  },
  {
    id: "6",
    rank: 6,
    name: "PipelineAI",
    url: "https://pipeline-ai.com",
    category: "Data Pipeline",
    total_score: 77,
    recommended_action: "Monitor",
    momentum: "rising",
    confidence: "medium",
    why_vercel: [
      "Serverless ETL for AI training data",
      "Could power Vercel data connectors",
    ],
    summary:
      "PipelineAI builds serverless data pipelines specifically for AI workloads. Their platform handles data ingestion, transformation, embedding generation, and delivery to vector stores and training jobs.",
    integration_surface: "Vercel Storage, Cron Jobs, serverless functions",
    overlap_risk: "Low",
    stage_est: "Seed ($8M)",
    team_est: "Ex-Databricks, ex-Fivetran. 14 engineers.",
    sources: [
      { label: "HN Discussion", url: "https://news.ycombinator.com/item?id=6" },
    ],
    breakdown: {
      adjacency: 68,
      dev_love: 70,
      edge_fit: 55,
      integration_feasibility: 75,
      defensibility: 80,
      deal_feasibility: 82,
    },
  },
  {
    id: "7",
    rank: 7,
    name: "AgentKit",
    url: "https://agentkit.dev",
    category: "Agent Framework",
    total_score: 75,
    recommended_action: "Invest",
    momentum: "rising",
    confidence: "low",
    why_vercel: [
      "Production-ready agent orchestration",
      "TypeScript-first, works with AI SDK",
    ],
    summary:
      "AgentKit provides a TypeScript-first framework for building, deploying, and monitoring AI agents. Features include tool orchestration, memory management, and multi-agent coordination with built-in safety rails.",
    integration_surface: "AI SDK, Vercel Functions, Edge Runtime",
    overlap_risk: "Medium",
    stage_est: "Seed ($4M)",
    team_est: "Ex-LangChain, ex-OpenAI. 8 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/agentkit" },
      { label: "HN Discussion", url: "https://news.ycombinator.com/item?id=7" },
    ],
    breakdown: {
      adjacency: 82,
      dev_love: 85,
      edge_fit: 72,
      integration_feasibility: 78,
      defensibility: 55,
      deal_feasibility: 65,
    },
  },
  {
    id: "8",
    rank: 8,
    name: "EdgeMind",
    url: "https://edgemind.ai",
    category: "Edge AI",
    total_score: 73,
    recommended_action: "Monitor",
    momentum: "stable",
    confidence: "medium",
    why_vercel: [
      "On-device model execution",
      "Complements Edge Functions",
    ],
    summary:
      "EdgeMind provides on-device AI execution with intelligent cloud fallback. Their SDK compresses and optimizes models for browser and edge runtime execution while maintaining quality via hybrid routing.",
    integration_surface: "Edge Functions, AI SDK, client SDK",
    overlap_risk: "Low",
    stage_est: "Seed ($5M)",
    team_est: "Ex-Apple ML, ex-TensorFlow.js. 10 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/edgemind" },
    ],
    breakdown: {
      adjacency: 70,
      dev_love: 58,
      edge_fit: 90,
      integration_feasibility: 72,
      defensibility: 68,
      deal_feasibility: 76,
    },
  },
  {
    id: "9",
    rank: 9,
    name: "ServeStack",
    url: "https://servestack.io",
    category: "Model Serving",
    total_score: 70,
    recommended_action: "Monitor",
    momentum: "declining",
    confidence: "low",
    why_vercel: [
      "Auto-scaling model endpoints",
      "Potential managed AI compute layer",
    ],
    summary:
      "ServeStack offers auto-scaling model serving infrastructure with support for multiple frameworks. Their platform handles model packaging, deployment, A/B testing, and automatic scaling based on traffic patterns.",
    integration_surface: "AI SDK provider, Vercel Functions",
    overlap_risk: "Medium",
    stage_est: "Series A ($20M)",
    team_est: "Ex-AWS SageMaker, ex-Modal. 25 engineers.",
    sources: [
      { label: "GitHub", url: "https://github.com/servestack" },
    ],
    breakdown: {
      adjacency: 60,
      dev_love: 55,
      edge_fit: 45,
      integration_feasibility: 68,
      defensibility: 72,
      deal_feasibility: 70,
    },
  },
  {
    id: "10",
    rank: 10,
    name: "PromptVault",
    url: "https://promptvault.dev",
    category: "Observability",
    total_score: 66,
    recommended_action: "Ignore",
    momentum: "declining",
    confidence: "low",
    why_vercel: [
      "Prompt management and versioning",
      "Could integrate with AI SDK",
    ],
    summary:
      "PromptVault provides prompt management infrastructure with version control, A/B testing, and automated evaluation. Their platform helps teams manage prompt libraries and track prompt performance over time.",
    integration_surface: "AI SDK, dashboard integration",
    overlap_risk: "Low",
    stage_est: "Pre-seed ($2M)",
    team_est: "Ex-GitHub, ex-Weights & Biases. 6 engineers.",
    sources: [
      { label: "Blog", url: "https://promptvault.dev/blog" },
    ],
    breakdown: {
      adjacency: 65,
      dev_love: 45,
      edge_fit: 40,
      integration_feasibility: 60,
      defensibility: 55,
      deal_feasibility: 68,
    },
  },
]

export const MOCK_RUN_META: RunMeta = {
  mode: "no-LLM",
  candidates_count: 847,
  sources_used: ["GitHub", "HN"],
  last_run: "2026-02-17T14:32:00Z",
}
