# Hushfolio

**Your whole crypto portfolio, in one private dashboard.**

Hushfolio shows your total crypto net worth across Binance and your Ethereum wallet —
using **read-only** API keys, with everything stored **only on your device**.
No account. No database. Nothing saved on our servers.

**Live app:** [hushfolio.com](https://hushfolio.com) — free to use in your browser.

---

## Why is the code public?

Hushfolio is a privacy product, so "trust me" isn't good enough.
This repository exists so you can **verify every claim yourself**:

| Claim | Where to check |
|---|---|
| Keys are stored only in your browser (localStorage) | [`lib/storage.ts`](lib/storage.ts) |
| The Binance proxy signs one request and stores nothing | [`app/api/binance/route.ts`](app/api/binance/route.ts) |
| ETH balances come from public RPC / Etherscan directly | [`lib/api.ts`](lib/api.ts) |
| No analytics that profile you, no tracking cookies | [`app/layout.tsx`](app/layout.tsx) |

## How it works

1. Create a **read-only** Binance API key (trading & withdrawals disabled).
2. Paste the key + secret into Settings. Optionally add an Ethereum wallet address.
3. See your total net worth, every asset, and allocation — priced live via CoinGecko.

Your keys never leave your control: they live in your browser's localStorage.
Because browsers can't call Binance directly (CORS), the web version routes that one
request through a serverless function that signs and forwards it — in memory only,
never logged, never stored. The upcoming native mobile app removes even that step by
talking to Binance directly from your device.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) · React · Tailwind CSS
- Binance REST API (HMAC-SHA256, signed server-side) · public Ethereum RPC · CoinGecko

## Running locally

```bash
pnpm install
pnpm dev
# open http://localhost:3000
```

No environment variables required — there are no server-side secrets, because there is
no server-side state.

## License

Source-available: you may read, audit, and run it for personal use.
You may **not** redistribute or sell it. See [LICENSE.md](LICENSE.md).

Contact: [hi@hushfolio.com](mailto:hi@hushfolio.com)
