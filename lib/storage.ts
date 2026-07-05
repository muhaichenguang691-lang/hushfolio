import { EMPTY_SETTINGS, type Settings } from "./types"

const KEY = "hushfolio_settings"

export function loadSettings(): Settings {
  if (typeof window === "undefined") return EMPTY_SETTINGS
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return EMPTY_SETTINGS
    return { ...EMPTY_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return EMPTY_SETTINGS
  }
}

export function saveSettings(settings: Settings) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(KEY, JSON.stringify(settings))
}

export function hasAnySource(s: Settings): boolean {
  return Boolean((s.binanceKey && s.binanceSecret) || s.ethAddress)
}
