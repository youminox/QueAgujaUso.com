import type { Metadata } from "next";
import Link from "next/link";
import SartorialHero from "@/components/SartorialHero";
import NeedleSelectorTool from "@/components/NeedleSelectorTool";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Selector de Agujas de Coser, Máquinas y Guías Técnicas`,
  description:
    "Descubre qué aguja usar según tu tela, hilo y máquina de coser. Comparativas reales de Schmetz, Singer, Brother, Alfa, Janome, Juki y Bernette en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "Lycra y Spandex → Stretch 75/11 (Banda Amarilla)",
  "Vaquero / Denim Grueso → Jeans 100/16 (Banda Azul)",
  "Seda, Gasa y Microfibra → Microtex 60/8 – 70/10 (Morada)",
  "Camiseta Punto Jersey → Punta Bola SUK 80/12 (Naranja)",
  "Cuero Natural → Punta Lanceta LL 90/14 (Marrón)",
  "Remalladora Overlock → Sistema ELx705 Doble Ranura",
  "Recta Industrial → Talón Redondo DBx1 (16x257)",
];

const TICKER_ROW_2 = [
  "Schmetz 130/705 H · Organ Needles · Groz-Beckert · Singer",
  "Singer Heavy Duty 4423 / 4432 · Brother CS7000X · Alfa Style 40",
  "Brother 1034D / M343D · Juki MO-654DE · Bernette b44 / b48",
  "Gütermann Coselotodo y Mara · Coats Moon · Madeira · New brothread",
  "Kai N5210 · Fiskars Classic · Gingher · Olfa 45 mm · 3 Claveles",
  "Rowenta Steam Force · Oliso TG1600 · Clover Wonder Clips · Prym Vario",
];

const COMMON_MISTAKES = [
  {
    problem: "Salto de puntadas en lycra o bañador",
    wrong: "Aguja Universal 80/12",
    right: "Schmetz Stretch 75/11 (130/705 H-S)",
    why: "La aguja Stretch incorpora un rebaje especial en el ojo que impide que el lazo se despegue del garfio en telas muy elásticas.",
  },
  {
    problem: "Aguja doblada o rota en bajos de vaquero",
    wrong: "Universal 80/12",
    right: "Jeans / Denim 100/16 o 110/18 (H-J)",
    why: "El vástago reforzado de la aguja Jeans evita desviaciones al cruzar 4–6 capas de mezclilla y previene impactos contra la placa.",
  },
  {
    problem: "Polipiel o cuerina sintética rasgada en la costura",
    wrong: "Aguja de Cuero LL (cortante)",
    right: "Microtex 90/14 + Prensatelas Teflón",
    why: "La punta cortante LL solo sirve para piel natural: en polipiel corta los hilos del soporte textil y debilita toda la costura.",
  },
  {
    problem: "Hilo metálico o torzal que se deshilacha y parte",
    wrong: "Universal 70/10 – 80/12",
    right: "Metallic 90/14 (H-MET) o Topstitch 90/14 (H-N)",
    why: "El ojo estrecho de una aguja común genera fricción y calor excesivo; las agujas de ojo largo protegen el hilo grueso o metalizado.",
  },
  {
    problem: "Pequeños agujeros en camisetas de algodón tras lavar",
    wrong: "Microtex o Universal despuntada",
    right: "Jersey Punta de Bola 80/12 (H-SUK)",
    why: "La punta redondeada SUK desliza entre las mallas del punto en vez de cortar la fibra de algodón.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Las agujas Schmetz, Singer y Organ sirven para cualquier máquina de coser doméstica?",
    a: "Sí, siempre que indiquen el sistema doméstico estándar 130/705 H (también llamado HAx1 o 15x1), caracterizado por su talón plano en una cara. Es compatible con Singer, Brother, Alfa, Janome, Bernina, Bernette, Elna y Juki domésticas.",
  },
  {
    q: "¿Qué significan los dos números del calibre, como 80/12 o 90/14?",
    a: "El primer número (60 a 110) es el sistema métrico europeo y equivale al diámetro del vástago en centésimas de milímetro (80 = 0,80 mm). El segundo número (8 a 18) es la escala americana Singer. Cuanto menor es el número, más fina es la aguja.",
  },
  {
    q: "¿Cada cuántas horas de costura conviene cambiar la aguja?",
    a: "Los fabricantes recomiendan sustituir la aguja cada 6 a 8 horas de costura real (o al comenzar un proyecto importante de tela nueva), ya que una punta microscópicamente despuntada empieza a golpear la fibra, provocar ruido seco y saltar puntadas.",
  },
  {
    q: "¿Por qué los enlaces de compra se abren en Amazon.es o Amazon.com?",
    a: "Detectamos automáticamente tu región para llevarte a la tienda más cómoda: España y Europa a Amazon.es (tag charlielingan-21) y Estados Unidos/Latinoamérica a Amazon.com (tag charlielingan-20). Puedes cambiar de tienda en un clic junto a cada botón.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Guía técnica de costura en español con selector interactivo de agujas según tela, hilo y máquina, más comparativas reales de máquinas de coser y accesorios.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. SARTORIAL HERO */}
      <SartorialHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-[#e2dfd7] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-slate-900"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#b84a39]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8f3426]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="whitespace-nowrap">
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE NEEDLE SELECTOR TOOL */}
      <NeedleSelectorTool />

      {/* 4. MANDATORY VISUAL SHOWCASE GALLERY (EXCLUSIVELY the 20 transactional articles with verified <100 KB .webp images) */}
      {photoComparisons.length > 0 && (
        <section className="wrap py-10 sm:py-14 reveal">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
                Análisis y Rankings Destacados en Amazon
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Comparativas Reales de Agujas, Máquinas y Herramientas
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Selección visual de nuestras guías comerciales principales con modelos reales
                disponibles en Amazon España y Amazon USA/Latinoamérica.
              </p>
            </div>
            <Link
              href="/guias/"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-display text-xs font-bold text-slate-900 hover:border-[#c89648]"
            >
              Ver biblioteca completa →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <article key={art.slug} className="stitch-card flex flex-col overflow-hidden">
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#0d121c]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-900">
                      {art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#b84a39]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {art.metaDescription}
                  </p>
                  <Link
                    href={`/${art.slug}/`}
                    className="mt-3 inline-flex items-center font-display text-xs font-bold text-[#8f3426] hover:underline"
                  >
                    Ver análisis completo →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. COMMON NEEDLE-FABRIC MISTAKES MATRIX */}
      <section className="bg-[#0d121c] py-14 text-white reveal">
        <div className="wrap">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#f4e2bc]">
            Diagnóstico Rápido de Taller
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            Los 5 Errores de Aguja que Arruinan una Costura (y Cómo Corregirlos)
          </h2>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#151d2c]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-white/10 bg-black/25 font-mono text-xs uppercase text-[#f4e2bc]">
                <tr>
                  <th className="px-4 py-3.5">Fallo en la máquina</th>
                  <th className="px-4 py-3.5">Error común</th>
                  <th className="px-4 py-3.5">Aguja correcta</th>
                  <th className="px-4 py-3.5">Motivo técnico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMMON_MISTAKES.map((m) => (
                  <tr key={m.problem} className="hover:bg-white/5">
                    <td className="px-4 py-3.5 font-semibold text-white">{m.problem}</td>
                    <td className="px-4 py-3.5 text-rose-300">{m.wrong}</td>
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-emerald-300">
                      {m.right}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-300">{m.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. 8 CLUSTERS / TOPICAL HUBS EXPLORER */}
      <section className="wrap py-14 reveal">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
          Arquitectura Temática Especializada
        </span>
        <h2 className="mt-1.5 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Explora las 8 Categorías de QueAgujaUso.com
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => {
            const count = clusterCounts.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="stitch-card flex flex-col p-5 hover:border-[#b84a39]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{c.icon}</span>
                  <span className="rounded-full bg-[#f9f7f3] px-2.5 py-1 font-mono text-[10px] font-bold text-slate-700 border border-[#e2dfd7]">
                    {count} activas
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-slate-900">
                  {c.shortName}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                  {c.description}
                </p>
                <span className="mt-4 font-display text-xs font-bold text-[#b84a39]">
                  Entrar en categoría →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. FEATURED INFORMATIONAL GUIDES + AMAZON STAR CARD */}
      <section className="wrap space-y-10 pb-14 reveal">
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["agujas-costura"]} />

        {featuredInfo.length > 0 && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1f7a55]">
                  Manuales Prácticos sin Relleno
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Guías Esenciales de Agujas, Tensión y Mantenimiento
                </h2>
              </div>
              <Link
                href="/guias/"
                className="font-display text-xs font-bold text-[#8f3426] hover:underline"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <article key={art.slug} className="stitch-card p-5">
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-900">
                    Guía Técnica · {art.readTime}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-extrabold text-slate-900">
                    <Link href={`/${art.slug}/`} className="hover:text-[#b84a39]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {art.metaDescription}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 8. HOME FAQS */}
      <section className="border-t border-[#e2dfd7] bg-white py-14 reveal">
        <div className="wrap max-w-4xl">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
            Preguntas Frecuentes
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Dudas Habituales sobre Agujas y Máquinas de Coser
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-2xl border border-[#e2dfd7] bg-[#f9f7f3] p-5"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900 flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="font-mono text-lg text-[#b84a39] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
