"use client"

import { useMemo } from "react"
import type { RadarCompany, Category } from "@/lib/radar-data"

interface MarketMapProps {
  targets: RadarCompany[]
  allTargets: RadarCompany[]
  savedSet: Set<string>
  selectedUrl: string | null
  onSelect: (target: RadarCompany) => void
}

const ACTION_STYLES: Record<string, string> = {
  Acquire: "bg-foreground text-background",
  Partner: "border border-foreground/20 text-foreground",
  Invest: "border border-foreground/20 text-foreground",
  Monitor: "border border-border text-muted-foreground",
  Ignore: "border border-border text-muted-foreground/60",
}

const MOMENTUM_ICON: Record<string, string> = {
  rising: "^",
  stable: "=",
  declining: "v",
}

export function MarketMap({
  targets,
  allTargets,
  savedSet,
  selectedUrl,
  onSelect,
}: MarketMapProps) {
  const categoryMap = useMemo(() => {
    const map = new Map<Category, RadarCompany[]>()
    for (const t of allTargets) {
      const list = map.get(t.category) ?? []
      list.push(t)
      map.set(t.category, list)
    }
    for (const [, list] of map) {
      list.sort((a, b) => b.total_score - a.total_score)
    }
    return map
  }, [allTargets])

  const filteredUrls = useMemo(() => new Set(targets.map((t) => t.url)), [targets])

  const categories = useMemo(
    () =>
      Array.from(categoryMap.entries()).sort(
        (a, b) => (b[1][0]?.total_score ?? 0) - (a[1][0]?.total_score ?? 0)
      ),
    [categoryMap]
  )

  if (categories.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        No categories to display.
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto p-4">
      <div className="grid grid-cols-2 gap-3">
        {categories.map(([category, companies]) => {
          const top5 = companies.slice(0, 5)
          const matchCount = companies.filter((c) => filteredUrls.has(c.url)).length
          const topScore = top5[0]?.total_score ?? 0

          return (
            <div
              key={category}
              className="flex flex-col rounded-md border border-border bg-card"
            >
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-semibold text-foreground">
                    {category}
                  </h3>
                  <span className="text-[10px] text-muted-foreground">
                    {companies.length} {companies.length === 1 ? "company" : "companies"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {matchCount < companies.length && (
                    <span className="text-[10px] text-muted-foreground">
                      {matchCount} match{matchCount !== 1 ? "es" : ""}
                    </span>
                  )}
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                    top {topScore}
                  </span>
                </div>
              </div>

              {/* Company rows */}
              <div className="flex flex-col">
                {top5.map((company, i) => {
                  const isInFilter = filteredUrls.has(company.url)
                  const isSelected = selectedUrl === company.url
                  const isSaved = savedSet.has(company.url)

                  return (
                    <button
                      key={company.id}
                      type="button"
                      onClick={() => onSelect(company)}
                      className={`flex items-center gap-3 px-3 py-2 text-left transition-colors ${
                        i < top5.length - 1 ? "border-b border-border" : ""
                      } ${
                        isSelected
                          ? "bg-muted"
                          : isInFilter
                            ? "hover:bg-muted/50"
                            : "opacity-40 hover:bg-muted/30 hover:opacity-70"
                      }`}
                    >
                      {/* Rank within category */}
                      <span className="w-4 shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
                        {i + 1}
                      </span>

                      {/* Name (truncated) + saved star */}
                      <span className="flex min-w-0 flex-1 items-center gap-1.5">
                        <span className="truncate text-xs text-foreground">
                          {company.name}
                        </span>
                        {isSaved && (
                          <svg
                            viewBox="0 0 16 16"
                            className="size-2.5 shrink-0 text-foreground"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M8 1.5l2 4 4.5.65-3.25 3.17.77 4.48L8 11.77 3.98 13.8l.77-4.48L1.5 6.15 6 5.5z" />
                          </svg>
                        )}
                      </span>

                      {/* Momentum */}
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                        {MOMENTUM_ICON[company.momentum] ?? ""}
                      </span>

                      {/* Score */}
                      <span className="w-7 shrink-0 text-right font-mono text-xs tabular-nums text-foreground">
                        {company.total_score}
                      </span>

                      {/* Score mini-bar */}
                      <span className="inline-block h-1 w-8 shrink-0 overflow-hidden rounded-full bg-border">
                        <span
                          className="block h-full rounded-full bg-foreground/30 transition-all"
                          style={{ width: `${company.total_score}%` }}
                        />
                      </span>

                      {/* Action badge */}
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-medium leading-none ${
                          ACTION_STYLES[company.recommended_action] ?? ""
                        }`}
                      >
                        {company.recommended_action}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Overflow count */}
              {companies.length > 5 && (
                <div className="border-t border-border px-3 py-1.5">
                  <span className="text-[10px] text-muted-foreground">
                    +{companies.length - 5} more
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
