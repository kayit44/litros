import PageIntro from "../components/PageIntro";
import { EXAMPLE_WHATSAPP_NUMBER } from "../lib/contact";
import usePageMeta from "../hooks/usePageMeta";

const WA_MESSAGE = "Merhaba, pasta tasarımı hakkında konuşmak istiyorum.";
const WA_URL = `https://wa.me/${EXAMPLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
const INSTAGRAM_URL = "https://www.instagram.com/litroscakehouse";

export default function Contact() {
  usePageMeta(
    "İletişim",
    "Litros Cake House, İstanbul genelinde butik pasta tasarımı ve sipariş hizmeti sunar.",
    "/iletisim",
  );

  return (
    <main id="main-content">
      <PageIntro
        eyebrow="Bize ulaşın"
        title="Pasta fikrinizi konuşalım."
        description="Kutlama tarihinizi, kişi sayısını ve aklınızdaki tasarımı paylaşın; size uygun ayrıntıları birlikte netleştirelim."
      />
      <section className="contact-page section-pad" aria-labelledby="contact-title">
        <div className="page-wrap">
          <div className="contact-page__heading">
            <p className="eyebrow">Litros Cake House</p>
            <h2 id="contact-title">İletişim kanalları</h2>
          </div>
          <div className="contact-directory">
            <a className="contact-entry" href={WA_URL} target="_blank" rel="noopener noreferrer">
              <span className="contact-entry__label">WhatsApp</span>
              <span className="contact-entry__value">Pasta tasarımını konuşun</span>
              <span className="contact-entry__detail">Mesaj gönder</span>
            </a>
            <a className="contact-entry" href={`tel:+${EXAMPLE_WHATSAPP_NUMBER}`}>
              <span className="contact-entry__label">Telefon</span>
              <span className="contact-entry__value">+90 000 000 00 00</span>
              <span className="contact-entry__detail">Bizi arayın</span>
            </a>
            <a className="contact-entry" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <span className="contact-entry__label">Instagram</span>
              <span className="contact-entry__value">@litroscakehouse</span>
              <span className="contact-entry__detail">Tasarımlara göz atın</span>
            </a>
            <div className="contact-entry">
              <span className="contact-entry__label">Hizmet bölgesi</span>
              <span className="contact-entry__value">İstanbul geneli</span>
              <span className="contact-entry__detail">Sipariş üzerine üretim</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
