"use client"

import { PRESETS, type RunMeta } from "@/lib/radar-data"

interface SidebarProps {
  preset: string
  onPresetChange: (v: string) => void
  keywords: string
  onKeywordsChange: (v: string) => void
  maxPerSource: number
  onMaxPerSourceChange: (v: number) => void
  isRunning: boolean
  onRun: () => void
  onExport: () => void
  runMeta: RunMeta
}

export function Sidebar({
  preset,
  onPresetChange,
  keywords,
  onKeywordsChange,
  maxPerSource,
  onMaxPerSourceChange,
  isRunning,
  onRun,
  onExport,
  runMeta,
}: SidebarProps) {
  const formattedDate = new Date(runMeta.last_run).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-background">
      <div className="flex flex-1 flex-col gap-5 p-4">
        <fieldset className="flex flex-col gap-3.5">
          <FieldLabel htmlFor="preset">Preset</FieldLabel>
          <select
            id="preset"
            value={preset}
            onChange={(e) => onPresetChange(e.target.value)}
            className="h-8 w-full rounded-md border border-border bg-background px-2.5 text-xs text-foreground outline-none transition-colors focus:border-foreground"
          >
            {PRESETS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <FieldLabel htmlFor="keywords">Keywords</FieldLabel>
          <textarea
            id="keywords"
            value={keywords}
            onChange={(e) => onKeywordsChange(e.target.value)}
            placeholder={"inference, vector, edge\nserverless, RAG"}
            rows={3}
            className="w-full resize-none rounded-md border border-border bg-background px-2.5 py-2 text-xs leading-relaxed text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground"
          />

          <FieldLabel htmlFor="max-per-source">Max per source</FieldLabel>
          <input
            id="max-per-source"
            type="number"
            min={1}
            max={100}
            value={maxPerSource}
            onChange={(e) => onMaxPerSourceChange(Number(e.target.value))}
            className="h-8 w-full rounded-md border border-border bg-background px-2.5 text-xs text-foreground outline-none transition-colors focus:border-foreground"
          />
        </fieldset>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-md bg-foreground text-xs font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <Spinner />
                Scanning...
              </>
            ) : (
              "Run scan"
            )}
          </button>
          <button
            type="button"
            onClick={onExport}
            className="flex h-8 w-full items-center justify-center rounded-md border border-border bg-background text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Export CSV
          </button>
        </div>

        <div className="mt-auto rounded-md border border-border p-3">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Last run
          </p>
          <div className="flex flex-col gap-1 text-xs">
            <Row label="Time" value={formattedDate} />
            <Row
              label="Scanned"
              value={`${runMeta.candidates_count.toLocaleString()} candidates`}
            />
            <Row label="Sources" value={runMeta.sources_used.join(", ")} />
          </div>
        </div>
      </div>
    </aside>
  )
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="text-xs text-muted-foreground">
      {children}
    </label>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  )
}

function Spinner() {
  return (
    <svg
      className="size-3 animate-spin"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="8"
        cy="8"
        r="6.5"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2.5"
      />
      <path
        d="M14.5 8a6.5 6.5 0 00-6.5-6.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
