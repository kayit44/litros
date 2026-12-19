import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";

export default function NotFound() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="Litros Cake House"
        title="Bu sayfa bulunamadı."
        description="Aradığınız içerik burada değil. Pasta koleksiyonuna veya ana sayfaya dönebilirsiniz."
      />
      <section className="not-found section-pad">
        <div className="page-wrap">
          <Link className="button button--primary" to="/">Ana sayfaya dön</Link>
        </div>
      </section>
    </main>
  );
}
