"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Sun, Moon, Monitor } from "lucide-react"
import type { RunMeta } from "@/lib/radar-data"

interface HeaderBarProps {
  runMeta: RunMeta
}

const MONTHS = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
]

function formatUTC(iso: string): string {
  const d = new Date(iso)
  const mon = MONTHS[d.getUTCMonth()]
  const day = d.getUTCDate()
  const h = d.getUTCHours()
  const m = d.getUTCMinutes().toString().padStart(2, "0")
  const suffix = h >= 12 ? "PM" : "AM"
  const h12 = h % 12 || 12
  return `${mon} ${day}, ${h12}:${m} ${suffix} UTC`
}

export function HeaderBar({ runMeta }: HeaderBarProps) {
  const formattedDate = formatUTC(runMeta.last_run)
  const { theme, setTheme } = useTheme()

  // Prevent hydration mismatch
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <header className="flex h-11 shrink-0 items-center justify-between border-b border-border px-4">
      <div className="flex items-center gap-2.5">
        {/* Vercel-style triangle logo */}
        <svg
          width="16"
          height="14"
          viewBox="0 0 76 65"
          fill="currentColor"
          className="text-foreground"
          aria-hidden="true"
        >
          <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
        </svg>
        <span className="text-muted-foreground">/</span>
        <h1 className="text-[13px] font-semibold tracking-tight text-foreground">
          AI Cloud Radar
        </h1>
      </div>

      <div className="flex items-center gap-3 text-xs">
        <MetaChip label="Mode" value={runMeta.mode} />
        <Sep />
        <MetaChip label="Sources" value={runMeta.sources_used.join(" + ")} />
        <Sep />
        <MetaChip
          label="Candidates"
          value={String(runMeta.candidates_count)}
        />
        <Sep />
        <MetaChip label="Last run" value={formattedDate} />
        <Sep />
        <Link
          href="/walkthrough"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Docs
        </Link>
        <Sep />

        {/* Theme toggle */}
        <div className="flex items-center rounded-md border border-border">
          <ThemeBtn
            active={mounted && theme === "light"}
            onClick={() => setTheme("light")}
            label="Light theme"
          >
            <Sun className="size-3" />
          </ThemeBtn>

          <ThemeBtn
            active={mounted && theme === "system"}
            onClick={() => setTheme("system")}
            label="System theme"
          >
            <Monitor className="size-3" />
          </ThemeBtn>

          <ThemeBtn
            active={mounted && theme === "dark"}
            onClick={() => setTheme("dark")}
            label="Dark theme"
          >
            <Moon className="size-3" />
          </ThemeBtn>
        </div>
      </div>
    </header>
  )
}

/* ── tiny helpers ──────────────────────────────────────────────────── */

function MetaChip({ label, value }: { label: string; value: string }) {
  return (
    <span className="hidden items-center gap-1 lg:inline-flex">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono font-medium text-foreground">{value}</span>
    </span>
  )
}

function Sep() {
  return (
    <span className="hidden text-border lg:inline" aria-hidden="true">
      |
    </span>
  )
}

function ThemeBtn({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean
  onClick: () => void
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex items-center justify-center px-1.5 py-1 transition-colors ${
        active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  )
}