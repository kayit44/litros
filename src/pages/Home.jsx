import About from "../components/About";
import CategoryShowcase from "../components/CategoryShowcase";
import FeaturedProducts from "../components/FeaturedProducts";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import usePageMeta from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta(
    "İstanbul Genelinde El Yapımı Butik Pastalar",
    "İstanbul genelinde kutlamalar için sipariş üzerine hazırlanan butik pasta tasarımları.",
    "/",
  );

  return (
    <main id="main-content">
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      <About />
      <HowItWorks />
    </main>
  );
}
