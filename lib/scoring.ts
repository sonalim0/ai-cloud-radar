export const WEIGHTS = {
  adjacency: 0.25,
  dev_love: 0.2,
  edge_fit: 0.15,
  integration_feasibility: 0.15,
  defensibility: 0.15,
  deal_feasibility: 0.1,
};

export function weightedScore(s: Record<string, number>) {
  const clamp = (n: number) => Math.max(1, Math.min(5, n));
  return (
    clamp(s.adjacency) * WEIGHTS.adjacency +
    clamp(s.dev_love) * WEIGHTS.dev_love +
    clamp(s.edge_fit) * WEIGHTS.edge_fit +
    clamp(s.integration_feasibility) * WEIGHTS.integration_feasibility +
    clamp(s.defensibility) * WEIGHTS.defensibility +
    clamp(s.deal_feasibility) * WEIGHTS.deal_feasibility
  );
}

export function recommendAction(input: {
  total_score: number; // 1–5
  deal_feasibility: number;
  stage_est: string;
  integration_feasibility: number;
  overlap_risk: string;
}) {
  const { total_score, deal_feasibility, stage_est, integration_feasibility, overlap_risk } = input;
  const overlapHigh = String(overlap_risk).toLowerCase() === "high";

  if (total_score >= 4.2 && deal_feasibility >= 4 && !overlapHigh) return "M&A now";
  if (total_score >= 4.0 && ["Seed", "OSS-only", "Unknown"].includes(stage_est)) return "Venture now";
  if (integration_feasibility >= 4 && String(overlap_risk).toLowerCase() === "low") return "Partner now";
  return "Monitor";
}
