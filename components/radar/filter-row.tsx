"use client"

import { CATEGORIES, ACTIONS, type Category, type Action } from "@/lib/radar-data"

type MainTab = "targets" | "market-map"

interface FilterRowProps {
  search: string
  onSearchChange: (v: string) => void
  categoryFilter: Category | "all"
  onCategoryFilterChange: (v: Category | "all") => void
  actionFilter: Action | "all"
  onActionFilterChange: (v: Action | "all") => void
  minScore: number
  onMinScoreChange: (v: number) => void
  savedOnly: boolean
  onSavedOnlyChange: (v: boolean) => void
  resultCount: number
  activeTab: MainTab
  onTabChange: (tab: MainTab) => void
}

export function FilterRow({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  actionFilter,
  onActionFilterChange,
  minScore,
  onMinScoreChange,
  savedOnly,
  onSavedOnlyChange,
  resultCount,
  activeTab,
  onTabChange,
}: FilterRowProps) {
  return (
    <div className="flex flex-col border-b border-border">
      {/* Tab row */}
      <div className="flex items-center gap-0 border-b border-border px-4">
        <TabButton
          active={activeTab === "targets"}
          onClick={() => onTabChange("targets")}
        >
          Targets
        </TabButton>
        <TabButton
          active={activeTab === "market-map"}
          onClick={() => onTabChange("market-map")}
        >
          Market Map
        </TabButton>
      </div>

      {/* Filter controls */}
      <div className="flex items-center gap-3 px-4 py-2.5">
        <div className="relative min-w-44 flex-1">
          <svg
            className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="5.25" />
            <path d="M11 11l3.5 3.5" strokeLinecap="round" />
          </svg>
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search companies..."
            className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => onCategoryFilterChange(e.target.value as Category | "all")}
          className="h-8 rounded-md border border-border bg-background px-2.5 text-xs text-foreground outline-none transition-colors focus:border-foreground"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={actionFilter}
          onChange={(e) => onActionFilterChange(e.target.value as Action | "all")}
          className="h-8 rounded-md border border-border bg-background px-2.5 text-xs text-foreground outline-none transition-colors focus:border-foreground"
        >
          <option value="all">All actions</option>
          {ACTIONS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>

        <div className="flex items-center gap-1.5">
          <label htmlFor="min-score" className="text-xs text-muted-foreground">
            Min
          </label>
          <input
            id="min-score"
            type="number"
            min={0}
            max={100}
            value={minScore}
            onChange={(e) => onMinScoreChange(Number(e.target.value))}
            className="h-8 w-14 rounded-md border border-border bg-background px-2 text-xs text-foreground outline-none transition-colors focus:border-foreground"
          />
        </div>

        <button
          type="button"
          onClick={() => onSavedOnlyChange(!savedOnly)}
          className={`flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs transition-colors ${
            savedOnly
              ? "border-foreground bg-foreground text-background"
              : "border-border bg-background text-foreground hover:bg-muted"
          }`}
        >
          <svg viewBox="0 0 16 16" className="size-3" fill={savedOnly ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M8 1.5l2 4 4.5.65-3.25 3.17.77 4.48L8 11.77 3.98 13.8l.77-4.48L1.5 6.15 6 5.5z" strokeLinejoin="round" />
          </svg>
          Saved
        </button>

        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {resultCount} {resultCount === 1 ? "result" : "results"}
        </span>
      </div>
    </div>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative px-3 py-2.5 text-xs font-medium transition-colors ${
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
      {active && (
        <span className="absolute inset-x-3 bottom-0 h-px bg-foreground" />
      )}
    </button>
  )
}
