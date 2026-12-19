import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { categories, getCakesByCategory } from "../data/cakes";
import CakeCard from "./CakeCard";

const PAGE_SIZE = 12;
const REQUEST_TIMEOUT_MS = 8000;
const categoryCards = categories.filter((category) => category.id !== "hepsi");

async function runCatalogQuery(query) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await query.abortSignal(controller.signal);
  } finally {
    clearTimeout(timeout);
  }
}

export default function Gallery({ categoryId }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedCategory = categoryId || searchParams.get("category");
  const activeCategory = categories.some((category) => category.id !== "hepsi" && category.id === requestedCategory)
    ? requestedCategory
    : "hepsi";
  const [cakes, setCakes] = useState(() => getCakesByCategory(activeCategory));
  const page = useRef(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [sampleMode, setSampleMode] = useState(true);

  const fetchCakes = useCallback((category, pageNum) => {
    let query = supabase
      .from("cakes")
      .select("*", { count: "exact" })
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false })
      .range(pageNum * PAGE_SIZE, pageNum * PAGE_SIZE + PAGE_SIZE - 1);

    if (category !== "hepsi") query = query.eq("category", category);

    return query;
  }, []);

  useEffect(() => {
    let cancelled = false;
    page.current = 0;

    const loadCakes = async () => {
      try {
        const { data, count, error: fetchError } = await runCatalogQuery(fetchCakes(activeCategory, 0));
        if (cancelled) return;

        if (fetchError) {
          console.error("Pasta koleksiyonu yüklenemedi:", fetchError);
          setError(true);
          setSampleMode(true);
          setCakes(getCakesByCategory(activeCategory));
          setHasMore(false);
        } else {
          const results = data?.length ? data : getCakesByCategory(activeCategory);
          setSampleMode(!data?.length);
          setCakes(results);
          setHasMore(data?.length ? PAGE_SIZE < (count ?? 0) : false);
        }
      } catch (fetchError) {
        if (cancelled) return;
        console.error("Pasta koleksiyonu yüklenemedi:", fetchError);
        setError(true);
        setSampleMode(true);
        setCakes(getCakesByCategory(activeCategory));
        setHasMore(false);
      }
    };

    loadCakes();
    return () => { cancelled = true; };
  }, [activeCategory, fetchCakes]);

  useEffect(() => {
    const position = sessionStorage.getItem("galleryScrollPending");
    if (position) {
      sessionStorage.removeItem("galleryScrollPending");
      window.scrollTo({ top: Number.parseInt(position, 10), behavior: "instant" });
    }
  }, []);

  const loadMore = async () => {
    const nextPage = page.current + 1;
    page.current = nextPage;
    setLoadingMore(true);
    try {
      const { data, count, error: fetchError } = await runCatalogQuery(fetchCakes(activeCategory, nextPage));
      if (fetchError) {
        console.error("Diğer pastalar yüklenemedi:", fetchError);
        setError(true);
        setHasMore(false);
      } else {
        setCakes((previous) => [...previous, ...(data || [])]);
        setHasMore((nextPage + 1) * PAGE_SIZE < (count ?? 0));
      }
    } catch (fetchError) {
      console.error("Diğer pastalar yüklenemedi:", fetchError);
      setError(true);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const activeCategoryLabel = categories.find((category) => category.id === activeCategory)?.label;

  return (
    <section className="gallery section-pad" id="galeri" aria-labelledby="gallery-title">
      <div className="page-wrap">
        <div className="section-heading">
          <p className="eyebrow">Litros Cake House</p>
          <h1 id="gallery-title">
            {activeCategory === "hepsi" ? "Pasta koleksiyonu" : `${activeCategoryLabel} pastaları`}
          </h1>
          <p>Her tasarım siparişinize ve kutlamanıza göre kişiselleştirilebilir.</p>
        </div>

        <div className="gallery__category-heading">
          <h3>Kategoriler</h3>
          <button
            className={`category-reset${activeCategory === "hepsi" ? " is-active" : ""}`}
            type="button"
            aria-pressed={activeCategory === "hepsi"}
            onClick={() => navigate("/pastalar")}
          >
            Tüm pastalar
          </button>
        </div>

        <div className="gallery__categories" role="group" aria-label="Pasta kategorisini seç">
          {categoryCards.map(({ id, label, image }) => (
            <Link
              className={`category-tile${activeCategory === id ? " is-active" : ""}`}
              key={id}
              to={`/pastalar/${id}#pastalar-sonuclari`}
              aria-current={activeCategory === id ? "page" : undefined}
              aria-label={`${label} pastalarını göster`}
            >
              <span className="category-tile__image">
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                />
                <span className="category-tile__label">{label}</span>
              </span>
            </Link>
          ))}
        </div>

        {cakes.length === 0 ? (
          <p className="gallery__message">Bu kategoride henüz pasta bulunmuyor.</p>
        ) : (
          <>
            <div className="gallery__results-heading" id="pastalar-sonuclari">
              <h3>{activeCategory === "hepsi" ? "Tüm tasarımlar" : "Tasarımlar"}</h3>
              {sampleMode && (
                <p role={error ? "status" : undefined}>
                  {error
                    ? "Canlı koleksiyon yüklenemedi; örnek tasarımlar gösteriliyor."
                    : "Örnek tasarımlar"}
                </p>
              )}
            </div>
            {error && !sampleMode && (
              <p className="gallery__notice" role="status">
                Daha fazla pasta yüklenemedi. Gösterilen tasarımlar kullanılabilir.
              </p>
            )}
            <div className="gallery__grid">
              {cakes.map((cake, index) => (
                <CakeCard
                  key={cake.id}
                  cake={cake}
                  index={index}
                  isExample={sampleMode}
                  preserveGalleryScroll
                />
              ))}
            </div>
            {hasMore && (
              <div className="gallery__more">
                <button className="button button--secondary" type="button" onClick={loadMore} disabled={loadingMore}>
                  {loadingMore ? "Yükleniyor…" : "Daha fazla pasta göster"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
