import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const num = Number(page);
  if (!cluster || !Number.isInteger(num) || num < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `${cluster.name} — Página ${num}`,
    description: `${cluster.metaDescription} (Página ${num})`,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const num = Number(page);
  if (!cluster || !Number.isInteger(num) || num < 2) {
    notFound();
  }
  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (num > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      cluster={cluster}
      title={`${cluster.name} — Página ${num}`}
      description={cluster.description}
      articles={articles}
      currentPage={num}
      basePath={`/${cluster.id}`}
    />
  );
}
