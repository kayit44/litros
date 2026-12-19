import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import { EXAMPLE_WHATSAPP_NUMBER } from "../lib/contact";

const WA_MESSAGE = "Merhaba, kutlamam için butik pasta tasarımı hakkında konuşmak istiyorum.";
const WA_URL = `https://wa.me/${EXAMPLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
const HERO_IMAGE = "/images/img2.png";

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__inner page-wrap">
        <Motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow hero__location">Litros Cake House · İstanbul</p>
          <p className="hero__note">Doğum günü · Nişan · Düğün · Özel tasarım</p>
          <h1 className="hero__title" id="hero-title">
            Özel anlar, <em>özenle tasarlanmış pastalar</em>
          </h1>
          <p className="hero__lead">
            Tasarımını, rengini ve lezzetini birlikte seçelim. Her pasta,
            özel gününüz için sipariş üzerine hazırlanır.
          </p>
          <div className="hero__actions">
            <a className="button button--whatsapp" href={WA_URL} target="_blank" rel="noopener noreferrer">
              Tasarımınızı konuşalım
            </a>
            <Link className="text-link" to="/pastalar">
              Koleksiyonu keşfedin
            </Link>
          </div>
        </Motion.div>

        <Motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={HERO_IMAGE}
            alt="Bir pastacının pasta süsleme çalışması"
            fetchPriority="high"
          />
        </Motion.div>
      </div>
    </section>
  );
}
