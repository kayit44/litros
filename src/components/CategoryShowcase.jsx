import { Link } from "react-router-dom";
import { categories } from "../data/cakes";

const categoryCards = categories
  .filter((category) => category.id !== "hepsi");

export default function CategoryShowcase() {
  return (
    <section className="home-categories section-pad" aria-labelledby="home-categories-title">
      <div className="page-wrap">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">Litros koleksiyonu</p>
            <h2 id="home-categories-title">Kutlamanıza göre seçin</h2>
          </div>
          <Link className="text-link" to="/pastalar">Tüm pastaları keşfedin</Link>
        </div>

        <div className="home-categories__grid">
          {categoryCards.map(({ id, label, image }) => (
            <Link
              className="category-tile home-category"
              key={id}
              to={`/pastalar/${id}#pastalar-sonuclari`}
              aria-label={`${label} pastalarını keşfedin`}
            >
              <span className="category-tile__image">
                <img
                  src={image}
                  alt={`${label} pasta koleksiyonu`}
                  loading={id === "dogum-gunu" || id === "dugun" ? "eager" : "lazy"}
                />
                <span className="category-tile__label">{label}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
