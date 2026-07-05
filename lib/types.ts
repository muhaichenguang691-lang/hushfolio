export type Settings = {
  binanceKey: string
  binanceSecret: string
  ethAddress: string
  etherscanKey: string
}

export type Asset = {
  symbol: string
  name: string
  amount: number
  price: number
  value: number
  source: "binance" | "ethereum"
}

export type Portfolio = {
  total: number
  assets: Asset[]
}

export const EMPTY_SETTINGS: Settings = {
  binanceKey: "",
  binanceSecret: "",
  ethAddress: "",
  etherscanKey: "",
}
