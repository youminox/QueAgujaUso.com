import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_DOMAIN}, titularidad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="wrap max-w-4xl space-y-6 py-12 sm:py-16 text-sm leading-relaxed text-slate-700">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Política de Privacidad
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Política de Privacidad de {SITE_DOMAIN}
      </h1>
      <p>
        En cumplimiento de la normativa vigente de protección de datos, informamos que el sitio web{" "}
        <strong>{SITE_DOMAIN}</strong> pertenece a <strong>{LEGAL_OWNER.name}</strong>, con domicilio
        en <strong>{LEGAL_OWNER.address}</strong> y correo electrónico de contacto{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">1. Datos que recopilamos</h2>
      <p>
        No solicitamos registro obligatorio para consultar nuestras guías ni para utilizar el Selector
        Interactivo de Agujas. Únicamente tratamos los datos técnicos mínimos de navegación,
        preferencias locales de tienda Amazon (almacenadas en tu propio navegador) y los mensajes que
        envíes voluntariamente a través del chat de asistencia técnica o por correo electrónico.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">2. Cookies, Analítica y Publicidad</h2>
      <p>
        {SITE_DOMAIN} utiliza Google AdSense para mostrar anuncios y enlaces del Programa de
        Afiliados de Amazon (Amazon.es y Amazon.com). Estos terceros pueden utilizar cookies propias
        conforme a sus respectivas políticas de privacidad para medir clics de afiliación y ofrecer
        publicidad relevante. Puedes configurar o desactivar las cookies desde los ajustes de tu
        navegador en cualquier momento.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">3. Derechos del Usuario</h2>
      <p>
        Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada a
        través del chat o correo electrónico escribiendo a{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
    </div>
  );
}
