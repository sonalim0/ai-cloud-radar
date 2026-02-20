"use client"

import { useState, useMemo, useCallback } from "react"
import { HeaderBar } from "@/components/radar/header-bar"
import { Sidebar } from "@/components/radar/sidebar"
import { FilterRow } from "@/components/radar/filter-row"
import { TargetTable } from "@/components/radar/target-table"
import { InspectorPanel } from "@/components/radar/inspector-panel"
import { MarketMap } from "@/components/radar/market-map"
import { type RadarCompany, type Category, type Action, type RunMeta } from "@/lib/radar-data"

type MainTab = "targets" | "market-map"

export default function RadarPage() {
  // Scan inputs (sidebar)
  const [preset, setPreset] = useState("ai-infra")
  const [keywords, setKeywords] = useState("")
  const [maxPerSource, setMaxPerSource] = useState(25)
  const [isRunning, setIsRunning] = useState(false)

  // Live results + run metadata
  const [companies, setCompanies] = useState<RadarCompany[]>([])
  const [runMeta, setRunMeta] = useState<RunMeta>({
    mode: "no-LLM",
    candidates_count: 0,
    sources_used: ["GitHub", "HN"],
    last_run: "",
  })

  // Filters (top filter row)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all")
  const [actionFilter, setActionFilter] = useState<Action | "all">("all")
  const [minScore, setMinScore] = useState(0)
  const [savedOnly, setSavedOnly] = useState(false)

  // Selection + saved
  const [selected, setSelected] = useState<RadarCompany | null>(null)
  const [savedSet, setSavedSet] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState<MainTab>("targets")

  const toggleSaved = useCallback((url: string) => {
    setSavedSet((prev) => {
      const next = new Set(prev)
      if (next.has(url)) next.delete(url)
      else next.add(url)
      return next
    })
  }, [])

  const run = useCallback(async () => {
    setIsRunning(true)
    try {
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preset, keywords, maxPerSource }),
      })

      if (!res.ok) throw new Error(await res.text())

      const data = await res.json()
      setCompanies(Array.isArray(data.targets) ? data.targets : [])
      if (data.meta) setRunMeta(data.meta)

      // keep selection if still present
      setSelected((prev) => {
        if (!prev) return null
        const next = (data.targets ?? []).find((t: RadarCompany) => t.url === prev.url)
        return next ?? null
      })
    } catch (e) {
      console.error(e)
    } finally {
      setIsRunning(false)
    }
  }, [preset, keywords, maxPerSource])

  const filteredTargets = useMemo(() => {
    return companies.filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
      if (categoryFilter !== "all" && c.category !== categoryFilter) return false
      if (actionFilter !== "all" && c.recommended_action !== actionFilter) return false
      if (c.total_score < minScore) return false
      if (savedOnly && !savedSet.has(c.url)) return false
      return true
    })
  }, [companies, search, categoryFilter, actionFilter, minScore, savedOnly, savedSet])

  const exportCSV = useCallback(() => {
    const esc = (v: unknown) => {
      const s = String(v ?? "")
      if (s.includes('"') || s.includes(",") || s.includes("\n")) return `"${s.replaceAll('"', '""')}"`
      return s
    }

    const headers = ["Rank", "Name", "URL", "Category", "Score", "Action", "Momentum", "Confidence", "Why Vercel"]
    const rows = filteredTargets.map((c) => [
      c.rank,
      c.name,
      c.url,
      c.category,
      c.total_score,
      c.recommended_action,
      c.momentum,
      c.confidence,
      c.why_vercel.join("; "),
    ])

    const csv = [headers, ...rows].map((r) => r.map(esc).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `radar-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }, [filteredTargets])

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <HeaderBar runMeta={runMeta} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          preset={preset}
          onPresetChange={setPreset}
          keywords={keywords}
          onKeywordsChange={setKeywords}
          maxPerSource={maxPerSource}
          onMaxPerSourceChange={setMaxPerSource}
          isRunning={isRunning}
          onRun={run}
          onExport={exportCSV}
          runMeta={runMeta}
        />
        <main className="flex flex-1 flex-col overflow-hidden border-r border-border">
          <FilterRow
            search={search}
            onSearchChange={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            actionFilter={actionFilter}
            onActionFilterChange={setActionFilter}
            minScore={minScore}
            onMinScoreChange={setMinScore}
            savedOnly={savedOnly}
            onSavedOnlyChange={setSavedOnly}
            resultCount={filteredTargets.length}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
          {activeTab === "targets" ? (
            <TargetTable
              targets={filteredTargets}
              selectedUrl={selected?.url ?? null}
              savedSet={savedSet}
              onSelect={setSelected}
              onToggleSaved={toggleSaved}
            />
          ) : (
            <MarketMap
              targets={filteredTargets}
              allTargets={companies}
              savedSet={savedSet}
              selectedUrl={selected?.url ?? null}
              onSelect={setSelected}
            />
          )}
        </main>
        {selected && (
          <InspectorPanel
            target={selected}
            isSaved={savedSet.has(selected.url)}
            onToggleSaved={() => toggleSaved(selected.url)}
            onClose={() => setSelected(null)}
          />
        )}
      </div>
    </div>
  )
}
