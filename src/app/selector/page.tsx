import type { Metadata } from "next";
import Link from "next/link";
import NeedleSelectorTool from "@/components/NeedleSelectorTool";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Selector Interactivo de Agujas de Coser según Tela, Hilo y Máquina",
  description:
    "Calcula en segundos qué sistema de aguja (130/705 H, ELx705, DBx1, DPx5), punta y grosor (60/8 a 110/18) necesitas para tu proyecto de costura.",
  alternates: { canonical: `${SITE_URL}/selector/` },
  robots: { index: true, follow: true },
};

export default function SelectorPage() {
  return (
    <div className="pb-16">
      <section className="atelier-stage py-10 sm:py-14">
        <div className="pattern-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#f4e2bc]">Selector de Agujas</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Selector Interactivo: ¿Qué Aguja Uso?
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Evita puntadas saltadas, hilos rotos y tejidos dañados eligiendo exactamente el sistema,
            la geometría de punta y el calibre métrico/americano adecuados para tu máquina.
          </p>
        </div>
      </section>

      <NeedleSelectorTool />

      <div className="wrap space-y-6">
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["agujas-costura"]} />
      </div>
    </div>
  );
}
