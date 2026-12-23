import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de propiedad, autoría y transparencia editorial de QueAgujaUso.com, sitio titularidad de CARLOS EDEN LINGAN BORJA (Charlie Lingan). Guía técnica de agujas, remalladoras, hilos y costura.",
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
    description:
      "Conoce al fundador y director editorial de QueAgujaUso.com, referencia técnica en español de agujas para máquina de coser, remalladoras, bordadoras, prensatelas e hilos.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL}#profilepage`,
  url: CANONICAL,
  name: "Titularidad Oficial de QueAgujaUso.com — Carlos Eden Lingan Borja",
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial de QueAgujaUso.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "Sistemas de agujas 130/705 H, ELx705 y DBx1 para máquina de coser y remalladora",
      "Selección de calibres 60/8 a 110/18 y geometría de puntas textiles",
      "Máquinas de coser domésticas, bordadoras, prensatelas e hilos Tex/Wt",
      "Tijeras de sastre y equipamiento para talleres de confección",
    ],
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileSchema),
        }}
      />

      {/* Atelier Centered Editorial Stage — Layout Variant 1 */}
      <section className="atelier-stage py-14 sm:py-20">
        <div className="pattern-grid" aria-hidden />
        <div className="wrap relative max-w-4xl text-center">
          <nav
            aria-label="Ruta de navegación"
            className="font-mono text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#f4e2bc]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#f4e2bc]">Carlos Eden Lingan Borja</span>
          </nav>

          <span className="mt-6 inline-flex items-center rounded-full border border-[#c89648]/40 bg-[#c89648]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#f4e2bc]">
            Declaración Oficial de Propiedad · E-E-A-T
          </span>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>
          <p className="mt-2 font-serif text-2xl italic text-[#f4e2bc] sm:text-3xl">
            Charlie Lingan — Fundador y Director Editorial de {SITE_DOMAIN}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            El sitio web <strong className="text-white">queagujauso.com</strong>{" "}
            es propiedad de{" "}
            <strong className="text-white">
              CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
            </strong>
            , quien asume formalmente la titularidad legal, el criterio técnico
            y la responsabilidad editorial sobre cada tabla de agujas,
            comparativa de maquinaria y guía de confección publicada aquí.
          </p>

          <div className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-3 font-mono text-xs text-slate-200">
            <span>Titular: {LEGAL_OWNER.name}</span>
            <span className="hidden text-[#c89648] sm:inline">·</span>
            <span>Sede: {LEGAL_OWNER.address}</span>
            <span className="hidden text-[#c89648] sm:inline">·</span>
            <a
              href="mailto:info@charlielingan.com"
              className="text-[#f4e2bc] underline decoration-[#c89648]/60 underline-offset-4 hover:text-white"
            >
              info@charlielingan.com
            </a>
          </div>
        </div>
      </section>

      {/* Single-Column Narrative Flow — Layout Variant 1 */}
      <div className="wrap mt-12 max-w-4xl space-y-8">
        {/* Section 1: Owner Identity & Compliance */}
        <section className="stitch-card border-t-4 border-t-[#b84a39] p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#b84a39]">
            01 · Transparencia Editorial y Legal
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
            Identidad del titular y dirección editorial de QueAgujaUso.com
          </h2>
          <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-slate-700">
            <p>
              Todo el contenido técnico, las matrices de compatibilidad textil y
              el selector interactivo disponibles en {SITE_DOMAIN} están bajo la
              titularidad directa de{" "}
              <strong>CARLOS EDEN LINGAN BORJA (Charlie Lingan)</strong>. Como
              propietario legal y director editorial del proyecto, garantiza que
              las recomendaciones de marcas como Schmetz, Organ Needles, Singer,
              Brother, Juki, Gütermann o Kai respondan a criterios verificables
              y no a acuerdos ocultos con fabricantes.
            </p>
            <p>
              Esta página cumple de manera pública y transparente con los
              requisitos de identificación de editores de{" "}
              <strong>Google AdSense</strong>, las reglas de divulgación del{" "}
              <strong>
                Acuerdo Operativo de Amazon Afiliados (Amazon Associates
                Operating Agreement)
              </strong>{" "}
              y los principios de experiencia, conocimiento experto, autoridad y
              confiabilidad (<strong>Google E-E-A-T</strong>).
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="rounded-full border border-[#e2dfd7] bg-[#f9f7f3] px-3.5 py-1 font-mono text-xs font-semibold text-slate-800">
              Cumplimiento Google E-E-A-T
            </span>
            <span className="rounded-full border border-[#e2dfd7] bg-[#f9f7f3] px-3.5 py-1 font-mono text-xs font-semibold text-slate-800">
              Acuerdo Operativo Amazon Afiliados
            </span>
            <span className="rounded-full border border-[#e2dfd7] bg-[#f9f7f3] px-3.5 py-1 font-mono text-xs font-semibold text-slate-800">
              Políticas Google AdSense
            </span>
          </div>
        </section>

        {/* Section 2: Real Niche Purpose */}
        <section className="stitch-card p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#1f7a55]">
            02 · Propósito Técnico en Costura y Confección
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
            Por qué creamos QueAgujaUso.com para dominar calibres de agujas,
            remalladoras e hilos
          </h2>
          <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-slate-700">
            <p>
              Cuando una máquina salta puntadas sobre licra, rompe el hilo al
              subir un bajo de mezclilla o deja perforaciones visibles en gasa o
              punto de algodón, el fallo rara vez está en la habilidad de quien
              cose: casi siempre nace de combinar una punta de aguja errónea, un
              calibre inadecuado o un hilo fuera de rango Tex/Wt.
            </p>
            <p>
              QueAgujaUso.com se construyó para resolver esas dudas técnicas en
              segundos y en español claro. Reunimos equivalencias reales entre
              sistemas <code className="font-mono">130/705 H</code>,{" "}
              <code className="font-mono">ELx705</code> para remalladoras
              overlock y <code className="font-mono">DBx1</code>, junto con un
              selector interactivo de aguja ideal y análisis honestos de
              máquinas de coser, bordadoras, prensatelas de doble arrastre y
              tijeras de sastre que ahorran tela desperdiciada, tiempo de taller
              y compras equivocadas.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/selector/"
              className="inline-flex items-center gap-2 rounded-full bg-[#b84a39] px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-[#8f3426]"
            >
              Usar el Selector Interactivo de Agujas
            </Link>
            <Link
              href="/guias/"
              className="inline-flex items-center gap-2 rounded-full border border-[#e2dfd7] bg-[#f9f7f3] px-5 py-2.5 font-display text-sm font-bold text-slate-900 transition hover:border-[#c89648]"
            >
              Explorar Biblioteca Técnica
            </Link>
          </div>
        </section>

        {/* Section 3: Business Trajectory — ZERO external links */}
        <section className="rounded-[22px] border border-[#1e293b] bg-[#0d121c] p-7 text-white shadow-xl sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e2bc]">
            03 · Respaldo y Trayectoria Empresarial
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Trayectoria empresarial de Charlie Lingan que sostiene las guías
            textiles de QueAgujaUso.com
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Charlie Lingan desarrolla su labor como emprendedor digital y
            constructor de marcas consolidadas con foco en utilidad real y
            calidad verificable. La disciplina técnica detrás de QueAgujaUso.com
            se apoya en una trayectoria empresarial demostrada a través de
            proyectos como:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                Plataforma Digital
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                You Minox
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Iniciativa centrada en proyectos digitales especializados,
                arquitectura editorial y herramientas prácticas de consulta
                técnica.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                Desarrollo de Marca
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                Venzzio
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Marca consolidada con foco comercial directo, selección exigente
                de materiales y experiencia enfocada en la satisfacción del
                comprador.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                Operación y Suministro
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                Proflimsa
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Referencia empresarial en operación continua, cumplimiento
                técnico y estándares consistentes de atención y abastecimiento.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 & 5: Direct Contact + Single External Dofollow Link */}
        <div className="grid gap-7 md:grid-cols-2">
          <section className="stitch-card p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#b84a39]">
              04 · Canal Directo del Titular
            </p>
            <h2 className="mt-2 font-display text-xl font-extrabold text-[#0f172a] sm:text-2xl">
              Contacto oficial para dudas de agujas, correcciones técnicas y
              consultas de QueAgujaUso.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Si quieres proponer una nueva tabla de equivalencias para tu
              taller, reportar una actualización de fabricante o iniciar una
              consulta comercial o editorial, escribe directamente a:
            </p>
            <div className="mt-5 rounded-xl border border-[#e2dfd7] bg-[#f9f7f3] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Correo electrónico oficial
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-display text-lg font-extrabold text-[#b84a39] hover:underline"
              >
                info@charlielingan.com
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#e2dfd7] pt-4 text-xs font-semibold text-slate-700">
              <Link href="/aviso-legal/" className="hover:text-[#b84a39]">
                Aviso Legal
              </Link>
              <Link
                href="/aviso-de-afiliados/"
                className="hover:text-[#b84a39]"
              >
                Aviso de Afiliados
              </Link>
              <Link
                href="/politica-de-privacidad/"
                className="hover:text-[#b84a39]"
              >
                Privacidad
              </Link>
            </div>
          </section>

          <section className="stitch-card flex flex-col justify-between border-[#c89648]/40 bg-gradient-to-br from-white to-[#f9f7f3] p-7">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c89648]">
                05 · Web Personal del Autor
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-[#0f172a] sm:text-2xl">
                Sitio oficial del fundador y director editorial de
                QueAgujaUso.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Para conocer en profundidad la trayectoria profesional, los
                medios digitales activos y las distintas iniciativas lideradas
                por el creador de este portal de costura técnica, puedes visitar
                directamente{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#b84a39] underline decoration-[#c89648]/70 underline-offset-4 hover:text-[#0f172a]"
                >
                  charlielingan.com
                </a>
                , el espacio oficial de Charlie Lingan.
              </p>
            </div>
            <p className="mt-6 rounded-xl border border-[#e2dfd7] bg-white px-4 py-3 font-mono text-[11px] text-slate-600">
              Titular verificado: CARLOS EDEN LINGAN BORJA · {SITE_DOMAIN}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
