import { createClient } from "@supabase/supabase-js";
import { writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { categories } from "../src/data/cakes.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SUPABASE_URL  = "https://wwuuurdoqxgzppiumrie.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3dXV1cmRvcXhnenBwaXVtcmllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxODM1NzEsImV4cCI6MjA4ODc1OTU3MX0.5cNLIxzRrsYRB3FkCyeKQT-5g-0BjDLSgVH52EF0TMA";
const SITE_URL      = "https://litroscake.com.tr";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

const today = new Date().toISOString().split("T")[0];

const staticPages = [
  { url: "/",          priority: "1.0", changefreq: "weekly",  lastmod: today },
  { url: "/pastalar",  priority: "0.9", changefreq: "weekly",  lastmod: today },
  ...categories
    .filter(category => category.id !== "hepsi")
    .map(category => ({
      url: `/pastalar/${category.id}`,
      priority: "0.8",
      changefreq: "weekly",
      lastmod: today,
    })),
  { url: "/hikayemiz", priority: "0.6", changefreq: "monthly", lastmod: today },
  { url: "/iletisim",  priority: "0.6", changefreq: "monthly", lastmod: today },
];

let dynamicPages = [];
try {
  const { data: cakes, error } = await supabase
    .from("cakes")
    .select("id, created_at");

  if (error) throw error;

  dynamicPages = (cakes || []).map(cake => ({
    url:        `/pasta/${cake.id}`,
    priority:   "0.8",
    changefreq: "monthly",
    lastmod:    cake.created_at ? cake.created_at.split("T")[0] : today,
  }));
} catch (err) {
  console.warn("Supabase bağlantısı kurulamadı, sadece statik sayfalar eklendi:", err.message);
}

const allPages = [...staticPages, ...dynamicPages];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(p => `  <url>
    <loc>${SITE_URL}${p.url}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

const outPath = resolve(__dirname, "../public/sitemap.xml");
writeFileSync(outPath, xml, "utf-8");
console.log(`✓ Sitemap oluşturuldu: ${allPages.length} URL → public/sitemap.xml`);
