import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Costura y Agujas",
  description:
    "Explora todas las guías técnicas de agujas, máquinas de coser, remalladoras overlock, bordadoras, hilos, prensatelas y tijeras publicadas en QueAgujaUso.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.title.localeCompare(b.title);
  });

  return (
    <ClusterHubView
      title="Biblioteca de Guías y Comparativas de Costura"
      description="Todas las reseñas de productos reales de Amazon y manuales técnicos activos de QueAgujaUso.com, organizados con paginación rastreable."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
