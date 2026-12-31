"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItem, setLiveItem] = useState<AmazonLiveItem | null>(null);
  const [alternatives, setAlternatives] = useState<AmazonLiveItem[]>([]);
  const [variations, setVariations] = useState<AmazonLiveVariation[]>([]);
  const [selectedVariation, setSelectedVariation] =
    useState<AmazonLiveVariation | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<{ region?: AmazonStoreRegion }>;
      if (custom?.detail?.region === "ES" || custom?.detail?.region === "US") {
        setRegion(custom.detail.region);
      }
    };
    window.addEventListener(AMAZON_REGION_EVENT, onRegionChange);
    return () => window.removeEventListener(AMAZON_REGION_EVENT, onRegionChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;

    async function loadLive() {
      const hasAsin = Boolean(product.asinES);
      const res = await fetchAmazonBundle({
        asins: product.asinES ? [product.asinES] : [],
        searchQueries: !hasAsin && product.queryES ? [product.queryES] : [],
        variationAsin: product.asinES || undefined,
      });
      if (cancelled || !res.live) return;

      let primary: AmazonLiveItem | null = null;
      let searchHits: AmazonLiveItem[] = [];

      if (product.asinES && res.items[product.asinES.toUpperCase()]) {
        primary = res.items[product.asinES.toUpperCase()];
      } else if (product.queryES && res.searches[product.queryES]?.length) {
        searchHits = res.searches[product.queryES];
        primary = searchHits.find((x) => x.in_stock) || searchHits[0] || null;
      }

      if (!primary) return;
      setLiveItem(primary);
      setImgError(false);

      if (res.variations.length > 1) {
        setVariations(res.variations);
      } else if (primary.asin && !compact) {
        const varRes = await fetchAmazonVariations(primary.asin);
        if (!cancelled && varRes.variations.length > 1) {
          setVariations(varRes.variations);
        }
      }

      if (primary.is_out_of_stock) {
        let pool = searchHits;
        if (pool.length === 0 && product.queryES) {
          pool = await fetchAmazonSearch(product.queryES);
        }
        if (!cancelled) {
          setAlternatives(
            pool.filter((x) => x.in_stock && x.asin !== primary?.asin).slice(0, 2)
          );
        }
      }
    }

    loadLive();
    return () => {
      cancelled = true;
    };
  }, [region, product.asinES, product.queryES, compact]);

  const isESLive = region === "ES" && Boolean(liveItem);
  const activeUrl = isESLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const activeImage =
    isESLive && !imgError
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;
  const activePrice = isESLive
    ? selectedVariation?.price_display || liveItem?.price_display || null
    : null;
  const activeListPrice = isESLive
    ? selectedVariation?.list_price_display || liveItem?.list_price_display || null
    : null;
  const activeSavingsPct = isESLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isESLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isESLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const formattedFetchedAt =
    isESLive && activePrice ? formatAmazonFetchedAt(liveItem?.fetched_at) : null;

  return (
    <aside className="stitch-card relative overflow-hidden border-[#c89648]/40 bg-gradient-to-br from-white via-amber-50/25 to-white p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        {activeImage && (
          <a
            href={activeUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className={`shrink-0 overflow-hidden rounded-xl border border-[#e2dfd7] bg-white p-2.5 shadow-sm flex items-center justify-center ${
              compact ? "h-24 w-24" : "h-36 w-36 sm:h-40 sm:w-40"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={product.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#0d121c] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f4e2bc]">
              {product.badge}
            </span>
            {isESLive && activePrice && activeInStock && !activeOutOfStock && (
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
          </div>

          <h3
            className={`mt-3 font-display font-extrabold text-slate-900 ${
              compact ? "text-lg" : "text-xl sm:text-2xl"
            }`}
          >
            {product.title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">{product.subtitle}</p>

          {/* Strict Hybrid Mode: live price ONLY in ES with verified live price_display */}
          {isESLive && activePrice && (
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold text-slate-900">
                {activePrice}
              </span>
              {activeListPrice && activeListPrice !== activePrice && (
                <span className="font-mono text-xs text-slate-400 line-through">
                  {activeListPrice}
                </span>
              )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="rounded-md bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
            </div>
          )}

          {/* Out-of-stock amber alert + automatic SearchItems alternatives */}
          {isESLive && activeOutOfStock && (
            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
              <p className="font-semibold">
                ⚠ Temporalmente sin stock en Amazon.es
              </p>
              {alternatives.length > 0 && (
                <div className="mt-2 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-800">
                    Alternativas disponibles ahora en stock:
                  </p>
                  {alternatives.map((alt) => (
                    <a
                      key={alt.asin}
                      href={alt.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 text-slate-800 hover:border-[#c89648]"
                    >
                      <span className="truncate font-medium">
                        {alt.title || alt.asin}
                      </span>
                      {alt.price_display && (
                        <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-700">
                          {alt.price_display}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Interactive GetVariations selector when variations.length > 1 */}
          {isESLive && variations.length > 1 && !compact && (
            <div className="mt-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Opciones disponibles en Amazon.es:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isActive =
                    selectedVariation?.asin === v.asin ||
                    (!selectedVariation && v.asin === liveItem?.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => {
                        setSelectedVariation(v);
                        setImgError(false);
                      }}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        isActive
                          ? "border-[#0d121c] bg-[#0d121c] text-[#f4e2bc]"
                          : "border-slate-300 bg-white text-slate-700 hover:border-[#c89648]"
                      }`}
                    >
                      {v.label}
                      {v.price_display ? ` · ${v.price_display}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!compact && product.features.length > 0 && (
            <ul className="mt-3.5 space-y-1.5 text-sm text-slate-700">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b84a39]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-col items-start gap-2">
            <AmazonButton
              spec={{
                queryES: product.queryES,
                queryUS: product.queryUS,
                asinES: product.asinES,
                asinUS: product.asinUS,
              }}
              liveUrl={activeUrl}
              label={product.ctaLabel}
              size={compact ? "sm" : "md"}
              showRegionToggle={!compact}
              regionOverride={region}
              onRegionChange={setRegion}
            />
            <span className="font-mono text-[10px] text-slate-500">
              Enlace de afiliado Amazon · Sin coste extra
              {formattedFetchedAt
                ? ` · Precio y disponibilidad actualizados el ${formattedFetchedAt} (hora de España) en Amazon.es, sujetos a cambios.`
                : ""}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
