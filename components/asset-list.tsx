"use client"

import type { Asset } from "@/lib/types"
import { formatAmount, formatPercent, formatPrice, formatUsd } from "@/lib/format"

// Distinctive colors for major coins
const COIN_COLORS: Record<string, string> = {
  BTC: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  ETH: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  BNB: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  SOL: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  XRP: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  ADA: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  DOGE: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  AVAX: "bg-red-500/20 text-red-400 border-red-500/30",
  LINK: "bg-blue-600/20 text-blue-300 border-blue-600/30",
  DOT: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  MATIC: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  POL: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  UNI: "bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/30",
  AAVE: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  SUI: "bg-blue-400/20 text-blue-300 border-blue-400/30",
  USDT: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  USDC: "bg-blue-500/20 text-blue-400 border-blue-500/30",
}

function coinColorClass(symbol: string) {
  return COIN_COLORS[symbol] ?? "bg-secondary text-muted-foreground border-border"
}

export function AssetList({ assets, total }: { assets: Asset[]; total: number }) {
  if (assets.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-10 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          No assets found. Add your Binance keys or an ETH wallet in Settings.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Header row */}
      <div className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-4 border-b border-border px-4 py-3 font-mono text-xs tracking-widest text-muted-foreground sm:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] sm:px-6">
        <span>ASSET</span>
        <span className="hidden text-right sm:block">BALANCE</span>
        <span className="hidden text-right sm:block">PRICE</span>
        <span className="text-right">VALUE (USD)</span>
        <span className="hidden text-right sm:block">ALLOCATION</span>
      </div>

      <ul>
        {assets.map((asset) => {
          const pct = total > 0 ? (asset.value / total) * 100 : 0
          return (
            <li
              key={asset.symbol}
              className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-4 border-b border-border px-4 py-4 last:border-b-0 sm:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] sm:px-6"
            >
              {/* Asset */}
              <div className="flex items-center gap-3">
                <div className={`flex size-10 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold ${coinColorClass(asset.symbol)}`}>
                  {asset.symbol.slice(0, 4)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium leading-tight">{asset.name}</p>
                    {asset.source === "ethereum" && (
                      <span className="hidden shrink-0 rounded border border-blue-500/30 bg-blue-500/10 px-1 py-0.5 font-mono text-[10px] text-blue-400 sm:inline">
                        ETH
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">{asset.symbol}</p>
                </div>
              </div>

              {/* Balance */}
              <div className="hidden text-right font-mono text-sm sm:block">
                {formatAmount(asset.amount)} {asset.symbol}
              </div>

              {/* Price */}
              <div className="hidden text-right font-mono text-sm text-muted-foreground sm:block">
                {formatPrice(asset.price)}
              </div>

              {/* Value */}
              <div className="text-right">
                <p className="font-mono text-sm font-medium">{formatUsd(asset.value)}</p>
                <p className="font-mono text-xs text-muted-foreground sm:hidden">
                  {formatAmount(asset.amount)} {asset.symbol}
                </p>
              </div>

              {/* Allocation bar */}
              <div className="flex items-center justify-end gap-3">
                <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-secondary sm:block">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${Math.max(pct, 2)}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{formatPercent(pct)}</span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
