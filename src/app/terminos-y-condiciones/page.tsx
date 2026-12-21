import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description: `Condiciones generales de uso de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="wrap max-w-4xl space-y-6 py-12 sm:py-16 text-sm leading-relaxed text-slate-700">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:underline">Inicio</Link> / Términos y Condiciones
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Términos y Condiciones de {SITE_DOMAIN}
      </h1>
      <p>
        El acceso y uso del portal informativo y comparador técnico <strong>{SITE_DOMAIN}</strong>,
        propiedad de <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.address},
        correo electrónico{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b84a39] underline">
          {LEGAL_OWNER.email}
        </a>
        ), implica la aceptación de las presentes condiciones de uso.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">1. Naturaleza Informativa</h2>
      <p>
        Las recomendaciones de agujas, calibres, tensiones, mantenimiento y comparativas de máquinas
        de coser publicadas en {SITE_DOMAIN} tienen carácter orientativo y divulgativo. Antes de
        realizar ajustes internos o conectar maquinaria eléctrica importada (110V vs 220V), verifica
        siempre el manual oficial del fabricante de tu máquina.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">2. Precios y Disponibilidad en Terceros</h2>
      <p>
        {SITE_DOMAIN} no vende productos directamente ni gestiona pedidos o garantías. Los precios,
        stock, envíos e impuestos mostrados al seguir nuestros enlaces corresponden exclusivamente a
        Amazon.es, Amazon.com y sus respectivos vendedores.
      </p>
      <h2 className="font-display text-xl font-bold text-slate-900">3. Propiedad Intelectual</h2>
      <p>
        Los textos, tablas técnicas, código de la herramienta interactiva y gráficos originales de{" "}
        {SITE_DOMAIN} están protegidos por derechos de autor. Las marcas comerciales citadas (Singer,
        Brother, Janome, Bernina, Bernette, Alfa, Juki, Schmetz, Organ, Gütermann, Fiskars, Kai,
        Prym, Clover, entre otras) pertenecen a sus respectivos propietarios.
      </p>
    </div>
  );
}
