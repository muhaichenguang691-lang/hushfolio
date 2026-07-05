import type { Asset, Portfolio, Settings } from "./types"

// Map of Binance/common ticker symbols -> CoinGecko ids + display names.
// Used to fetch USD prices from the CoinGecko free API.
const COIN_MAP: Record<string, { id: string; name: string }> = {
  BTC: { id: "bitcoin", name: "Bitcoin" },
  ETH: { id: "ethereum", name: "Ethereum" },
  BNB: { id: "binancecoin", name: "BNB" },
  SOL: { id: "solana", name: "Solana" },
  XRP: { id: "ripple", name: "XRP" },
  ADA: { id: "cardano", name: "Cardano" },
  DOGE: { id: "dogecoin", name: "Dogecoin" },
  AVAX: { id: "avalanche-2", name: "Avalanche" },
  DOT: { id: "polkadot", name: "Polkadot" },
  MATIC: { id: "matic-network", name: "Polygon" },
  POL: { id: "polygon-ecosystem-token", name: "Polygon" },
  LINK: { id: "chainlink", name: "Chainlink" },
  LTC: { id: "litecoin", name: "Litecoin" },
  TRX: { id: "tron", name: "TRON" },
  ATOM: { id: "cosmos", name: "Cosmos" },
  UNI: { id: "uniswap", name: "Uniswap" },
  XLM: { id: "stellar", name: "Stellar" },
  NEAR: { id: "near", name: "NEAR Protocol" },
  APT: { id: "aptos", name: "Aptos" },
  ARB: { id: "arbitrum", name: "Arbitrum" },
  OP: { id: "optimism", name: "Optimism" },
  FIL: { id: "filecoin", name: "Filecoin" },
  ICP: { id: "internet-computer", name: "Internet Computer" },
  ETC: { id: "ethereum-classic", name: "Ethereum Classic" },
  SHIB: { id: "shiba-inu", name: "Shiba Inu" },
  BCH: { id: "bitcoin-cash", name: "Bitcoin Cash" },
  AAVE: { id: "aave", name: "Aave" },
  SUI: { id: "sui", name: "Sui" },
  PEPE: { id: "pepe", name: "Pepe" },
}

// Stablecoins are pinned to $1 to avoid extra lookups.
const STABLES = new Set(["USDT", "USDC", "BUSD", "DAI", "TUSD", "FDUSD", "USD"])

function coinName(symbol: string): string {
  if (STABLES.has(symbol)) return symbol === "USDT" ? "Tether" : symbol === "USDC" ? "USD Coin" : symbol
  return COIN_MAP[symbol]?.name ?? symbol
}

type RawBalance = { asset: string; amount: number }

async function fetchBinanceBalances(key: string, secret: string): Promise<RawBalance[]> {
  const res = await fetch("/api/binance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, secret }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error ?? `Binance API error ${res.status}`)
  const balances: { asset: string; free: string; locked: string }[] = data.balances ?? []
  return balances
    .map((b) => ({ asset: b.asset, amount: Number(b.free) + Number(b.locked) }))
    .filter((b) => b.amount > 0 && !b.asset.startsWith("LD"))
}

async function fetchEthBalance(address: string, etherscanKey: string): Promise<number> {
  // Prefer Etherscan when a key is provided, otherwise fall back to a public RPC.
  if (etherscanKey) {
    const url = `https://api.etherscan.io/v2/api?chainid=1&module=account&action=balance&address=${address}&tag=latest&apikey=${etherscanKey}`
    const res = await fetch(url)
    if (res.ok) {
      const data = await res.json()
      if (data.status === "1" || data.result) {
        const wei = BigInt(data.result)
        return Number(wei) / 1e18
      }
      throw new Error(`Etherscan error: ${data.message || data.result}`)
    }
  }
  // Public JSON-RPC fallbacks (no key required, CORS enabled). Tried in order.
  const RPCS = ["https://ethereum-rpc.publicnode.com", "https://eth.drpc.org"]
  let lastError = "Ethereum RPC unavailable"
  for (const ep of RPCS) {
    try {
      const res = await fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "eth_getBalance",
          params: [address, "latest"],
        }),
      })
      if (!res.ok) {
        lastError = `Ethereum RPC error ${res.status}`
        continue
      }
      const data = await res.json()
      if (data.error) {
        lastError = `Ethereum RPC error: ${data.error.message}`
        continue
      }
      return Number(BigInt(data.result)) / 1e18
    } catch (e) {
      lastError = e instanceof Error ? e.message : "Ethereum RPC failed"
    }
  }
  throw new Error(lastError)
}

async function fetchPrices(symbols: string[]): Promise<Record<string, number>> {
  const ids = Array.from(
    new Set(symbols.map((s) => COIN_MAP[s]?.id).filter(Boolean)),
  ) as string[]
  if (ids.length === 0) return {}
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=usd`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`CoinGecko API error ${res.status}`)
  const data: Record<string, { usd: number }> = await res.json()

  const prices: Record<string, number> = {}
  for (const [symbol, info] of Object.entries(COIN_MAP)) {
    if (data[info.id]?.usd != null) prices[symbol] = data[info.id].usd
  }
  return prices
}

export async function fetchPortfolio(settings: Settings): Promise<Portfolio> {
  const errors: string[] = []
  const raw: RawBalance[] = []

  // Binance
  if (settings.binanceKey && settings.binanceSecret) {
    try {
      raw.push(...(await fetchBinanceBalances(settings.binanceKey, settings.binanceSecret)))
    } catch (e) {
      errors.push(e instanceof Error ? e.message : "Binance fetch failed")
    }
  }

  // Ethereum wallet
  if (settings.ethAddress) {
    try {
      const ethAmount = await fetchEthBalance(settings.ethAddress, settings.etherscanKey)
      if (ethAmount > 0) raw.push({ asset: "ETH", amount: ethAmount })
    } catch (e) {
      errors.push(e instanceof Error ? e.message : "Ethereum fetch failed")
    }
  }

  // Merge same symbols (e.g. ETH from both Binance and wallet)
  const merged = new Map<string, number>()
  for (const b of raw) merged.set(b.asset, (merged.get(b.asset) ?? 0) + b.amount)

  // Prices
  let prices: Record<string, number> = {}
  try {
    prices = await fetchPrices(Array.from(merged.keys()))
  } catch (e) {
    errors.push(e instanceof Error ? e.message : "Price fetch failed")
  }

  const assets: Asset[] = []
  for (const [symbol, amount] of merged.entries()) {
    const price = STABLES.has(symbol) ? 1 : (prices[symbol] ?? 0)
    assets.push({
      symbol,
      name: coinName(symbol),
      amount,
      price,
      value: amount * price,
      source: symbol === "ETH" && settings.ethAddress && !settings.binanceKey ? "ethereum" : "binance",
    })
  }

  assets.sort((a, b) => b.value - a.value)
  const total = assets.reduce((sum, a) => sum + a.value, 0)

  if (errors.length > 0 && assets.length === 0) {
    throw new Error(errors.join(" · "))
  }

  return { total, assets }
}
