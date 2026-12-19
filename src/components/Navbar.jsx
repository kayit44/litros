import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { EXAMPLE_WHATSAPP_NUMBER } from "../lib/contact";

const navLinks = [
  { label: "Koleksiyon", to: "/pastalar" },
  { label: "Hikâyemiz", to: "/hikayemiz" },
  { label: "Sipariş", to: "/#siparis" },
  { label: "İletişim", to: "/iletisim" },
];

const WA_MESSAGE = "Merhaba, pasta siparişi hakkında bilgi almak istiyorum.";
const WA_URL = `https://wa.me/${EXAMPLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav page-wrap" aria-label="Ana menü">
        <Link className="site-brand" to="/" onClick={closeMenu} aria-label="Litros Cake House ana sayfa">
          <img src="/images/logo.png" alt="Litros Cake House" />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`site-nav__content${menuOpen ? " is-open" : ""}`} id="primary-navigation">
          <ul className="site-nav__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => isActive && !link.to.includes("#") ? "is-active" : ""}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a className="button button--whatsapp site-nav__order" href={WA_URL} target="_blank" rel="noopener noreferrer">
            Sipariş ver
          </a>
        </div>
      </nav>
    </header>
  );
}
