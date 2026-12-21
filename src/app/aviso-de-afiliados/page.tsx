import type { Metadata } from "next";
import Link from "next/link";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Declaración oficial de participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon (Amazon.es y Amazon.com).`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl space-y-6 py-12 sm:py-16 text-sm leading-relaxed text-slate-700">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Aviso de Afiliados
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso de Afiliados de Amazon — {SITE_DOMAIN}
      </h1>
      <div className="rounded-2xl border border-[#c89648]/45 bg-amber-50/70 p-6 text-slate-900">
        <p className="font-semibold">
          En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name}) obtiene
          ingresos por las compras adscritas que cumplen los requisitos aplicables.
        </p>
      </div>
      <p>
        <strong>{SITE_DOMAIN}</strong> participa en el Programa de Afiliados de Amazon EU (España /
        Europa, identificador <code className="font-mono">{AMAZON_TAG_ES}</code> en{" "}
        <strong>Amazon.es</strong>) y en el Programa de Afiliados de Amazon Services LLC (Estados
        Unidos y Latinoamérica, identificador <code className="font-mono">{AMAZON_TAG_US}</code> en{" "}
        <strong>Amazon.com</strong>), diseñados para ofrecer a sitios web un modo de obtener
        comisiones por publicidad al enlazar hacia productos reales de Amazon.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">¿Afecta esto al precio que pagas?</h2>
      <p>
        En absoluto. El precio del producto en Amazon es exactamente el mismo accedas desde nuestros
        enlaces o directamente desde Amazon. Todos los enlaces salientes hacia Amazon incorporan los
        atributos <code className="font-mono">rel=&quot;nofollow sponsored&quot;</code> en estricto
        cumplimiento de las directrices de transparencia de Google y Amazon.
      </p>
      <p>
        Titular: <strong>{LEGAL_OWNER.name}</strong> · Domicilio: <strong>{LEGAL_OWNER.address}</strong> ·
        Contacto:{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
    </div>
  );
}
