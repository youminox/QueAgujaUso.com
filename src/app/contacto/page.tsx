import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contacto — ${SITE_DOMAIN}`,
  description: `Contacta con el equipo de ${SITE_DOMAIN} (${LEGAL_OWNER.name}) para consultas editoriales, dudas técnicas o notificaciones legales.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
  robots: { index: true, follow: true },
};

export default function ContactoPage() {
  return (
    <div className="wrap max-w-4xl space-y-6 py-12 sm:py-16 text-sm leading-relaxed text-slate-700">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Contacto
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Contacto con {SITE_DOMAIN}
      </h1>
      <p>
        Si deseas sugerir una nueva comparativa de máquinas o agujas, corregir un dato técnico o
        realizar una consulta legal/editorial sobre <strong>{SITE_DOMAIN}</strong>, puedes contactar
        directamente con el responsable del sitio:
      </p>
      <div className="rounded-2xl border border-[#e2dfd7] bg-white p-6 space-y-2.5">
        <p><strong>Titular:</strong> {LEGAL_OWNER.name}</p>
        <p><strong>Domicilio:</strong> {LEGAL_OWNER.address}</p>
        <p>
          <strong>Email directo:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
      <p>
        Para dudas rápidas sobre qué aguja, calibre o tensión utilizar en tu proyecto actual, también
        tienes disponible nuestro{" "}
        <Link href="/selector/" className="font-semibold text-[#b84a39] underline">
          Selector Interactivo de Agujas
        </Link>{" "}
        y el chat técnico flotante en la esquina inferior derecha.
      </p>
    </div>
  );
}
