"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d121c]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#b84a39] to-[#c89648] text-sm shadow-sm">
            🪡
          </span>
          <span>
            QueAgujaUso<span className="text-[#c89648]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex" aria-label="Navegación principal">
          <Link href="/selector/" className="rounded-lg bg-[#c89648]/15 px-3 py-1.5 text-[#f4e2bc] hover:bg-[#c89648]/25">
            Selector de Agujas
          </Link>
          <Link href="/agujas-costura/" className="hover:text-[#f4e2bc]">Agujas</Link>
          <Link href="/maquinas-de-coser/" className="hover:text-[#f4e2bc]">Máquinas</Link>
          <Link href="/remalladoras-y-bordadoras/" className="hover:text-[#f4e2bc]">Overlock y Bordado</Link>
          <Link href="/prensatelas-y-accesorios-maquina/" className="hover:text-[#f4e2bc]">Prensatelas</Link>
          <Link href="/hilos-de-costura/" className="hover:text-[#f4e2bc]">Hilos</Link>
          <Link href="/tijeras-y-corte-textil/" className="hover:text-[#f4e2bc]">Tijeras</Link>
          <Link href="/guias/" className="hover:text-[#f4e2bc]">Todas las Guías</Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-slate-200 lg:hidden"
          aria-expanded={open}
          aria-label={`Abrir menú de ${SITE_DOMAIN}`}
        >
          {open ? "Cerrar ✕" : "Menú ☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#151d2c] px-4 py-4 lg:hidden">
          <div className="wrap grid gap-2 text-sm">
            <Link
              href="/selector/"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#c89648] px-3 py-2 font-display font-bold text-[#0d121c]"
            >
              🪡 Selector Interactivo de Agujas
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-1.5 text-slate-200 hover:bg-white/10"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <div className="mt-2 flex gap-4 border-t border-white/10 pt-3 text-xs text-slate-400">
              <Link href="/guias/" onClick={() => setOpen(false)}>Guías</Link>
              <Link href="/sobre-nosotros/" onClick={() => setOpen(false)}>Sobre Nosotros</Link>
              <Link href="/contacto/" onClick={() => setOpen(false)}>Contacto</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
