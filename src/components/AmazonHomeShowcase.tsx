"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  FEATURED_AMAZON_CATALOG,
  saveUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

const STAR_PRODUCTS: Array<AmazonProductRecommendation & { icon: string }> = [
  { ...FEATURED_AMAZON_CATALOG["agujas-costura"], icon: "🪡" },
  { ...FEATURED_AMAZON_CATALOG["maquinas-de-coser"], icon: "⚙️" },
  { ...FEATURED_AMAZON_CATALOG["remalladoras-y-bordadoras"], icon: "✨" },
  { ...FEATURED_AMAZON_CATALOG["hilos-de-costura"], icon: "🧶" },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveById, setLiveById] = useState<Record<string, AmazonLiveItem>>({});
  const [altsById, setAltsById] = useState<Record<string, AmazonLiveItem[]>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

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

    async function loadShowcase() {
      const asins = STAR_PRODUCTS.map((p) => p.asinES).filter(
        (a): a is string => Boolean(a)
      );
      const queries = STAR_PRODUCTS.filter((p) => !p.asinES).map((p) => p.queryES);
      const res = await fetchAmazonBundle({ asins, searchQueries: queries });
      if (cancelled || !res.live) return;

      const nextLive: Record<string, AmazonLiveItem> = {};
      const nextAlts: Record<string, AmazonLiveItem[]> = {};

      for (const prod of STAR_PRODUCTS) {
        let matched: AmazonLiveItem | null = null;
        let hits: AmazonLiveItem[] = [];
        if (prod.asinES && res.items[prod.asinES.toUpperCase()]) {
          matched = res.items[prod.asinES.toUpperCase()];
        } else if (res.searches[prod.queryES]?.length) {
          hits = res.searches[prod.queryES];
          matched = hits.find((x) => x.in_stock) || hits[0] || null;
        }
        if (matched) {
          nextLive[prod.id] = matched;
          if (matched.is_out_of_stock && hits.length > 1) {
            nextAlts[prod.id] = hits
              .filter((x) => x.in_stock && x.asin !== matched?.asin)
              .slice(0, 1);
          }
        }
      }

      if (!cancelled) {
        setLiveById(nextLive);
        setAltsById(nextAlts);
      }
    }

    loadShowcase();
    return () => {
      cancelled = true;
    };
  }, [region]);

  const anyLivePrice = useMemo(() => {
    if (region !== "ES") return false;
    return Object.values(liveById).some((item) => Boolean(item?.price_display));
  }, [region, liveById]);

  const fetchedLabel = useMemo(() => {
    if (!anyLivePrice) return null;
    const iso = Object.values(liveById).find((item) => item?.fetched_at)?.fetched_at;
    return formatAmazonFetchedAt(iso);
  }, [anyLivePrice, liveById]);

  const switchRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
            Selección Esencial de Taller en Amazon
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Imprescindibles de Costura: Agujas, Máquinas e Hilos Estrella
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Referencias verificadas por nuestro equipo técnico para coser sin saltos de puntada ni
            roturas de hilo.
          </p>
        </div>

        <div
          className="inline-flex rounded-xl border border-[#e2dfd7] bg-white p-1 shadow-sm"
          role="group"
          aria-label="Cambiar tienda Amazon"
        >
          <button
            type="button"
            onClick={() => switchRegion("ES")}
            className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
              region === "ES"
                ? "bg-[#0d121c] text-[#f4e2bc]"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            España (Amazon.es)
          </button>
          <button
            type="button"
            onClick={() => switchRegion("US")}
            className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
              region === "US"
                ? "bg-[#0d121c] text-[#f4e2bc]"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            USA / Latam (Amazon.com)
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STAR_PRODUCTS.map((prod) => {
          const live = region === "ES" ? liveById[prod.id] : undefined;
          const isESLive = region === "ES" && Boolean(live);
          const img =
            isESLive && !imgErrors[prod.id]
              ? live?.image_large_url || live?.image_medium_url || null
              : null;
          const price = isESLive ? live?.price_display || null : null;
          const listPrice = isESLive ? live?.list_price_display || null : null;
          const savings = isESLive ? live?.savings_percentage ?? null : null;
          const inStock = isESLive ? Boolean(live?.in_stock) : false;
          const outOfStock = isESLive ? Boolean(live?.is_out_of_stock) : false;
          const alt = isESLive ? altsById[prod.id]?.[0] : undefined;

          return (
            <article
              key={prod.id}
              className="stitch-card flex flex-col justify-between overflow-hidden border-[#c89648]/35 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[#0d121c] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                    {prod.badge}
                  </span>
                </div>

                {img ? (
                  <a
                    href={live?.detail_page_url || "#"}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="mt-4 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[#e2dfd7] bg-white p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={prod.title}
                      loading="lazy"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [prod.id]: true }))
                      }
                      className="h-full w-full object-contain"
                    />
                  </a>
                ) : (
                  <div className="mt-4 flex h-20 items-center gap-3 rounded-xl border border-[#e2dfd7] bg-[#f9f7f3] px-4">
                    <span className="text-3xl" aria-hidden="true">
                      {prod.icon}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-600">
                      Referencia verificada ·{" "}
                      {region === "ES" ? "Amazon.es" : "Amazon.com"}
                    </span>
                  </div>
                )}

                <h3 className="mt-3.5 font-display text-base font-extrabold leading-snug text-slate-900">
                  {prod.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {prod.subtitle}
                </p>

                {/* Strict Hybrid Mode: live price ONLY in ES + live + price_display */}
                {isESLive && price && (
                  <div className="mt-3 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-slate-900">
                        {price}
                      </span>
                      {listPrice && listPrice !== price && (
                        <span className="font-mono text-[11px] text-slate-400 line-through">
                          {listPrice}
                        </span>
                      )}
                      {typeof savings === "number" && savings > 0 && (
                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          -{savings}%
                        </span>
                      )}
                    </div>
                    {inStock && !outOfStock && (
                      <p className="font-mono text-[10px] font-bold text-emerald-700">
                        ✓ En stock en Amazon.es
                      </p>
                    )}
                  </div>
                )}

                {isESLive && outOfStock && (
                  <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-2 text-[11px] text-amber-900">
                    <p className="font-semibold">⚠ Temporalmente sin stock</p>
                    {alt && (
                      <a
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="mt-1 block truncate font-medium underline"
                      >
                        Alternativa: {alt.title || alt.asin}
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <AmazonButton
                  spec={{
                    queryES: prod.queryES,
                    queryUS: prod.queryUS,
                    asinES: prod.asinES,
                    asinUS: prod.asinUS,
                  }}
                  liveUrl={isESLive ? live?.detail_page_url || null : null}
                  label={prod.ctaLabel}
                  size="sm"
                  regionOverride={region}
                  onRegionChange={setRegion}
                />
              </div>
            </article>
          );
        })}
      </div>

      <p className="font-mono text-[10px] text-slate-500">
        Enlaces de afiliado de Amazon (sin coste adicional para ti).
        {anyLivePrice && fetchedLabel
          ? ` Precios y disponibilidad en Amazon.es actualizados el ${fetchedLabel} (hora de España), sujetos a cambios.`
          : ""}
      </p>
    </section>
  );
}
