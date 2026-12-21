import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce al equipo editorial de QueAgujaUso.com y cómo investigamos, comparamos y verificamos agujas, máquinas de coser, remalladoras y accesorios textiles.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Sobre Nosotros
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-5xl">
        Sobre {SITE_DOMAIN} y Nuestra Metodología Editorial
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        <strong>{SITE_DOMAIN}</strong> nace con una misión concreta: eliminar las dudas técnicas que
        frenan tanto a quienes compran su primera máquina de coser como a modistas y emprendedores
        textiles. Más de tres cuartas partes de los problemas de costura (saltos de puntada en lycra,
        hilo roto al coser vaqueros o agujeros en camisetas de algodón) se resuelven eligiendo el
        sistema, punta y calibre exactos de aguja junto al hilo y prensatelas adecuados.
      </p>

      <section className="mt-8 space-y-4 rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-slate-900">
          Cómo Investigamos y Evaluamos los Productos
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>Verificación contra fichas oficiales de fabricante:</strong> Contrastamos cada
            sistema de aguja (<code className="font-mono">130/705 H</code>,{" "}
            <code className="font-mono">ELx705</code>, <code className="font-mono">DBx1</code>,{" "}
            <code className="font-mono">DPx5</code>), chasis interno, tipo de canillero (oscilante vs
            rotativo), voltaje (110V/220V) y accesorios incluidos en las hojas técnicas de Schmetz,
            Organ Needles, Groz-Beckert, Singer, Brother, Alfa, Janome, Juki, Bernette, Gütermann,
            Kai, Fiskars y Prym.
          </li>
          <li>
            <strong>Disponibilidad real en España y Latinoamérica:</strong> Solo recomendamos
            productos reales disponibles en Amazon.es y Amazon.com, advirtiendo siempre sobre
            diferencias de voltaje, enchufes y equivalencias de nombres regionales (*remalladora /
            overlock / fileteadora*, *canilla / bobina*, *vaquero / jean / mezclilla*).
          </li>
          <li>
            <strong>Independencia editorial y transparencia:</strong> Ningún fabricante paga por
            aparecer en nuestros rankings. Nos financiamos mediante el Programa de Afiliados de Amazon
            y publicidad contextual, sin alterar jamás los pros y contras reales de cada modelo.
          </li>
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-[#e2dfd7] bg-[#f9f7f3] p-6 text-sm text-slate-700">
        <h2 className="font-display text-xl font-extrabold text-slate-900">Responsable del Sitio</h2>
        <p className="mt-2">
          Este sitio web es editado y administrado por <strong>{LEGAL_OWNER.name}</strong>, con
          domicilio en <strong>{LEGAL_OWNER.address}</strong>. Para correcciones técnicas, consultas
          editoriales o propuestas de colaboración, escríbenos a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
