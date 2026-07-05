import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Use — Hushfolio",
  description: "The terms for using Hushfolio.",
}

export default function TermsPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Terms of Use</h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">Last updated: June 29, 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground">Acceptance</h2>
            <p className="mt-2">
              By using Hushfolio you agree to these terms. If you do not agree, please do not use the
              app.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">What Hushfolio is</h2>
            <p className="mt-2">
              Hushfolio is a read-only tool that displays cryptocurrency balances you connect via
              your own API keys and wallet addresses. It does not custody funds, execute trades, or
              move assets, and it never can.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Your responsibilities</h2>
            <p className="mt-2">
              You are responsible for keeping your API keys read-only and for the security of your
              own device. Always disable trading and withdrawal permissions on any key you connect.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Not financial advice</h2>
            <p className="mt-2">
              Hushfolio displays balances and prices for informational purposes only. Nothing in the
              app is investment, financial, tax, or legal advice. Market data may be delayed or
              inaccurate.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">No warranty &amp; limitation of liability</h2>
            <p className="mt-2">
              The app is provided &quot;as is&quot;, without warranties of any kind. To the maximum
              extent permitted by law, Hushfolio is not liable for any loss arising from your use of
              the app, including inaccurate data or third-party service outages.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">Contact</h2>
            <p className="mt-2">
              Questions? Email{" "}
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
