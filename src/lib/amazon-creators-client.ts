import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_SEARCH_QUERIES_PER_CALL = 6;
const MAX_ASINS_PER_CALL = 10;
const MEMORY_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightRequests = new Map<string, Promise<AmazonBundleResponse>>();

function normalizeAsin(raw?: string | null): string | null {
  if (!raw) return null;
  const clean = raw.trim().toUpperCase();
  return ASIN_RE.test(clean) ? clean : null;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

function isFresh<T>(entry: CacheEntry<T> | undefined): entry is CacheEntry<T> {
  return Boolean(entry && entry.expiresAt > Date.now());
}

async function postBundleChunk(payload: {
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResponse> {
  const key = JSON.stringify(payload);
  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asins: payload.asins,
          search_queries: payload.search_queries,
          ...(payload.variation_asin ? { variation_asin: payload.variation_asin } : {}),
        }),
      });
      if (!res.ok) {
        return {
          ok: false,
          live: false,
          reason: `http_${res.status}`,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
        };
      }
      const data = await res.json();
      const items = (data?.items && typeof data.items === "object"
        ? data.items
        : {}) as Record<string, AmazonLiveItem>;
      const searches = (data?.searches && typeof data.searches === "object"
        ? data.searches
        : {}) as Record<string, AmazonLiveItem[]>;
      const dimensions = Array.isArray(data?.dimensions) ? data.dimensions : [];
      const variations = Array.isArray(data?.variations) ? data.variations : [];

      const exp = Date.now() + MEMORY_TTL_MS;
      for (const asin of payload.asins) {
        itemCache.set(asin, { value: items[asin] || null, expiresAt: exp });
      }
      for (const q of payload.search_queries) {
        const list = Array.isArray(searches[q]) ? searches[q] : [];
        searchCache.set(q, { value: list, expiresAt: exp });
        for (const item of list) {
          if (item?.asin) {
            itemCache.set(item.asin, { value: item, expiresAt: exp });
          }
        }
      }
      if (payload.variation_asin) {
        variationCache.set(payload.variation_asin, {
          value: { dimensions, variations },
          expiresAt: exp,
        });
      }

      return {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        reason: typeof data?.reason === "string" ? data.reason : undefined,
        items,
        searches,
        dimensions,
        variations,
      };
    } catch {
      return {
        ok: false,
        live: false,
        reason: "network_error",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
    } finally {
      inflightRequests.delete(key);
    }
  })();

  inflightRequests.set(key, promise);
  return promise;
}

/**
 * Deduplicated, in-memory cached client for Amazon Creators API (ES).
 * Automatically chunks up to 10 ASINs and 6 search_queries per request.
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const uniqueAsins = Array.from(
    new Set((req.asins || []).map((a) => normalizeAsin(a)).filter((a): a is string => Boolean(a)))
  );
  const uniqueQueries = Array.from(
    new Set((req.searchQueries || []).map((q) => q.trim()).filter(Boolean))
  );
  const cleanVarAsin = normalizeAsin(req.variationAsin);

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of uniqueAsins) {
    const cached = itemCache.get(asin);
    if (isFresh(cached)) {
      if (cached.value) items[asin] = cached.value;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of uniqueQueries) {
    const cached = searchCache.get(q);
    if (isFresh(cached)) {
      searches[q] = cached.value;
    } else {
      missingQueries.push(q);
    }
  }

  let needVarAsin: string | undefined;
  if (cleanVarAsin) {
    const cached = variationCache.get(cleanVarAsin);
    if (isFresh(cached)) {
      dimensions = cached.value.dimensions;
      variations = cached.value.variations;
    } else {
      needVarAsin = cleanVarAsin;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCH_QUERIES_PER_CALL);
  const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVarAsin ? 1 : 0);

  let lastReason: string | undefined;
  if (totalCalls > 0) {
    const tasks: Promise<AmazonBundleResponse>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      tasks.push(
        postBundleChunk({
          asins: asinChunks[i] || [],
          search_queries: queryChunks[i] || [],
          variation_asin: i === 0 ? needVarAsin : undefined,
        })
      );
    }
    const results = await Promise.all(tasks);
    for (const r of results) {
      Object.assign(items, r.items);
      Object.assign(searches, r.searches);
      if (r.variations.length > 0) {
        variations = r.variations;
        dimensions = r.dimensions;
      }
      if (!lastReason && r.reason) lastReason = r.reason;
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasLive,
    reason: hasLive ? undefined : lastReason,
    items,
    searches,
    dimensions,
    variations,
  };
}

export async function fetchAmazonVariations(
  asin: string
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const clean = normalizeAsin(asin);
  if (!clean) return { dimensions: [], variations: [] };
  const res = await fetchAmazonBundle({ variationAsin: clean });
  return { dimensions: res.dimensions, variations: res.variations };
}

export async function fetchAmazonSearch(query: string): Promise<AmazonLiveItem[]> {
  const clean = query.trim();
  if (!clean) return [];
  const res = await fetchAmazonBundle({ searchQueries: [clean] });
  return res.searches[clean] || [];
}

/**
 * Formats an ISO timestamp for Amazon Associates legal disclaimer (Spain time).
 */
export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "Europe/Madrid",
    }).format(date);
  } catch {
    return null;
  }
}
