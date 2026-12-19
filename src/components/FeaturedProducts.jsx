import { useState } from "react";
import { Link } from "react-router-dom";
import { cakes } from "../data/cakes";
import CakeCard from "./CakeCard";

function getRandomCakes(items, count) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
}

export default function FeaturedProducts() {
  const [featuredCakes] = useState(() => getRandomCakes(cakes, 10));

  return (
    <section className="featured-products section-pad" aria-labelledby="featured-products-title">
      <div className="page-wrap">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">Litros seçkisi</p>
            <h2 id="featured-products-title">Öne çıkan ürünler</h2>
          </div>
          <Link className="text-link" to="/pastalar">Tüm pastaları keşfedin</Link>
        </div>
        <div className="gallery__grid featured-products__grid">
          {featuredCakes.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} isExample={false} showBadge={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
