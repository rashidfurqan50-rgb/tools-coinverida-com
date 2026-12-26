const ALLOWED_IDS = new Set(["bitcoin", "ethereum", "solana", "binancecoin", "ripple", "dogecoin"]);
const ALLOWED_CURRENCIES = new Set(["usd", "eur", "pkr"]);

export async function onRequestGet({ request, env }) {
  if (!env.COINGECKO_API_KEY) {
    return Response.json({ error: "Market data is not configured." }, { status: 503 });
  }

  const incoming = new URL(request.url);
  const ids = (incoming.searchParams.get("ids") || "")
    .split(",")
    .filter((id) => ALLOWED_IDS.has(id));
  const currencies = (incoming.searchParams.get("vs_currencies") || "usd,eur,pkr")
    .split(",")
    .filter((currency) => ALLOWED_CURRENCIES.has(currency));

  if (!ids.length || !currencies.length) {
    return Response.json({ error: "Invalid market query." }, { status: 400 });
  }

  const apiUrl = new URL("https://api.coingecko.com/api/v3/simple/price");
  apiUrl.searchParams.set("ids", ids.join(","));
  apiUrl.searchParams.set("vs_currencies", currencies.join(","));
  apiUrl.searchParams.set("include_24hr_change", "true");

  try {
    const upstream = await fetch(apiUrl.toString(), {
      headers: {
        accept: "application/json",
        "x-cg-demo-api-key": env.COINGECKO_API_KEY
      },
      cf: { cacheTtl: 60, cacheEverything: true }
    });

    if (!upstream.ok) {
      return Response.json(
        { error: "Market provider temporarily unavailable.", providerStatus: upstream.status },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    const data = await upstream.json();
    return Response.json(data, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=60" }
    });
  } catch {
    return Response.json(
      { error: "Unable to retrieve market data right now." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
