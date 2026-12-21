import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG, type AmazonProductRecommendation } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-[#f9f7f3] px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#0d121c] text-xs uppercase tracking-wider text-[#f4e2bc]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#f9f7f3]/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-slate-700 ${
                    ci === 0 ? "font-semibold text-slate-900" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto =
    article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["agujas-costura"];

  const inlineAmazonCard: AmazonProductRecommendation = article.recommendedProduct
    ? {
        id: `${article.slug}-rec`,
        badge: article.recommendedProduct.badge || "🪡 Recomendado para esta guía",
        title: article.recommendedProduct.title,
        subtitle: article.recommendedProduct.subtitle,
        features: article.recommendedProduct.features || [],
        queryES: article.recommendedProduct.queryES,
        queryUS: article.recommendedProduct.queryUS,
        asinES: article.recommendedProduct.asinES,
        asinUS: article.recommendedProduct.asinUS,
        ctaLabel: article.recommendedProduct.ctaLabel || "Ver precio en Amazon",
      }
    : fallbackAmazon;

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-16">
      <ReadingProgress />

      {/* Dual Variant Header: With Photo (strictly the 20 featured transactional) vs Clean Typographic */}
      <header className="atelier-stage py-10 sm:py-14">
        <div className="pattern-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#f4e2bc]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#c89648]/50 bg-[#c89648]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica de Costura"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Editorial de QueAgujaUso</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>
                  Actualizado: {article.updatedAt || article.publishedAt}
                </time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.needleBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.needleBadge.systemCode && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#f4e2bc]">
                      Sistema: {article.needleBadge.systemCode}
                    </span>
                  )}
                  {article.needleBadge.needleSize && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white">
                      Calibre: {article.needleBadge.needleSize}
                    </span>
                  )}
                  {article.needleBadge.pointType && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
                      Punta: {article.needleBadge.pointType}
                    </span>
                  )}
                  {article.needleBadge.fabricMatch && (
                    <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-slate-200">
                      Tejido: {article.needleBadge.fabricMatch}
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="space-y-8 lg:col-span-8">
          {/* Visible Affiliate Transparency Banner */}
          <div className="rounded-xl border border-[#c89648]/35 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-slate-700">
            <strong>Transparencia de afiliado:</strong> Esta guía incluye enlaces hacia Amazon.es
            (España/Europa) y Amazon.com (EE. UU./Latinoamérica). Si adquieres un producto tras hacer
            clic, podemos recibir una pequeña comisión sin coste extra para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold text-[#8f3426] underline">
              Más información
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box (Featured Snippets & AI Overviews) */}
          <section className="rounded-2xl border-l-4 border-[#b84a39] bg-white p-6 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#b84a39]">
              {article.type === "transactional"
                ? "Veredicto Rápido y Puntos Clave"
                : "Respuesta Directa de Taller"}
            </p>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-slate-900">
              {article.directAnswer}
            </p>
          </section>

          {/* Mobile TOC */}
          {tocItems.length > 0 && (
            <nav
              className="rounded-2xl border border-[#e2dfd7] bg-white p-5 lg:hidden"
              aria-label="Índice de contenidos"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Índice de contenidos
              </p>
              <ol className="mt-3 space-y-1.5 text-sm">
                {tocItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-slate-700 hover:text-[#b84a39] hover:underline"
                    >
                      {i + 1}. {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Above-the-fold Comparison Table for Transactional Pages */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="scroll-mt-24">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Tabla comparativa rápida de modelos analizados
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Detailed Amazon Products Analysis for Transactional Pages */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {article.transactionalSubtype === "single-product"
                  ? "Ficha detallada del producto protagonista y alternativas"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa individual de los modelos enfrentados"
                  : "Análisis detallado de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="stitch-card overflow-hidden p-5 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-[#0d121c] px-3 py-1 font-mono text-[11px] font-bold text-[#f4e2bc]">
                        #{idx + 1} · {prod.badge || prod.bestFor}
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        Ideal para: <strong className="text-slate-800">{prod.bestFor}</strong>
                        {prod.priceRange ? ` · Gama orientativa: ${prod.priceRange}` : ""}
                      </p>
                    </div>
                    <AmazonButton
                      spec={{
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                      }}
                      label="Ver en Amazon"
                      size="sm"
                      showRegionToggle={idx === 0}
                    />
                  </div>

                  {(prod.compatibility || prod.material || prod.weight) && (
                    <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                      {prod.compatibility && (
                        <span className="rounded-lg bg-[#f9f7f3] px-2.5 py-1 text-slate-700 border border-[#e2dfd7]">
                          Compatibilidad: {prod.compatibility}
                        </span>
                      )}
                      {prod.material && (
                        <span className="rounded-lg bg-[#f9f7f3] px-2.5 py-1 text-slate-700 border border-[#e2dfd7]">
                          Construcción: {prod.material}
                        </span>
                      )}
                      {prod.weight && (
                        <span className="rounded-lg bg-[#f9f7f3] px-2.5 py-1 text-slate-700 border border-[#e2dfd7]">
                          Dato clave: {prod.weight}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                    {prod.analysis}
                  </p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <ul className="mt-4 grid gap-2 rounded-xl bg-[#f9f7f3] p-4 text-xs text-slate-700 sm:grid-cols-2">
                      {prod.keySpecs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c89648]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-emerald-800">
                        Puntos fuertes
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                        {(prod.pros || []).map((p) => (
                          <li key={p}>✓ {p}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                      <p className="font-mono text-xs font-bold uppercase text-rose-800">
                        Aspectos mejorables
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                        {(prod.cons || []).map((c) => (
                          <li key={c}>✕ {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Main Body Sections (H2 / H3) */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24 space-y-4">
                {(sec.level || 2) === 3 ? (
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    {sec.heading}
                  </h3>
                ) : (
                  <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-[26px]">
                    {sec.heading}
                  </h2>
                )}

                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi} className="text-[15.5px] leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-2xl border border-[#e2dfd7] bg-white p-5 text-sm text-slate-700">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#b84a39]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && <DataTable table={sec.table} />}

                {sec.callout && (
                  <div className="rounded-2xl border border-[#c89648]/40 bg-amber-50/55 p-5">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#8f3426]">
                      {sec.callout.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                      {sec.callout.text}
                    </p>
                  </div>
                )}

                {/* Contextual Amazon Product Card halfway through informational guides */}
                {article.type === "informational" && idx === 1 && (
                  <div className="pt-2">
                    <AmazonProductCard product={inlineAmazonCard} />
                  </div>
                )}
              </section>
            );
          })}

          {/* Ensure informational pages with < 2 sections still show the contextual Amazon card */}
          {article.type === "informational" && (article.sections?.length || 0) < 2 && (
            <AmazonProductCard product={inlineAmazonCard} />
          )}

          {/* Buyer's Guide Section (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="scroll-mt-24 rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-[15.5px] leading-relaxed text-slate-700">
                {(article.buyersGuide.paragraphs || []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* Interactive Tool CTA Strip */}
          <div className="rounded-2xl bg-[#0d121c] p-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#f4e2bc]">
                  Herramienta gratuita de QueAgujaUso.com
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold">
                  ¿Dudas con el calibre de aguja para tu tela e hilo?
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Comprueba el sistema exacto (130/705 H, ELx705, DBx1) y largo de puntada en 10 segundos.
                </p>
              </div>
              <Link
                href="/selector/"
                className="rounded-xl bg-[#c89648] px-5 py-3 font-display text-sm font-extrabold text-[#0d121c] hover:bg-[#dfb36b]"
              >
                Abrir Selector de Agujas →
              </Link>
            </div>
          </div>

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-3">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Preguntas frecuentes
              </h2>
              {article.faqs.map((faq, i) => (
                <details
                  key={i}
                  open={i === 0}
                  className="group rounded-2xl border border-[#e2dfd7] bg-white p-5"
                >
                  <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900 flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="font-mono text-lg text-[#b84a39] group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
                </details>
              ))}
            </section>
          )}

          {/* E-E-A-T Author & Editorial Methodology Box */}
          <section className="rounded-2xl border border-[#e2dfd7] bg-[#f9f7f3] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b84a39]">
                  Revisión Técnica y Metodología Editorial
                </p>
                <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  Equipo Técnico de QueAgujaUso.com
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Cada ficha de aguja, máquina de coser, remalladora y accesorio se verifica frente a
                  tablas oficiales de fabricantes (Schmetz, Organ, Groz-Beckert, Singer, Brother, Alfa,
                  Janome, Juki y Bernette) y pruebas prácticas en tejidos reales. Proyecto editado por{" "}
                  {LEGAL_OWNER.name}.
                </p>
              </div>
              <Link
                href="/sobre-nosotros/"
                className="font-display text-xs font-bold text-[#8f3426] hover:underline"
              >
                Cómo evaluamos los productos →
              </Link>
            </div>
          </section>
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {tocItems.length > 0 && (
              <nav
                className="hidden rounded-2xl border border-[#e2dfd7] bg-white p-5 lg:block"
                aria-label="Tabla de contenidos"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  En esta guía
                </p>
                <ol className="mt-3 space-y-2 text-xs">
                  {tocItems.map((item, i) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-slate-700 hover:text-[#b84a39] hover:underline"
                      >
                        {i + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <AmazonProductCard product={inlineAmazonCard} compact />

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                  Guías y Análisis Relacionados
                </p>
                <ul className="mt-3 divide-y divide-slate-100">
                  {related.map((rel) => (
                    <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        href={`/${rel.slug}/`}
                        className="block font-display text-sm font-bold leading-snug text-slate-900 hover:text-[#b84a39]"
                      >
                        {rel.title}
                      </Link>
                      <span className="mt-0.5 block font-mono text-[10px] text-slate-400">
                        {rel.type === "transactional" && rel.transactionalSubtype
                          ? SUBTYPE_LABELS[rel.transactionalSubtype]
                          : "Guía Técnica"}{" "}
                        · {rel.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
