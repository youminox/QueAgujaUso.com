"use client";

import Link from "next/link";
import { openChat, selectFabricInTool } from "@/lib/chat-constants";

const QUICK_FABRICS = [
  { id: "lycra-spandex", label: "Lycra / Deporte", badge: "Stretch 75/11" },
  { id: "denim-pesado", label: "Vaquero / Denim", badge: "Jeans 100/16" },
  { id: "cuero-natural", label: "Cuero Natural", badge: "Cuero LL 90/14" },
  { id: "seda-gasa", label: "Seda y Gasa", badge: "Microtex 60/8" },
  { id: "punto-jersey", label: "Camiseta Jersey", badge: "SUK 80/12" },
  { id: "polipiel-vinilo", label: "Polipiel / Vinilo", badge: "Microtex 90/14" },
];

export default function SartorialHero({ publishedCount }: { publishedCount: number }) {
  return (
    <section
      className="atelier-stage py-14 sm:py-20"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      }}
    >
      <div className="pattern-grid" aria-hidden="true" />
      <div className="wrap relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#c89648]/40 bg-[#c89648]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f4e2bc]">
            <span>🪡 Guía Técnica de Costura en Español</span>
            <span className="text-white/40">·</span>
            <span>España y Latinoamérica</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
            Elige la <span className="text-[#f4e2bc]">aguja exacta</span> y domina tu máquina de coser sin fallos
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Combina tela, hilo, proyecto y modelo de máquina para saber en segundos qué sistema
            (<code className="font-mono text-[#f4e2bc]">130/705 H</code>,{" "}
            <code className="font-mono text-[#f4e2bc]">ELx705</code>,{" "}
            <code className="font-mono text-[#f4e2bc]">DBx1</code>), punta y calibre usar. Además,
            comparativas reales de máquinas, remalladoras, agujas y herramientas en Amazon.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#selector"
              className="inline-flex items-center gap-2 rounded-xl bg-[#c89648] px-6 py-3.5 font-display text-sm font-extrabold text-[#0d121c] shadow-lg shadow-[#c89648]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#dfb36b]"
            >
              Usar Selector de Agujas ↓
            </a>
            <Link
              href="/agujas-costura/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-display text-sm font-bold text-white hover:bg-white/10"
            >
              Explorar Rankings y Guías
            </Link>
            <button
              type="button"
              onClick={() => openChat()}
              className="font-mono text-xs text-[#f4e2bc] underline decoration-dotted hover:text-white"
            >
              ¿Salto de puntadas? Consultar chat →
            </button>
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-xl font-bold text-[#f4e2bc]">{publishedCount}+</p>
              <p className="text-xs text-slate-400">Guías y análisis activos</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-[#f4e2bc]">60/8 – 110/18</p>
              <p className="text-xs text-slate-400">Calibres UE / USA cubiertos</p>
            </div>
            <div>
              <p className="font-mono text-xl font-bold text-[#f4e2bc]">ES + Latam</p>
              <p className="text-xs text-slate-400">Amazon.es y Amazon.com</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="atelier-glass p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#f4e2bc]">
                Acceso Rápido por Tejido
              </span>
              <span className="rounded-full bg-[#1f7a55]/30 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                Diagnóstico 1 clic
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              Pulsa la tela que vas a coser hoy para cargar su configuración exacta en el selector:
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {QUICK_FABRICS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => selectFabricInTool(f.id)}
                  className="rounded-xl border border-white/15 bg-white/5 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#c89648] hover:bg-white/10"
                >
                  <p className="font-display text-xs font-bold text-white">{f.label}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#f4e2bc]">{f.badge}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
