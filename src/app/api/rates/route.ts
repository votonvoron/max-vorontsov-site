import { NextResponse } from "next/server";
import { RATES } from "@/lib/currency";

type MinfinRecord = {
  currency?: string;
  ccy?: string;
  bid?: string;
  ask?: string;
};

type RatesResponse = {
  date: string;
  uahPerUsd: number;
  uahPerEur: number;
  source: string;
  fetchedAt: string;
};

type CacheEntry = {
  expiresAt: number;
  data: RatesResponse;
};

// In-memory cache in the server runtime
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const GLOBAL_KEY = "__minfinRatesCache";

function getCache(): CacheEntry | null {
  const g = globalThis as any;
  const entry = g[GLOBAL_KEY] as CacheEntry | undefined;
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) return null;
  return entry;
}

function setCache(data: RatesResponse) {
  const g = globalThis as any;
  const entry: CacheEntry = {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };
  g[GLOBAL_KEY] = entry;
}

function todayYMD(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseMid(rec?: MinfinRecord): number | null {
  if (!rec || rec.bid == null || rec.ask == null) return null;
  const bid = parseFloat(rec.bid);
  const ask = parseFloat(rec.ask);
  if (!isFinite(bid) || !isFinite(ask)) return null;
  return (bid + ask) / 2;
}

export async function GET() {
  const cached = getCache();
  if (cached) {
    return NextResponse.json(cached.data, {
      headers: {
        "Cache-Control": "public, max-age=600, stale-while-revalidate=600",
      },
    });
  }

  const apiKey = process.env.MINFIN_API_KEY;
  const date = todayYMD();

  // Fallback data based on manual constants
  const fallback: RatesResponse = {
    date,
    uahPerUsd: RATES.eurToUah / RATES.eurToUsd, // приблизительный USDUAH
    uahPerEur: RATES.eurToUah,
    source: "fallback-manual",
    fetchedAt: new Date().toISOString(),
  };

  if (!apiKey) {
    setCache(fallback);
    return NextResponse.json(fallback, { status: 200 });
  }

  const url = `https://api.minfin.com.ua/mb/${apiKey}/${date}/`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      setCache(fallback);
      return NextResponse.json(fallback, { status: 200 });
    }
    const data = (await res.json()) as MinfinRecord[];

    const findByCode = (code: string) =>
      data.find(
        (r) =>
          r.currency?.toLowerCase() === code ||
          r.ccy?.toLowerCase() === code
      );

    const usdRec = findByCode("usd");
    const eurRec = findByCode("eur");

    const midUsd = parseMid(usdRec);
    const midEur = parseMid(eurRec);

    let uahPerUsd = midUsd ?? fallback.uahPerUsd;
    let uahPerEur: number;

    if (midEur != null) {
      // прямой EURUAH с межбанка
      uahPerEur = midEur;
    } else if (midUsd != null) {
      // нет EURUAH — оценим через кросс EURUSD
      // берем ручной EURUSD из RATES
      uahPerEur = midUsd * RATES.eurToUsd;
    } else {
      uahPerEur = fallback.uahPerEur;
      uahPerUsd = fallback.uahPerUsd;
    }

    const payload: RatesResponse = {
      date,
      uahPerUsd,
      uahPerEur,
      source: "minfin-mb",
      fetchedAt: new Date().toISOString(),
    };

    setCache(payload);

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, max-age=600, stale-while-revalidate=600",
      },
    });
  } catch (_err) {
    setCache(fallback);
    return NextResponse.json(fallback, { status: 200 });
  }
}

