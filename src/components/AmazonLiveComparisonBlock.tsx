"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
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
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  transactionalSubtype?: TransactionalSubtype | null;
}

export default function AmazonLiveComparisonBlock({
  products,
  transactionalSubtype,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIdx, setLiveByIdx] = useState<Record<number, AmazonLiveItem>>({});
  const [alternativesByIdx, setAlternativesByIdx] = useState<
    Record<number, AmazonLiveItem[]>
  >({});
  const [variationsByIdx, setVariationsByIdx] = useState<
    Record<number, AmazonLiveVariation[]>
  >({});
  const [selectedVarByIdx, setSelectedVarByIdx] = useState<
    Record<number, AmazonLiveVariation>
  >({});
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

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
    if (region !== "ES" || products.length === 0) return;
    let cancelled = false;

    async function loadAll() {
      const asins = products
        .map((p) => p.asinES)
        .filter((a): a is string => Boolean(a));
      const queries = products
        .filter((p) => !p.asinES && Boolean(p.queryES))
        .map((p) => p.queryES);

      const res = await fetchAmazonBundle({
        asins,
        searchQueries: queries,
        variationAsin: products[0]?.asinES || undefined,
      });
      if (cancelled || !res.live) return;

      const nextLive: Record<number, AmazonLiveItem> = {};
      const nextAlts: Record<number, AmazonLiveItem[]> = {};
      const nextVars: Record<number, AmazonLiveVariation[]> = {};

      if (res.variations.length > 1) {
        nextVars[0] = res.variations;
      }

      for (let i = 0; i < products.length; i++) {
        const prod = products[i];
        let matched: AmazonLiveItem | null = null;
        let hits: AmazonLiveItem[] = [];

        if (prod.asinES && res.items[prod.asinES.toUpperCase()]) {
          matched = res.items[prod.asinES.toUpperCase()];
        } else if (prod.queryES && res.searches[prod.queryES]?.length) {
          hits = res.searches[prod.queryES];
          matched = hits.find((x) => x.in_stock) || hits[0] || null;
        }

        if (matched) {
          nextLive[i] = matched;
          if (matched.is_out_of_stock) {
            let pool = hits;
            if (pool.length === 0 && prod.queryES) {
              pool = await fetchAmazonSearch(prod.queryES);
            }
            const inStockAlts = pool
              .filter((x) => x.in_stock && x.asin !== matched?.asin)
              .slice(0, 2);
            if (inStockAlts.length > 0) {
              nextAlts[i] = inStockAlts;
            }
          }
        }
      }

      if (cancelled) return;
      setLiveByIdx(nextLive);
      setAlternativesByIdx(nextAlts);
      if (Object.keys(nextVars).length > 0) {
        setVariationsByIdx((prev) => ({ ...prev, ...nextVars }));
      }

      // Fetch GetVariations for primary resolved ASIN if not already loaded
      const primaryAsin = nextLive[0]?.asin;
      if (primaryAsin && !nextVars[0]) {
        const vRes = await fetchAmazonVariations(primaryAsin);
        if (!cancelled && vRes.variations.length > 1) {
          setVariationsByIdx((prev) => ({ ...prev, 0: vRes.variations }));
        }
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, [region, products]);

  const anyLivePrice = useMemo(() => {
    if (region !== "ES") return false;
    return Object.entries(liveByIdx).some(([idxStr, item]) => {
      const sel = selectedVarByIdx[Number(idxStr)];
      return Boolean(sel?.price_display || item?.price_display);
    });
  }, [region, liveByIdx, selectedVarByIdx]);

  const latestFetchedAt = useMemo(() => {
    if (!anyLivePrice) return null;
    const firstIso = Object.values(liveByIdx).find((i) => i?.fetched_at)?.fetched_at;
    return formatAmazonFetchedAt(firstIso);
  }, [anyLivePrice, liveByIdx]);

  const sectionTitle =
    transactionalSubtype === "single-product"
      ? "Ficha detallada del producto protagonista y alternativas"
      : transactionalSubtype === "vs-comparison"
      ? "Comparativa individual de los modelos enfrentados"
      : "Análisis detallado de los mejores modelos en Amazon";

  const switchRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    saveUserAmazonRegion(next);
  };

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {sectionTitle}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tarjetas / Tabla Comparativa toggle */}
          <div
            className="inline-flex rounded-xl border border-[#e2dfd7] bg-white p-1 shadow-sm"
            role="group"
            aria-label="Modo de visualización de productos"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                viewMode === "cards"
                  ? "bg-[#0d121c] text-[#f4e2bc]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                viewMode === "table"
                  ? "bg-[#0d121c] text-[#f4e2bc]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>

          {/* Region switcher */}
          <div
            className="inline-flex rounded-xl border border-[#e2dfd7] bg-white p-1 shadow-sm"
            role="group"
            aria-label="Tienda de Amazon"
          >
            <button
              type="button"
              onClick={() => switchRegion("ES")}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                region === "ES"
                  ? "bg-[#c89648] text-[#0d121c]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Amazon.es
            </button>
            <button
              type="button"
              onClick={() => switchRegion("US")}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                region === "US"
                  ? "bg-[#c89648] text-[#0d121c]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Amazon.com
            </button>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#0d121c] font-mono text-xs uppercase tracking-wider text-[#f4e2bc]">
              <tr>
                <th className="px-4 py-3">Modelo</th>
                <th className="px-4 py-3">Ideal para</th>
                <th className="px-4 py-3">Compatibilidad / Clave</th>
                {anyLivePrice && <th className="px-4 py-3">Precio (ES)</th>}
                <th className="px-4 py-3 text-right">Amazon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((prod, idx) => {
                const live = region === "ES" ? liveByIdx[idx] : undefined;
                const sel = region === "ES" ? selectedVarByIdx[idx] : undefined;
                const img =
                  region === "ES" && !imgErrors[idx]
                    ? sel?.image_url || live?.image_medium_url || live?.image_large_url || null
                    : null;
                const price =
                  region === "ES" ? sel?.price_display || live?.price_display || null : null;
                const listPrice =
                  region === "ES"
                    ? sel?.list_price_display || live?.list_price_display || null
                    : null;
                const savings =
                  region === "ES"
                    ? sel?.savings_percentage ?? live?.savings_percentage ?? null
                    : null;
                const inStock =
                  region === "ES" ? (sel ? sel.in_stock : Boolean(live?.in_stock)) : false;
                const outOfStock =
                  region === "ES"
                    ? sel
                      ? sel.is_out_of_stock
                      : Boolean(live?.is_out_of_stock)
                    : false;
                const url =
                  region === "ES"
                    ? sel?.detail_page_url || live?.detail_page_url || null
                    : null;

                return (
                  <tr
                    key={`${prod.name}-${idx}`}
                    className={idx % 2 === 1 ? "bg-[#f9f7f3]/70" : "bg-white"}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {img && (
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e2dfd7] bg-white p-1 flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img}
                              alt={prod.name}
                              loading="lazy"
                              onError={() =>
                                setImgErrors((prev) => ({ ...prev, [idx]: true }))
                              }
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#b84a39]">
                            #{idx + 1} · {prod.badge || "Recomendado"}
                          </span>
                          <p className="font-display font-bold text-slate-900">
                            {prod.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700">{prod.bestFor}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {prod.compatibility || prod.material || prod.weight || "Uso doméstico estándar"}
                    </td>
                    {anyLivePrice && (
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {price ? (
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className="font-display font-extrabold text-slate-900">
                                {price}
                              </span>
                              {typeof savings === "number" && savings > 0 && (
                                <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{savings}%
                                </span>
                              )}
                            </div>
                            {listPrice && listPrice !== price && (
                              <span className="font-mono text-[10px] text-slate-400 line-through">
                                {listPrice}
                              </span>
                            )}
                            {inStock && !outOfStock && (
                              <span className="font-mono text-[10px] font-semibold text-emerald-700">
                                ✓ En stock
                              </span>
                            )}
                            {outOfStock && (
                              <span className="font-mono text-[10px] font-semibold text-amber-700">
                                Sin stock
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-400">—</span>
                        )}
                      </td>
                    )}
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <AmazonButton
                        spec={{
                          queryES: prod.queryES,
                          queryUS: prod.queryUS,
                          asinES: prod.asinES,
                          asinUS: prod.asinUS,
                        }}
                        liveUrl={url}
                        label="Ver en Amazon"
                        size="sm"
                        regionOverride={region}
                        onRegionChange={setRegion}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const live = region === "ES" ? liveByIdx[idx] : undefined;
            const sel = region === "ES" ? selectedVarByIdx[idx] : undefined;
            const isESLive = region === "ES" && Boolean(live);
            const img =
              isESLive && !imgErrors[idx]
                ? sel?.image_url || live?.image_large_url || live?.image_medium_url || null
                : null;
            const price = isESLive
              ? sel?.price_display || live?.price_display || null
              : null;
            const listPrice = isESLive
              ? sel?.list_price_display || live?.list_price_display || null
              : null;
            const savings = isESLive
              ? sel?.savings_percentage ?? live?.savings_percentage ?? null
              : null;
            const inStock = isESLive
              ? sel
                ? sel.in_stock
                : Boolean(live?.in_stock)
              : false;
            const outOfStock = isESLive
              ? sel
                ? sel.is_out_of_stock
                : Boolean(live?.is_out_of_stock)
              : false;
            const activeUrl = isESLive
              ? sel?.detail_page_url || live?.detail_page_url || null
              : null;
            const alts = isESLive ? alternativesByIdx[idx] || [] : [];
            const vars = isESLive ? variationsByIdx[idx] || [] : [];

            return (
              <div
                key={`${prod.name}-${idx}`}
                className="stitch-card overflow-hidden p-5 sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {img && (
                    <a
                      href={activeUrl || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="h-36 w-36 shrink-0 overflow-hidden rounded-xl border border-[#e2dfd7] bg-white p-3 shadow-sm flex items-center justify-center sm:h-40 sm:w-40"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={prod.name}
                        loading="lazy"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [idx]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    </a>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-full bg-[#0d121c] px-3 py-1 font-mono text-[11px] font-bold text-[#f4e2bc]">
                            #{idx + 1} · {prod.badge || prod.bestFor}
                          </span>
                          {isESLive && price && inStock && !outOfStock && (
                            <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                              ✓ En stock
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                          {prod.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          Ideal para:{" "}
                          <strong className="text-slate-800">{prod.bestFor}</strong>
                        </p>

                        {/* Strict Hybrid Mode: live EUR pricing ONLY when ES + live + price_display */}
                        {isESLive && price && (
                          <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
                            <span className="font-display text-2xl font-extrabold text-slate-900">
                              {price}
                            </span>
                            {listPrice && listPrice !== price && (
                              <span className="font-mono text-xs text-slate-400 line-through">
                                {listPrice}
                              </span>
                            )}
                            {typeof savings === "number" && savings > 0 && (
                              <span className="rounded-md bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                -{savings}%
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <AmazonButton
                        spec={{
                          queryES: prod.queryES,
                          queryUS: prod.queryUS,
                          asinES: prod.asinES,
                          asinUS: prod.asinUS,
                        }}
                        liveUrl={activeUrl}
                        label="Ver en Amazon"
                        size="sm"
                        showRegionToggle={idx === 0}
                        regionOverride={region}
                        onRegionChange={setRegion}
                      />
                    </div>

                    {/* Out-of-stock amber alert + SearchItems alternatives */}
                    {isESLive && outOfStock && (
                      <div className="mt-3.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                        <p className="font-semibold">
                          ⚠ Temporalmente sin stock en Amazon.es
                        </p>
                        {alts.length > 0 && (
                          <div className="mt-2 space-y-1.5">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-amber-800">
                              Alternativas en stock ahora:
                            </p>
                            {alts.map((alt) => (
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
                    {isESLive && vars.length > 1 && (
                      <div className="mt-3.5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Variantes disponibles en Amazon.es:
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {vars.slice(0, 6).map((v) => {
                            const isActive =
                              sel?.asin === v.asin || (!sel && v.asin === live?.asin);
                            return (
                              <button
                                key={v.asin}
                                type="button"
                                onClick={() => {
                                  setSelectedVarByIdx((prev) => ({
                                    ...prev,
                                    [idx]: v,
                                  }));
                                  setImgErrors((prev) => ({ ...prev, [idx]: false }));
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
                  </div>
                </div>

                {(prod.compatibility || prod.material || prod.weight) && (
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                    {prod.compatibility && (
                      <span className="rounded-lg border border-[#e2dfd7] bg-[#f9f7f3] px-2.5 py-1 text-slate-700">
                        Compatibilidad: {prod.compatibility}
                      </span>
                    )}
                    {prod.material && (
                      <span className="rounded-lg border border-[#e2dfd7] bg-[#f9f7f3] px-2.5 py-1 text-slate-700">
                        Construcción: {prod.material}
                      </span>
                    )}
                    {prod.weight && (
                      <span className="rounded-lg border border-[#e2dfd7] bg-[#f9f7f3] px-2.5 py-1 text-slate-700">
                        Dato clave: {prod.weight}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  {prod.analysis}
                </p>

                {prod.keySpecs && prod.keySpecs.length > 0 && (
                  <ul className="mt-4 grid gap-2 rounded-xl bg-[#f9f7f3] p-4 text-xs text-slate-700 sm:grid-cols-2">
                    {prod.keySpecs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c89648]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                    <p className="font-mono text-xs font-bold uppercase text-emerald-800">
                      Puntos fuertes
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {(prod.pros || []).map((p) => (
                        <li key={p}>✓ {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                    <p className="font-mono text-xs font-bold uppercase text-rose-800">
                      Aspectos mejorables
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {(prod.cons || []).map((c) => (
                        <li key={c}>✕ {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Amazon Associates legal disclaimer ONLY when ES live prices are shown */}
      {anyLivePrice && latestFetchedAt && (
        <p className="rounded-xl border border-[#e2dfd7] bg-[#f9f7f3] px-4 py-2.5 font-mono text-[11px] text-slate-600">
          Precios y disponibilidad de productos en Amazon.es actualizados el{" "}
          {latestFetchedAt} (hora de España). Los precios y la disponibilidad están
          sujetos a cambios en el momento de la compra.
        </p>
      )}
    </section>
  );
}
