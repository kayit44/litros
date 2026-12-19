import { Link } from "react-router-dom";
import { EXAMPLE_WHATSAPP_NUMBER } from "../lib/contact";

const WA_MESSAGE = "Merhaba, pasta siparişi hakkında bilgi almak istiyorum.";
const WA_URL = `https://wa.me/${EXAMPLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
const INSTAGRAM_URL = "https://www.instagram.com/litroscakehouse";

const footerLinks = [
  { label: "Koleksiyon", to: "/pastalar" },
  { label: "Hikâyemiz", to: "/hikayemiz" },
  { label: "Sipariş", to: "/#siparis" },
  { label: "İletişim", to: "/iletisim" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main page-wrap">
        <div className="site-footer__brand">
          <Link to="/" aria-label="Litros Cake House ana sayfa">
            <img src="/images/logo.png" alt="Litros Cake House" loading="lazy" />
          </Link>
          <p>Özel günler için sipariş üzerine hazırlanan butik pastalar.</p>
        </div>

        <div className="site-footer__column">
          <h2>Sayfalar</h2>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="site-footer__column">
          <h2>İletişim</h2>
          <ul>
            <li><a href={WA_URL} target="_blank" rel="noopener noreferrer">WhatsApp ile sipariş</a></li>
            <li><a href={`tel:+${EXAMPLE_WHATSAPP_NUMBER}`}>+90 000 000 00 00</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
          <p className="site-footer__location">İstanbul geneline hizmet</p>
        </div>
      </div>

      <div className="site-footer__bottom page-wrap">
        <p>© {new Date().getFullYear()} Litros Cake House</p>
        <Link to="/">Ana sayfa</Link>
      </div>
    </footer>
  );
}
