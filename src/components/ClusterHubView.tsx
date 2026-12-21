import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import type { ClusterConfig } from "@/lib/site";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

interface ClusterHubViewProps {
  cluster?: ClusterConfig;
  title: string;
  description: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}

export default function ClusterHubView({
  cluster,
  title,
  description,
  articles,
  currentPage,
  basePath,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const slice = articles.slice((safePage - 1) * ITEMS_PER_HUB_PAGE, safePage * ITEMS_PER_HUB_PAGE);
  const featured = cluster
    ? FEATURED_AMAZON_CATALOG[cluster.id]
    : FEATURED_AMAZON_CATALOG["agujas-costura"];

  return (
    <div className="pb-16">
      <section className="atelier-stage py-12 sm:py-16">
        <div className="pattern-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex items-center gap-2 font-mono text-xs text-slate-400"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#f4e2bc]">{cluster ? cluster.shortName : "Guías"}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex rounded-full border border-[#c89648]/45 bg-[#c89648]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f4e2bc]">
              {cluster ? `${cluster.icon} ${cluster.badge}` : "Biblioteca Completa de Costura"}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>
            {cluster?.heroIntro && (
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{cluster.heroIntro}</p>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#f4e2bc]">
                {articles.length} artículos publicados · Página {safePage} de {totalPages}
              </span>
              <Link
                href="/selector/"
                className="rounded-xl bg-[#c89648] px-4 py-2 font-display text-xs font-extrabold text-[#0d121c] hover:bg-[#dfb36b]"
              >
                Abrir Selector de Agujas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap mt-10 space-y-10">
        {featured && <AmazonProductCard product={featured} />}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="stitch-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image ? (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              ) : (
                <div className="h-1.5 w-full bg-gradient-to-r from-[#0d121c] via-[#b84a39] to-[#c89648]" />
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      art.type === "transactional"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-emerald-100 text-emerald-900"
                    }`}
                  >
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-slate-900">
                  <Link href={`/${art.slug}/`} className="hover:text-[#b84a39]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <time dateTime={art.publishedAt} className="font-mono text-[11px] text-slate-400">
                    {art.publishedAt}
                  </time>
                  <Link
                    href={`/${art.slug}/`}
                    className="font-display text-xs font-bold text-slate-900 hover:text-[#b84a39]"
                  >
                    Leer guía →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean HTML Crawlable Pagination */}
        {totalPages > 1 && (
          <nav
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
            aria-label="Paginación"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? `${basePath}/` : `${basePath}/pagina/${safePage - 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-[#c89648]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#0d121c] text-[#f4e2bc]"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#c89648]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={`${basePath}/pagina/${safePage + 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-[#c89648]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
