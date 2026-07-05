"use client"

import { AlertTriangle, RefreshCw, Wallet, Key } from "lucide-react"
import { useEffect, useState } from "react"
import type { Portfolio } from "@/lib/types"
import { formatUsd } from "@/lib/format"
import { AssetList } from "./asset-list"
import { cn } from "@/lib/utils"

function useLastSynced(loading: boolean, hasData: boolean) {
  const [lastSynced, setLastSynced] = useState<Date | null>(null)
  const [, setTick] = useState(0)

  useEffect(() => {
    if (!loading && hasData) setLastSynced(new Date())
  }, [loading, hasData])

  // Re-render every 30s so "X min ago" stays fresh
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 30_000)
    return () => clearInterval(id)
  }, [])

  if (!lastSynced) return null
  const diffMs = Date.now() - lastSynced.getTime()
  const mins = Math.floor(diffMs / 60_000)
  if (mins < 1) return "just now"
  if (mins === 1) return "1 min ago"
  return `${mins} mins ago`
}

export function Dashboard({
  portfolio,
  loading,
  error,
  hasSource,
  onRefresh,
  onGoToSettings,
}: {
  portfolio: Portfolio | null
  loading: boolean
  error: string | null
  hasSource: boolean
  onRefresh: () => void
  onGoToSettings: () => void
}) {
  const lastSynced = useLastSynced(loading, (portfolio?.assets.length ?? 0) > 0)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
      {/* Total net worth */}
      <section className="mb-10">
        <div className="mb-2 flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-muted-foreground">
            TOTAL NET WORTH
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-primary">
            <span
              className={cn(
                "inline-block size-1.5 rounded-full bg-primary",
                loading && "animate-pulse",
              )}
            />
            {loading ? "Syncing…" : lastSynced ? `Updated ${lastSynced}` : "Live Portfolio Tracking"}
          </span>
        </div>

        {loading && !portfolio ? (
          <div className="h-16 w-72 animate-pulse rounded-md bg-secondary sm:h-20 sm:w-96" />
        ) : (
          <h1 className="font-mono text-5xl font-bold tracking-tight tabular-nums sm:text-7xl">
            {formatUsd(portfolio?.total ?? 0)}
          </h1>
        )}
      </section>

      {/* Error banner */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-destructive">Couldn&apos;t load some data</p>
            <p className="break-words font-mono text-xs text-muted-foreground">{error}</p>
          </div>
        </div>
      )}

      {/* No sources — step-by-step guide */}
      {!hasSource && !loading && (
        <div className="mb-6 rounded-lg border border-border bg-card p-8">
          <p className="mb-1 font-semibold">Connect a source to get started</p>
          <p className="mb-6 font-mono text-sm text-muted-foreground">
            Takes 2 minutes. Your keys never leave this device.
          </p>
          <div className="mb-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-mono text-xs font-bold text-muted-foreground">1</div>
              <div>
                <p className="text-sm font-medium">Log in to Binance → API Management</p>
                <p className="font-mono text-xs text-muted-foreground">Create a read-only key — disable trading &amp; withdrawals</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-mono text-xs font-bold text-muted-foreground">2</div>
              <div className="flex items-center gap-2">
                <Key className="size-3.5 shrink-0 text-muted-foreground" />
                <p className="text-sm font-medium">Paste the API Key + Secret in Settings</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-mono text-xs font-bold text-muted-foreground">3</div>
              <div className="flex items-center gap-2">
                <Wallet className="size-3.5 shrink-0 text-muted-foreground" />
                <p className="text-sm font-medium">Optional: add your ETH wallet address</p>
              </div>
            </div>
          </div>
          <button
            onClick={onGoToSettings}
            className="rounded-md bg-primary px-4 py-2.5 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            OPEN SETTINGS →
          </button>
        </div>
      )}

      {/* Assets */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Your Assets
            {(portfolio?.assets.length ?? 0) > 0 && (
              <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
                {portfolio!.assets.length}
              </span>
            )}
          </h2>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 font-mono text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} aria-hidden="true" />
            REFRESH
          </button>
        </div>

        {loading && !portfolio ? (
          <div className="space-y-px overflow-hidden rounded-lg border border-border bg-card">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3 px-6 py-4">
                <div className="size-10 animate-pulse rounded-md bg-secondary" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-32 animate-pulse rounded bg-secondary" />
                  <div className="h-2.5 w-16 animate-pulse rounded bg-secondary" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <AssetList assets={portfolio?.assets ?? []} total={portfolio?.total ?? 0} />
        )}
      </section>
    </div>
  )
}
