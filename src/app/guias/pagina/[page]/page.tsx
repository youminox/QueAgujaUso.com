import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const num = Number(page);
  if (!Number.isInteger(num) || num < 2) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }
  return {
    title: `Guías y Comparativas de Costura — Página ${num}`,
    description: `Página ${num} de nuestra biblioteca de guías técnicas de agujas, máquinas de coser, remalladoras y accesorios en QueAgujaUso.com.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const num = Number(page);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.title.localeCompare(b.title);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 2 || num > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title={`Biblioteca de Guías de Costura — Página ${num}`}
      description="Guías técnicas y comparativas comerciales verificadas de agujas, máquinas de coser, bordadoras, hilos y herramientas."
      articles={articles}
      currentPage={num}
      basePath="/guias"
    />
  );
}
