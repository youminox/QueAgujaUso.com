import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0d121c] text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="font-display text-xl font-extrabold text-white">
            QueAgujaUso<span className="text-[#c89648]">.com</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Guía técnica en español para aficionados a la costura, modistas, emprendedores textiles y
            talleres de confección. Compatibilidad exacta de agujas, hilos, telas y maquinaria en
            España y Latinoamérica.
          </p>
          <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 font-mono text-[11px] leading-relaxed text-slate-400">
            Participamos en el Programa de Afiliados de Amazon (Amazon.es y Amazon.com). Si compras
            mediante nuestros enlaces podemos recibir una comisión sin coste adicional para ti.
          </p>
        </div>

        <div className="md:col-span-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f4e2bc]">
            Categorías de Costura
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {CLUSTERS.map((c) => (
              <li key={c.id}>
                <Link href={`/${c.id}/`} className="hover:text-white">
                  {c.icon} {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f4e2bc]">
            Confianza y Legal
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/selector/" className="hover:text-white">Selector Interactivo de Agujas</Link></li>
            <li><Link href="/guias/" className="hover:text-white">Biblioteca Completa de Guías</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-white">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/aviso-de-afiliados/" className="hover:text-white">Aviso de Afiliados Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-white">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-white">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-white">Aviso Legal</Link></li>
            <li><Link href="/contacto/" className="hover:text-white">Contacto</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#c89648]/70 underline-offset-4 hover:text-[#f4e2bc]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            Contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#f4e2bc] hover:underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
