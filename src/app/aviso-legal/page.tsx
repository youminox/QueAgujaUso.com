import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal — ${SITE_DOMAIN}`,
  description: `Información legal e identificación del titular de ${SITE_DOMAIN}: ${LEGAL_OWNER.name}, ${LEGAL_OWNER.address}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl space-y-6 py-12 sm:py-16 text-sm leading-relaxed text-slate-700">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Aviso Legal
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso Legal de {SITE_DOMAIN}
      </h1>
      <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 space-y-2">
        <p><strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})</p>
        <p><strong>Titular:</strong> {LEGAL_OWNER.name}</p>
        <p><strong>Domicilio:</strong> {LEGAL_OWNER.address}</p>
        <p>
          <strong>Correo electrónico de contacto:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
      <p>
        El titular garantiza la transparencia en el origen de sus contenidos divulgativos y en la
        identificación de enlaces comerciales de afiliación hacia Amazon.es y Amazon.com. Cualquier
        comunicación formal relacionada con derechos de autor, correcciones técnicas o privacidad
        puede dirigirse directamente al correo indicado arriba.
      </p>
    </div>
  );
}
