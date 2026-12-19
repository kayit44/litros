import Gallery from "../components/Gallery";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import { categories } from "../data/cakes";

export default function Collection() {
  const { categoryId: routeCategoryId } = useParams();
  const [searchParams] = useSearchParams();
  const queryCategoryId = searchParams.get("category");
  const categoryId = routeCategoryId || queryCategoryId;
  const category = categories.find((item) => item.id === categoryId && item.id !== "hepsi");

  usePageMeta(
    category ? `${category.label} Pastaları` : "Pasta Koleksiyonu",
    category
      ? `${category.label} kutlamaları için butik pasta tasarımlarını keşfedin.`
      : "Doğum günü, düğün, nişan ve özel tasarım butik pasta örneklerini keşfedin.",
    category ? `/pastalar/${category.id}` : "/pastalar",
  );

  if (routeCategoryId && !category) return <Navigate to="/pastalar" replace />;
  if (!routeCategoryId && category) {
    return <Navigate to={`/pastalar/${category.id}#pastalar-sonuclari`} replace />;
  }

  return (
    <main id="main-content">
      <Gallery categoryId={category?.id} />
    </main>
  );
}
