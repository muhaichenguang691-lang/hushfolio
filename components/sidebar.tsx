"use client"

import { LayoutGrid, Settings, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

export type View = "dashboard" | "settings"

const NAV: { id: View; label: string; icon: typeof LayoutGrid }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "settings", label: "Settings", icon: Settings },
]

export function Sidebar({
  view,
  onChange,
}: {
  view: View
  onChange: (v: View) => void
}) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <Wallet className="size-5 text-primary" aria-hidden="true" />
          <span className="font-mono text-lg font-bold tracking-tight">HUSHFOLIO</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-4">
          <p className="px-3 pb-2 font-mono text-xs tracking-widest text-muted-foreground">
            PORTFOLIO
          </p>
          {NAV.map((item) => (
            <NavButton key={item.id} item={item} active={view === item.id} onClick={() => onChange(item.id)} />
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            Read-only tracker. Keys stored locally on this device.
          </p>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-card md:hidden">
        {NAV.map((item) => {
          const Icon = item.icon
          const active = view === item.id
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-3 font-mono text-xs tracking-wide",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {item.label}
            </button>
          )
        })}
      </nav>
    </>
  )
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: { label: string; icon: typeof LayoutGrid }
  active: boolean
  onClick: () => void
}) {
  const Icon = item.icon
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2.5 font-mono text-sm tracking-wide transition-colors",
        active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {item.label.toUpperCase()}
    </button>
  )
}
