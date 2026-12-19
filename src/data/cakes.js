// ─────────────────────────────────────────────────────────────
//  Litros Cake House — Pasta Verileri
//  Kendi fotoğraflarını eklemek istediğinde:
//  1. Fotoğrafı /public/images/ klasörüne koy
//  2. image alanını "/images/pasta-adi.jpg" olarak değiştir
// ─────────────────────────────────────────────────────────────

export const categories = [
  { id: "hepsi",      label: "Hepsi" },
  { id: "dogum-gunu", label: "Doğum Günü", image: "/images/dogumgunu.webp" },
  { id: "dugun",      label: "Düğün", image: "/images/dugun.webp" },
  { id: "nisan",      label: "Nişan & Söz", image: "/images/nisan.webp" },
  { id: "ozel",       label: "Özel Tasarım", image: "/images/tasarim.webp" },
  { id: "butik",      label: "Butik & Mini", image: "/images/mini.webp" },
];

export const servingOptions = [4, 6, 8, 10, 12, 16];

export const cakes = [
  // ── Doğum Günü ──────────────────────────────────────────────
  {
    id: 2,
    title: "Golden Celebration",
    subtitle: "Doğum Günü Pastası",
    category: "dogum-gunu",
    image: "/images/cake-sample-01.jpg",
    description: "Altın varak detaylı, çikolata ganaj kaplı özel doğum günü pastası.",
    tags: ["Ganaj", "Altın Varak", "4–6 Kişilik"],
    featured: false,
  },
  {
    id: 3,
    title: "Pastel Dream",
    subtitle: "Doğum Günü Pastası",
    category: "dogum-gunu",
    image: "/images/cake-sample-12.jpg",
    description: "Pembe ganaj, beyaz krema ve kirazlarla tamamlanan pastel tonlu doğum günü pastası.",
    tags: ["Pembe Ganaj", "Kiraz", "Renkli Şekerleme"],
    featured: false,
  },
  {
    id: 13,
    title: "Birthday Event",
    subtitle: "Doğum Günü Pastası",
    category: "dogum-gunu",
    image: "/images/dogumgunu.webp",
    description: "Taze meyveler ve pastel detaylarla süslenmiş doğum günü pastası.",
    tags: ["Taze Meyve", "Pastel Dekor", "Doğum Günü"],
    featured: true,
  },
  {
    id: 15,
    title: "Pembe Konfeti",
    subtitle: "Doğum Günü Pastası",
    category: "dogum-gunu",
    image: "/images/cake-sample-07.jpg",
    description: "Pembe krema, renkli şekerlemeler ve dondurma külahı detayıyla kutlamalara neşe katan pasta.",
    tags: ["Pembe Krema", "Renkli Şekerleme", "Külah Dekoru"],
    featured: false,
  },

 

  // ── Düğün ────────────────────────────────────────────────────
  {
    id: 4,
    title: "Ivory Elegance",
    subtitle: "Düğün Pastası",
    category: "dugun",
    image: "/images/cake-sample-02.jpg",
    description: "Üç katlı, fildişi fondant kaplama, el yapımı şeker çiçekleri.",
    tags: ["Fondant", "Şeker Çiçek", "30–50 Kişilik"],
    featured: true,
  },
  {
    id: 5,
    title: "White Garden",
    subtitle: "Düğün Pastası",
    category: "dugun",
    image: "/images/cake-sample-10.jpg",
    description: "Beyaz orkide ve yeşilliklerle süslenmiş, modern minimalist düğün pastası.",
    tags: ["Orkide", "Minimalist", "20–40 Kişilik"],
    featured: false,
  },
  {
    id: 6,
    title: "Rustic Romance",
    subtitle: "Düğün Pastası",
    category: "dugun",
    image: "/images/cake-sample-03.jpg",
    description: "Naked cake esintisi, taze mevsim çiçekleri ve ahududulu krem.",
    tags: ["Naked Cake", "Taze Çiçek", "20–30 Kişilik"],
    featured: true,
  },
  {
    id: 14,
    title: "Berry Ganache",
    subtitle: "Düğün Pastası",
    category: "dugun",
    image: "/images/rustic-romance.avif",
    description: "Beyaz krema, çikolata ganajı ve taze meyvelerle tamamlanan pasta.",
    tags: ["Çikolata Ganaj", "Taze Meyve", "Özel Tasarım"],
    featured: false,
  },

  // ── Nişan & Söz ─────────────────────────────────────────────
  {
    id: 7,
    title: "Blush Proposal",
    subtitle: "Nişan Pastası",
    category: "nisan",
    image: "/images/cake-sample-04.jpg",
    description: "Pudra pembesi, altın detaylı, macaronlu özel nişan pastası.",
    tags: ["Pudra Pembe", "Macaron", "10–15 Kişilik"],
    featured: true,
  },
  {
    id: 8,
    title: "Rose Gold",
    subtitle: "Söz Pastası",
    category: "nisan",
    image: "/images/cake-sample-06.jpg",
    description: "Rose gold ayna glaze kaplama, çilek ve frambuaz garnisi.",
    tags: ["Mirror Glaze", "Çilek", "8–12 Kişilik"],
    featured: false,
  },

  // ── Özel Tasarım ─────────────────────────────────────────────
  {
    id: 9,
    title: "Sculpted Art",
    subtitle: "Özel Tasarım",
    category: "ozel",
    image: "/images/cake-sample-09.jpg",
    description: "Tamamen özelleştirilmiş, heykel tekniğiyle şekillendirilmiş sanat pastası.",
    tags: ["Sculptured", "Tam Özel", "Sipariş Üzerine"],
    featured: true,
  },
  {
    id: 10,
    title: "Fantasy Forest",
    subtitle: "Özel Tasarım",
    category: "ozel",
    image: "/images/cake-sample-05.jpg",
    description: "Orman temalı, moss cake tekniği, mantar ve yaprak detayları.",
    tags: ["Moss Cake", "Doğa Teması", "Sipariş Üzerine"],
    featured: false,
  },

  // ── Butik & Mini ─────────────────────────────────────────────
  {
    id: 11,
    title: "Petit Luxe",
    subtitle: "Mini Butik Pasta",
    category: "butik",
    image: "/images/cake-sample-11.jpg",
    description: "Kişiye özel mini pasta koleksiyonu, 4'lü set. Hediye kutusuyla.",
    tags: ["Mini Set", "Hediye Kutusu", "4'lü"],
    featured: false,
  },
  {
    id: 12,
    title: "Smash Cake",
    subtitle: "1. Yaş Pastası",
    category: "butik",
    image: "/images/smash-cake.jpg",
    description: "Pembe krema ve renkli şekerleme detaylarıyla 1. yaş kutlamalarına özel.",
    tags: ["1. Yaş", "Pembe Krema", "Renkli Şekerleme"],
    featured: false,
  },
  {
    id: 1,
    title: "Velvet Rose",
    subtitle: "Mini Pasta",
    category: "butik",
    image: "/images/cake-sample-08.jpg",
    description: "Kırmızı kadife cupcake, kremalı üst katman ve kırmızı kek kırıntılarıyla.",
    tags: ["Red Velvet", "Cupcake", "Mini Pasta"],
    featured: false,
  },
];

// Öne çıkan pastalar (Hero ve Featured bölümü için)
export const featuredCakes = cakes.filter(cake => cake.featured);

// Kategoriye göre filtrele
export const getCakesByCategory = (categoryId) => {
  if (categoryId === "hepsi") return cakes;
  return cakes.filter(cake => cake.category === categoryId);
};