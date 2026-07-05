"use client"

import { useState } from "react"
import { Check, Eye, EyeOff, ShieldCheck } from "lucide-react"
import type { Settings } from "@/lib/types"
import { cn } from "@/lib/utils"

export function SettingsScreen({
  settings,
  onSave,
}: {
  settings: Settings
  onSave: (s: Settings) => void
}) {
  const [form, setForm] = useState<Settings>(settings)
  const [showSecret, setShowSecret] = useState(false)
  const [saved, setSaved] = useState(false)

  function update(key: keyof Settings, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({
      binanceKey: form.binanceKey.trim(),
      binanceSecret: form.binanceSecret.trim(),
      ethAddress: form.ethAddress.trim(),
      etherscanKey: form.etherscanKey.trim(),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-8 sm:py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="mt-1 font-mono text-sm text-muted-foreground">
          Connect your accounts. Everything is stored only on this device.
        </p>
      </header>

      <div className="mb-6 flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-4">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="font-mono text-xs leading-relaxed text-muted-foreground">
          Use a <span className="text-foreground">read-only</span> Binance API key (disable
          trading &amp; withdrawals). Keys are processed locally — never sent to any external server.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Binance */}
        <fieldset className="space-y-4">
          <legend className="font-mono text-xs tracking-widest text-muted-foreground">
            BINANCE (READ-ONLY)
          </legend>
          <Field label="API Key">
            <input
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={form.binanceKey}
              onChange={(e) => update("binanceKey", e.target.value)}
              placeholder="Your Binance API key"
              className={inputClass}
            />
          </Field>
          <Field label="API Secret">
            <div className="relative">
              <input
                type={showSecret ? "text" : "password"}
                autoComplete="off"
                spellCheck={false}
                value={form.binanceSecret}
                onChange={(e) => update("binanceSecret", e.target.value)}
                placeholder="Your Binance API secret"
                className={cn(inputClass, "pr-11")}
              />
              <button
                type="button"
                onClick={() => setShowSecret((s) => !s)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                aria-label={showSecret ? "Hide secret" : "Show secret"}
              >
                {showSecret ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </Field>
        </fieldset>

        {/* Ethereum */}
        <fieldset className="space-y-4">
          <legend className="font-mono text-xs tracking-widest text-muted-foreground">
            ETHEREUM WALLET
          </legend>
          <Field label="MetaMask / Wallet Address">
            <input
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={form.ethAddress}
              onChange={(e) => update("ethAddress", e.target.value)}
              placeholder="0x..."
              className={cn(inputClass, "font-mono")}
            />
          </Field>
          <Field label="Etherscan API Key (optional)" hint="Used for ETH balance. A public RPC is used if left blank.">
            <input
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={form.etherscanKey}
              onChange={(e) => update("etherscanKey", e.target.value)}
              placeholder="Optional"
              className={inputClass}
            />
          </Field>
        </fieldset>

        <button
          type="submit"
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 font-mono text-sm font-medium transition-colors",
            saved
              ? "bg-primary/20 text-primary"
              : "bg-primary text-primary-foreground hover:opacity-90",
          )}
        >
          {saved ? (
            <>
              <Check className="size-4" aria-hidden="true" /> SAVED
            </>
          ) : (
            "SAVE & SYNC"
          )}
        </button>
      </form>
    </div>
  )
}

const inputClass =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block font-mono text-xs text-muted-foreground">{hint}</span>}
    </label>
  )
}
