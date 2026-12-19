import About from "../components/About";
import PageIntro from "../components/PageIntro";
import usePageMeta from "../hooks/usePageMeta";

export default function Story() {
  usePageMeta(
    "Litros Cake House Hakkında",
    "Litros Cake House'ta her butik pasta; kutlamanın temasına, renklerine ve kişi sayısına göre hazırlanır.",
    "/hikayemiz",
  );

  return (
    <main id="main-content">
      <About />
      <PageIntro
        eyebrow="Litros Cake House"
        title="Her kutlamanın kendine ait bir hikâyesi var."
        description={[
          "Doğum günleri, yıl dönümleri, mezuniyetler ve sevdiklerinizle paylaştığınız küçük zaferler...",
          "Her biri kendine özgü bir anlatıya sahip. Biz de bu anlatıyı pastanıza taşımak için buradayız.",
          
          "Sizinle konuşarak başlıyoruz. Kutlamanızın neyi anlattığını, kimlerin bir araya geleceğini ve nasıl bir hava yaratmak istediğinizi dinliyoruz.",
          "Bu hikâyeden yola çıkarak pastanın tasarımını, renk paletini ve lezzet profilini birlikte şekillendiriyoruz.",
          "Ortaya çıkan her pasta, yalnızca güzel görünen değil, o gününüze ait bir parça taşıyan bir eser oluyor.",
          "Sizin hikâyeniz, bizim ellerimizde.",
          "Kutlamanızı birlikte planlayalım.",
        ]}
      />
    </main>
  );
}
