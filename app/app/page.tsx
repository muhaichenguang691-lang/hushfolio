"use client"

import { useCallback, useEffect, useState } from "react"
import { Sidebar, type View } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { SettingsScreen } from "@/components/settings-screen"
import { fetchPortfolio } from "@/lib/api"
import { hasAnySource, loadSettings, saveSettings } from "@/lib/storage"
import { EMPTY_SETTINGS, type Portfolio, type Settings } from "@/lib/types"

export default function AppPage() {
  const [view, setView] = useState<View>("dashboard")
  const [settings, setSettings] = useState<Settings>(EMPTY_SETTINGS)
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  const sync = useCallback(async (s: Settings) => {
    if (!hasAnySource(s)) {
      setPortfolio({ total: 0, assets: [] })
      return
    }
    setLoading(true)
    setError(null)
    try {
      const result = await fetchPortfolio(s)
      setPortfolio(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load portfolio")
      setPortfolio({ total: 0, assets: [] })
    } finally {
      setLoading(false)
    }
  }, [])

  // Load settings + initial fetch on mount
  useEffect(() => {
    const stored = loadSettings()
    setSettings(stored)
    setReady(true)
    void sync(stored)
  }, [sync])

  function handleSave(next: Settings) {
    setSettings(next)
    saveSettings(next)
    setView("dashboard")
    void sync(next)
  }

  return (
    <main className="flex min-h-screen bg-background text-foreground">
      <Sidebar view={view} onChange={setView} />
      <div className="flex-1 pb-20 md:pb-0">
        {/* Mobile header */}
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 md:hidden">
          <span className="font-mono text-base font-bold tracking-tight">HUSHFOLIO</span>
        </div>

        {!ready ? null : view === "dashboard" ? (
          <Dashboard
            portfolio={portfolio}
            loading={loading}
            error={error}
            hasSource={hasAnySource(settings)}
            onRefresh={() => sync(settings)}
            onGoToSettings={() => setView("settings")}
          />
        ) : (
          <SettingsScreen settings={settings} onSave={handleSave} />
        )}
      </div>
    </main>
  )
}
