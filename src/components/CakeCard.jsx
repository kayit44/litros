import { Link } from "react-router-dom";
import { optimizeImageUrl } from "../lib/imageUtils";

const FALLBACK_IMAGE = "/images/cake-sample-03.jpg";

export default function CakeCard({
  cake,
  index,
  isExample,
  preserveGalleryScroll = false,
  showBadge = true,
}) {
  const image = cake.image
    ? optimizeImageUrl(cake.image, 640, 82)
    : FALLBACK_IMAGE;
  const cardTags = cake.tags
    ?.filter((tag) => !tag.toLocaleLowerCase("tr-TR").includes("kişilik"))
    .slice(0, 3);

  return (
    <article className="cake-card">
      <Link
        className="cake-card__link"
        to={`/pasta/${cake.id}`}
        aria-label={`${cake.title} pasta detaylarını gör`}
        onClick={() => {
          if (preserveGalleryScroll) {
            sessionStorage.setItem("galleryScrollPending", String(window.scrollY));
          }
        }}
      >
        <div className="cake-card__image">
          <img
            src={image}
            alt={cake.title}
            loading={index < 3 ? "eager" : "lazy"}
            onError={(event) => {
              if (event.currentTarget.src.endsWith(FALLBACK_IMAGE)) return;
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          {showBadge && (isExample || cake.featured) && (
            <span className="cake-card__badge">{isExample ? "Örnek tasarım" : "Öne çıkan"}</span>
          )}
        </div>
        <div className="cake-card__body">
          <p className="cake-card__category">{cake.subtitle}</p>
          <h3>{cake.title}</h3>
          <p className="cake-card__description">{cake.description}</p>
          {cardTags?.length > 0 && (
            <p className="cake-card__tags">{cardTags.join(" · ")}</p>
          )}
          <span className="cake-card__more">Detayları gör</span>
        </div>
      </Link>
    </article>
  );
}
