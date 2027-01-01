/* ==========================================================
   LootDrop / mo24ad — Modular Store & Global Search Service
   - Separates store integrations from UI components
   - Normalized Price Record schema:
     { gameId, storeId, region, currency, currentPrice, originalPrice,
       discountPercent, availability, lastChecked, source, verified, url }
   - Includes in-memory + localStorage caching, timeouts, and
     legitimate CheapShark global search for games outside static list.
   ========================================================== */

window.StoreService = (function () {
  "use strict";

  const CACHE_KEY = "lootdrop_api_cache_v1";
  const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
  const memCache = new Map();

  function getCached(key) {
    const m = memCache.get(key);
    if (m && Date.now() - m.ts < CACHE_TTL_MS) return m.data;
    try {
      const raw = localStorage.getItem(CACHE_KEY + ":" + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts < CACHE_TTL_MS) {
        memCache.set(key, parsed);
        return parsed.data;
      }
    } catch {}
    return null;
  }

  function setCached(key, data) {
    const entry = { ts: Date.now(), data };
    memCache.set(key, entry);
    try {
      localStorage.setItem(CACHE_KEY + ":" + key, JSON.stringify(entry));
    } catch {}
  }

  async function fetchWithTimeout(url, timeoutMs = 8000) {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(id);
    }
  }

  function normalizePriceRecord(raw, regionCode = "SA") {
    const reg = window.REGION_STORES[regionCode] || window.REGION_STORES.SA;
    const orig = Number(raw.originalPrice ?? raw.original ?? 0);
    const curr = Number(raw.currentPrice ?? raw.price ?? 0);
    const disc = orig > 0 && curr < orig ? Math.round(((orig - curr) / orig) * 100) : Number(raw.discountPercent ?? raw.discount ?? 0);
    return {
      gameId: String(raw.gameId || ""),
      storeId: String(raw.storeId || raw.store || ""),
      region: regionCode,
      currency: reg.currency,
      currentPrice: curr,
      originalPrice: orig || curr,
      discountPercent: Math.max(0, Math.min(100, disc)),
      availability: raw.availability || (curr > 0 ? "available" : "unavailable"),
      lastChecked: raw.lastChecked || raw.updatedAt || null,
      source: raw.source || (raw.verified ? "Live API" : "Indicative"),
      verified: Boolean(raw.verified),
      url: raw.url || null,
      edition: raw.edition || "",
      editionAr: raw.editionAr || raw.edition || "",
    };
  }

  /* Global Search via CheapShark (legitimate public PC deals API) */
  async function searchCheapSharkGlobal(query) {
    const q = (query || "").trim();
    if (q.length < 2) return { results: [], error: null, fromCache: false };
    const cacheKey = "cs_search:" + q.toLowerCase();
    const cached = getCached(cacheKey);
    if (cached) return { results: cached, error: null, fromCache: true };

    try {
      const url = `https://www.cheapshark.com/api/1.0/games?title=${encodeURIComponent(q)}&limit=18`;
      const rows = await fetchWithTimeout(url, 7500);
      if (!Array.isArray(rows)) return { results: [], error: null, fromCache: false };
      const mapped = rows
        .filter((r) => r && r.external && r.cheapest)
        .map((r) => {
          const usd = Number(r.cheapest || 0);
          const sar = Math.round(usd * 3.75);
          return {
            id: `cs-${r.gameID}`,
            cheapsharkID: String(r.gameID),
            steamAppID: r.steamAppID || null,
            title: r.external,
            thumb: r.thumb || "",
            cheapestSAR: sar,
            cheapestUSD: usd,
            dealURL: r.cheapestDealID ? `https://www.cheapshark.com/redirect?dealID=${encodeURIComponent(r.cheapestDealID)}` : null,
            source: "CheapShark Global",
            verified: true,
            lastChecked: new Date().toISOString(),
          };
        });
      setCached(cacheKey, mapped);
      return { results: mapped, error: null, fromCache: false };
    } catch (err) {
      return { results: [], error: err.message || "Network error", fromCache: false };
    }
  }

  return {
    normalizePriceRecord,
    searchCheapSharkGlobal,
    fetchWithTimeout,
  };
})();
