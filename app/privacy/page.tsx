import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy — Hushfolio",
  description: "How Hushfolio handles your data: it doesn't. Everything stays on your device.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Link href="/" className="font-mono text-base font-bold tracking-tight">
            HUSHFOLIO
          </Link>
          <Link
            href="/app"
            className="rounded-md bg-primary px-4 py-2 font-mono text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            OPEN — FREE
          </Link>
        </nav>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">Last updated: June 29, 2026</p>

        <div className="prose-sm mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <p className="text-base text-foreground">
            Hushfolio is built so that we never see your data. There is no account, and we do not
            run a database of users. This page explains exactly what that means.
          </p>

          <section>
            <h2 className="text-lg font-semibold text-foreground">What we collect</h2>
            <p className="mt-2">
              Nothing about you personally. We do not ask you to register, we do not collect your
              name or email to use the app, and we do not run analytics that profile you.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Where your keys and balances live</h2>
            <p className="mt-2">
              The Binance API key, secret, and any wallet address you enter are stored only in your
              browser&apos;s local storage on your own device. They are never sent to a Hushfolio
              database or saved on our servers. Clearing your browser data removes them permanently.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">The one request that passes through us</h2>
            <p className="mt-2">
              Browsers cannot call Binance directly, so the web app sends your read-only key through
              a serverless function that signs the request and forwards it to Binance. This request
              is processed in memory only — it is not logged and not stored. The native mobile app
              removes this step entirely by talking to Binance directly from your device.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Third parties your device talks to</h2>
            <p className="mt-2">
              To show balances and prices, your device (or the proxy above) contacts: Binance (your
              balances), public Ethereum RPC nodes or Etherscan (your on-chain balance), and
              CoinGecko (public market prices). We do not share any personal information with them
              beyond what is technically required to fetch this data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Cookies &amp; tracking</h2>
            <p className="mt-2">
              We do not use advertising or tracking cookies. The site may collect basic, aggregate
              traffic counts that contain no personal identifiers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Contact</h2>
            <p className="mt-2">
              Questions about privacy? Email{" "}
              <a href="mailto:hi@hushfolio.com" className="text-primary hover:underline">
                hi@hushfolio.com
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <Link href="/" className="font-mono text-xs text-muted-foreground hover:text-foreground">
            ← Back to home
          </Link>
        </div>
      </article>
    </div>
  )
}
