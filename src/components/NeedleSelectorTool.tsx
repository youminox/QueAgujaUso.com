"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import { openChat, SELECT_FABRIC_EVENT } from "@/lib/chat-constants";
import {
  computeNeedleRecommendation,
  FABRIC_OPTIONS,
  MACHINE_OPTIONS,
  PROJECT_OPTIONS,
  THREAD_OPTIONS,
  type MachineCategoryId,
  type ProjectCategoryId,
  type ThreadCategoryId,
} from "@/lib/needle-database";

export default function NeedleSelectorTool() {
  const [fabricId, setFabricId] = useState<string>("denim-medio");
  const [threadId, setThreadId] = useState<ThreadCategoryId>("poly-standard");
  const [projectId, setProjectId] = useState<ProjectCategoryId>("general-garment");
  const [machineId, setMachineId] = useState<MachineCategoryId>("domestic");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveNeedle, setLiveNeedle] = useState<AmazonLiveItem | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ fabricId?: string }>;
      if (custom?.detail?.fabricId) {
        setFabricId(custom.detail.fabricId);
      }
    };
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<{ region?: AmazonStoreRegion }>;
      if (custom?.detail?.region === "ES" || custom?.detail?.region === "US") {
        setRegion(custom.detail.region);
      }
    };
    window.addEventListener(SELECT_FABRIC_EVENT, handler);
    window.addEventListener(AMAZON_REGION_EVENT, onRegionChange);
    return () => {
      window.removeEventListener(SELECT_FABRIC_EVENT, handler);
      window.removeEventListener(AMAZON_REGION_EVENT, onRegionChange);
    };
  }, []);

  const result = useMemo(
    () => computeNeedleRecommendation(fabricId, threadId, projectId, machineId),
    [fabricId, threadId, projectId, machineId]
  );

  useEffect(() => {
    setLiveNeedle(null);
    setImgError(false);
    if (region !== "ES" || !result.amazonQueryES) return;
    let cancelled = false;

    const timer = window.setTimeout(async () => {
      const res = await fetchAmazonBundle({
        searchQueries: [result.amazonQueryES],
      });
      if (cancelled || !res.live) return;
      const hits = res.searches[result.amazonQueryES] || [];
      const best = hits.find((x) => x.in_stock) || hits[0] || null;
      if (best) setLiveNeedle(best);
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [region, result.amazonQueryES]);

  const selectedMachine = MACHINE_OPTIONS.find((m) => m.id === machineId) || MACHINE_OPTIONS[0];
  const isESLive = region === "ES" && Boolean(liveNeedle);
  const liveImage =
    isESLive && !imgError
      ? liveNeedle?.image_medium_url || liveNeedle?.image_large_url || null
      : null;
  const fetchedLabel =
    isESLive && liveNeedle?.price_display
      ? formatAmazonFetchedAt(liveNeedle.fetched_at)
      : null;

  return (
    <section id="selector" className="wrap scroll-mt-24 py-12 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-xl shadow-slate-900/5">
        <div className="border-b border-slate-200 bg-[#0d121c] px-6 py-6 text-white sm:px-8">
          <span className="inline-flex rounded-full border border-[#c89648]/45 bg-[#c89648]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
            Herramienta Interactiva Gratuita · QueAgujaUso.com
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            Recomendador Técnico: ¿Qué Aguja Debo Usar?
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Selecciona tu tejido, hilo, tipo de proyecto y máquina de coser. Calculamos al instante el
            sistema exacto, calibre europeo/americano, banda de color Schmetz y ajustes de puntada.
          </p>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* 4 Selectors */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <label htmlFor="qau-fabric" className="block font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Tela o material que vas a coser
              </label>
              <select
                id="qau-fabric"
                value={fabricId}
                onChange={(e) => setFabricId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f9f7f3] px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-[#b84a39] focus:outline-none"
              >
                {Array.from(new Set(FABRIC_OPTIONS.map((f) => f.group))).map((grp) => (
                  <optgroup key={grp} label={grp}>
                    {FABRIC_OPTIONS.filter((f) => f.group === grp).map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qau-thread" className="block font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Hilo que utilizarás
              </label>
              <select
                id="qau-thread"
                value={threadId}
                onChange={(e) => setThreadId(e.target.value as ThreadCategoryId)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f9f7f3] px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-[#b84a39] focus:outline-none"
              >
                {THREAD_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label} — {t.spec}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qau-project" className="block font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                3. Proyecto o técnica de costura
              </label>
              <select
                id="qau-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value as ProjectCategoryId)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f9f7f3] px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-[#b84a39] focus:outline-none"
              >
                {PROJECT_OPTIONS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qau-machine" className="block font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                4. Tipo y marca de máquina de coser
              </label>
              <select
                id="qau-machine"
                value={machineId}
                onChange={(e) => setMachineId(e.target.value as MachineCategoryId)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-[#f9f7f3] px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-[#b84a39] focus:outline-none"
              >
                {MACHINE_OPTIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} ({m.systemCode})
                  </option>
                ))}
              </select>
              <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                Ejemplos: {selectedMachine.examples} · {selectedMachine.shankType}
              </p>
            </div>
          </div>

          {/* Instant Result Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#c89648]/40 bg-gradient-to-br from-[#0d121c] via-[#151d2c] to-[#0d121c] p-6 text-white lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#1f7a55] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Recomendación Verificada
                </span>
                <span className="font-mono text-xs text-[#f4e2bc]">{result.systemCode}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {result.needleName}
              </h3>

              {/* Visual Color Band Pill */}
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-4 w-4 rounded-full border border-white/40"
                    style={{ backgroundColor: result.topBandColor }}
                    title="Banda superior (Tipo de aguja)"
                  />
                  <span
                    className="inline-block h-4 w-4 rounded-full border border-white/40"
                    style={{ backgroundColor: result.bottomBandColor }}
                    title="Banda inferior (Grosor/Calibre)"
                  />
                </div>
                <span className="font-mono text-xs text-slate-200">{result.schmetzColorCode}</span>
              </div>

              <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <dt className="font-mono uppercase text-slate-400">Calibre UE / USA</dt>
                  <dd className="mt-1 font-display text-base font-bold text-[#f4e2bc]">
                    {result.sizeMetricUs}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <dt className="font-mono uppercase text-slate-400">Largo de puntada</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">
                    {result.stitchLengthMm}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:col-span-2">
                  <dt className="font-mono uppercase text-slate-400">Geometría de punta y prensatelas</dt>
                  <dd className="mt-1 text-slate-200">
                    {result.pointGeometry}. <strong>Prensatelas:</strong> {result.presserFoot}.
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 sm:col-span-2">
                  <dt className="font-mono uppercase text-slate-400">Ajuste de tensión y truco de taller</dt>
                  <dd className="mt-1 text-slate-200">
                    {result.tensionNote} {result.proTip}
                  </dd>
                </div>
              </dl>

              {result.warning && (
                <div className="mt-3 rounded-xl border border-amber-400/40 bg-amber-500/15 p-3 text-xs text-amber-100">
                  <strong>Aviso clave:</strong> {result.warning}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Compra el blíster exacto en Amazon:
              </p>

              {/* Optional live ES preview strip — Strict Hybrid Mode (never shown in US or live:false) */}
              {isESLive && liveNeedle && (
                <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-2.5">
                  {liveImage && (
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white p-1.5 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={liveImage}
                        alt={liveNeedle.title || result.amazonTitle}
                        loading="lazy"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-white">
                      {liveNeedle.title || result.amazonTitle}
                    </p>
                    {liveNeedle.price_display && (
                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-sm font-extrabold text-[#f4e2bc]">
                          {liveNeedle.price_display}
                        </span>
                        {liveNeedle.list_price_display &&
                          liveNeedle.list_price_display !== liveNeedle.price_display && (
                            <span className="font-mono text-[10px] text-slate-400 line-through">
                              {liveNeedle.list_price_display}
                            </span>
                          )}
                        {typeof liveNeedle.savings_percentage === "number" &&
                          liveNeedle.savings_percentage > 0 && (
                            <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                              -{liveNeedle.savings_percentage}%
                            </span>
                          )}
                        {liveNeedle.in_stock && !liveNeedle.is_out_of_stock && (
                          <span className="font-mono text-[10px] text-emerald-300">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                    )}
                    {liveNeedle.is_out_of_stock && (
                      <p className="mt-1 font-mono text-[10px] text-amber-300">
                        ⚠ Temporalmente sin stock
                      </p>
                    )}
                  </div>
                </div>
              )}

              <AmazonButton
                spec={{ queryES: result.amazonQueryES, queryUS: result.amazonQueryUS }}
                liveUrl={isESLive ? liveNeedle?.detail_page_url || null : null}
                label={`Comprar ${result.amazonTitle}`}
                variant="primary"
                size="md"
                showRegionToggle
                regionOverride={region}
                onRegionChange={setRegion}
              />

              {fetchedLabel && (
                <p className="font-mono text-[10px] text-slate-400">
                  Precio en Amazon.es actualizado el {fetchedLabel} (hora de España), sujeto a cambios.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <Link
                  href="/agujas-costura/"
                  className="font-semibold text-[#f4e2bc] hover:underline"
                >
                  Ver todas las guías de agujas →
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openChat(
                      `Voy a coser ${FABRIC_OPTIONS.find((f) => f.id === fabricId)?.label || ""} con ${result.needleName}. ¿Algún ajuste extra para mi máquina?`
                    )
                  }
                  className="font-mono text-[11px] text-slate-300 underline decoration-dotted hover:text-white"
                >
                  Preguntar caso concreto en el chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
