"use client"

import type { RadarCompany } from "@/lib/radar-data"

interface InspectorPanelProps {
  target: RadarCompany
  isSaved: boolean
  onToggleSaved: () => void
  onClose: () => void
}

const FACTOR_LABELS: Record<string, string> = {
  adjacency: "Adjacency",
  dev_love: "Dev Love",
  edge_fit: "Edge Fit",
  integration_feasibility: "Integration Feasibility",
  defensibility: "Defensibility",
  deal_feasibility: "Deal Feasibility",
}

const RISK_STYLES: Record<string, string> = {
  High: "text-foreground font-medium",
  Medium: "text-muted-foreground font-medium",
  Low: "text-muted-foreground",
}

export function InspectorPanel({
  target,
  isSaved,
  onToggleSaved,
  onClose,
}: InspectorPanelProps) {
  const totalMax = Object.keys(target.breakdown).length * 100
  const totalActual = Object.values(target.breakdown).reduce((a, b) => a + b, 0)

  return (
    <aside className="flex w-96 shrink-0 flex-col overflow-y-auto bg-background">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{target.name}</h2>
          <a
            href={target.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label={`Visit ${target.name}`}
          >
            <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6.5 3.5H3.5a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V9.5M9.5 2.5h4v4M13.5 2.5l-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSaved}
            className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
            aria-label={isSaved ? "Unsave" : "Save"}
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 1.5l2 4 4.5.65-3.25 3.17.77 4.48L8 11.77 3.98 13.8l.77-4.48L1.5 6.15 6 5.5z" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close inspector"
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-4">
        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill>{target.category}</Pill>
          <Pill bold>{target.recommended_action}</Pill>
          <Pill>{target.momentum}</Pill>
          <Pill>{target.confidence} confidence</Pill>
        </div>

        {/* Summary */}
        <Section title="Summary">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {target.summary}
          </p>
        </Section>

        {/* Why Vercel */}
        <Section title="Why Vercel">
          <ul className="flex flex-col gap-1">
            {target.why_vercel.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="mt-0.5 text-foreground/40" aria-hidden="true">{">"}</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Details grid */}
        <Section title="Details">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            <DetailField label="Integration surface" value={target.integration_surface} fullWidth />
            <DetailField
              label="Overlap risk"
              value={target.overlap_risk}
              className={RISK_STYLES[target.overlap_risk]}
            />
            <DetailField label="Stage" value={target.stage_est} />
            <DetailField label="Team" value={target.team_est} fullWidth />
          </div>
        </Section>

        {/* Sources */}
        <Section title="Sources">
          <div className="flex flex-wrap gap-2">
            {target.sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                {s.label}
                <svg viewBox="0 0 16 16" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6.5 3.5H3.5a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V9.5M9.5 2.5h4v4M13.5 2.5l-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </Section>

        {/* Score Breakdown */}
        <Section title="Score breakdown">
          <div className="flex flex-col gap-3">
            {Object.entries(target.breakdown).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {FACTOR_LABELS[key] ?? key}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-foreground">
                    {value}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-foreground/30 transition-all"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}

            {/* Total */}
            <div className="mt-1 border-t border-border pt-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground">Total</span>
                <span className="font-mono text-xs font-medium tabular-nums text-foreground">
                  {target.total_score}
                  <span className="text-muted-foreground">
                    {" / "}
                    {Math.round(totalMax / Object.keys(target.breakdown).length)}
                  </span>
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-foreground transition-all"
                  style={{ width: `${Math.round((totalActual / totalMax) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </Section>
      </div>
    </aside>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  )
}

function Pill({ children, bold }: { children: React.ReactNode; bold?: boolean }) {
  return (
    <span
      className={`inline-flex rounded-md border border-border px-1.5 py-0.5 text-[10px] capitalize ${
        bold ? "bg-foreground text-background font-medium" : "text-muted-foreground"
      }`}
    >
      {children}
    </span>
  )
}

function DetailField({
  label,
  value,
  className,
  fullWidth,
}: {
  label: string
  value: string
  className?: string
  fullWidth?: boolean
}) {
  return (
    <div className={`flex flex-col gap-0.5 ${fullWidth ? "col-span-2" : ""}`}>
      <span className="text-[10px] text-muted-foreground">{label}</span>
      <span className={`text-xs ${className ?? "text-foreground"}`}>{value}</span>
    </div>
  )
}
