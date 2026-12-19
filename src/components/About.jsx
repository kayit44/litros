import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="about section-pad" id="hakkimda" aria-labelledby="about-title">
      <div className="about__inner page-wrap">
        <div className="about__copy">
          <p className="eyebrow">Litros Cake House</p>
          <h2 id="about-title">Kutlamanıza özel pasta tasarımı</h2>
          <p>
           Litros Cake House'ta her pasta, sizin kutlamanız için sıfırdan tasarlanır. Tema, renk paleti ve davetli sayısı doğrultusunda şekillenen her kreasyon, özel gününüzün en zarif parçası olur.


          </p>
          <p>
          Tasarım ve lezzet tercihlerinizi birlikte, detaylı bir sohbetle netleştiriyoruz. Hangi tonların mekânınıza yakışacağını, hangi tatların misafirlerinizi etkileyeceğini ve pastanın ölçeğini özenle belirliyoruz. Sonuç: gözü kamaştıran, damakta iz bırakan ve hatırlanmaya değer bir pasta.
          </p>
          <Link className="text-link" to="/#siparis">
            Sipariş adımlarını görün
          </Link>
        </div>

        <Motion.div
          className="about__visual"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <img className="about__photo-main" src="/images/hero.jpg" alt="Butik pastane tezgâhında sergilenen pasta ve tatlılar" loading="lazy" />
        </Motion.div>
      </div>
    </section>
  );
}
