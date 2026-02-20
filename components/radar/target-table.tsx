"use client"

import type { RadarCompany } from "@/lib/radar-data"

interface TargetTableProps {
  targets: RadarCompany[]
  selectedUrl: string | null
  savedSet: Set<string>
  onSelect: (target: RadarCompany) => void
  onToggleSaved: (url: string) => void
}

const ACTION_CLS: Record<string, string> = {
  Acquire: "bg-foreground text-background",
  Partner: "border border-border text-foreground",
  Invest: "border border-border text-foreground",
  Monitor: "border border-border text-muted-foreground",
  Ignore: "border border-border text-muted-foreground/60",
}

export function TargetTable({
  targets,
  selectedUrl,
  savedSet,
  onSelect,
  onToggleSaved,
}: TargetTableProps) {
  if (targets.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        No companies match current filters.
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full text-xs">
        <thead className="sticky top-0 z-10 border-b border-border bg-secondary">
          <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            <th className="w-8 py-2 pl-4 pr-1" />
            <th className="w-8 px-1 py-2">#</th>
            <th className="px-3 py-2">Company</th>
            <th className="px-3 py-2">Category</th>
            <th className="px-3 py-2">Score</th>
            <th className="px-3 py-2">Action</th>
            <th className="px-3 py-2">Momentum</th>
            <th className="px-3 py-2">Confidence</th>
            <th className="px-3 py-2">Why Vercel</th>
          </tr>
        </thead>
        <tbody>
          {targets.map((t) => {
            const isSelected = selectedUrl === t.url
            const isSaved = savedSet.has(t.url)

            return (
              <tr
                key={t.id}
                onClick={() => onSelect(t)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onSelect(t)
                  }
                }}
                role="button"
                tabIndex={0}
                className={`cursor-pointer border-b border-border transition-colors ${
                  isSelected ? "bg-accent" : "hover:bg-accent/50"
                }`}
              >
                {/* Star */}
                <td className="py-2 pl-4 pr-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleSaved(t.url)
                    }}
                    className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={isSaved ? `Unsave ${t.name}` : `Save ${t.name}`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="size-3.5"
                      fill={isSaved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 1.5l2 4 4.5.65-3.25 3.17.77 4.48L8 11.77 3.98 13.8l.77-4.48L1.5 6.15 6 5.5z"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </td>

                {/* Rank */}
                <td className="px-1 py-2 font-mono tabular-nums text-muted-foreground">
                  {t.rank}
                </td>

                {/* Name + link */}
                <td className="px-3 py-2">
                  <span className="flex items-center gap-1.5">
                    <span className="font-medium text-foreground">
                      {t.name}
                    </span>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={`Visit ${t.name}`}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="size-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M6.5 3.5H3.5a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V9.5M9.5 2.5h4v4M13.5 2.5l-6 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </span>
                </td>

                {/* Category pill */}
                <td className="px-3 py-2">
                  <span className="inline-flex rounded border border-border px-1.5 py-px text-[10px] text-muted-foreground">
                    {t.category}
                  </span>
                </td>

                {/* Score + bar */}
                <td className="px-3 py-2">
                  <span className="flex items-center gap-2">
                    <span className="w-5 font-mono font-medium tabular-nums text-foreground">
                      {t.total_score}
                    </span>
                    <span className="inline-block h-1 w-10 overflow-hidden rounded-full bg-border">
                      <span
                        className="block h-full rounded-full bg-foreground/25 transition-all"
                        style={{ width: `${t.total_score}%` }}
                      />
                    </span>
                  </span>
                </td>

                {/* Action badge */}
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex rounded px-1.5 py-px text-[10px] font-medium ${
                      ACTION_CLS[t.recommended_action] ?? ""
                    }`}
                  >
                    {t.recommended_action}
                  </span>
                </td>

                {/* Momentum */}
                <td className="px-3 py-2 capitalize text-muted-foreground">
                  {t.momentum}
                </td>

                {/* Confidence */}
                <td className="px-3 py-2">
                  <ConfBadge level={t.confidence} />
                </td>

                {/* Why Vercel */}
                <td className="max-w-52 px-3 py-2">
                  <ul className="flex flex-col gap-0.5">
                    {t.why_vercel.slice(0, 2).map((r, i) => (
                      <li
                        key={i}
                        className="truncate leading-snug text-muted-foreground"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function ConfBadge({ level }: { level: string }) {
  const cls: Record<string, string> = {
    high: "border border-border text-foreground",
    medium: "border border-border text-muted-foreground",
    low: "border border-border text-muted-foreground/50",
  }
  return (
    <span
      className={`inline-flex rounded px-1.5 py-px text-[10px] capitalize ${
        cls[level] ?? cls.low
      }`}
    >
      {level}
    </span>
  )
}
