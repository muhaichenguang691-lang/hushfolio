import { NextRequest, NextResponse } from "next/server"
import { createHmac } from "crypto"

export async function POST(req: NextRequest) {
  try {
    const { key, secret } = await req.json()
    if (!key || !secret) {
      return NextResponse.json({ error: "Missing key or secret" }, { status: 400 })
    }

    const timestamp = Date.now()
    const query = `timestamp=${timestamp}&recvWindow=60000`
    const signature = createHmac("sha256", secret).update(query).digest("hex")
    const url = `https://api.binance.com/api/v3/account?${query}&signature=${signature}`

    const res = await fetch(url, { headers: { "X-MBX-APIKEY": key } })
    const data = await res.json()

    if (!res.ok) {
      return NextResponse.json({ error: data?.msg ?? `Binance error ${res.status}` }, { status: res.status })
    }

    // Only return balances, strip everything else
    return NextResponse.json({ balances: data.balances ?? [] })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Server error" }, { status: 500 })
  }
}
