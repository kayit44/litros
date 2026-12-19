import { useEffect } from "react";

function setMeta(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute("content", content);
}

export default function usePageMeta(title, description, path) {
  useEffect(() => {
    const pageTitle = `${title} | Litros Cake House`;
    const pageUrl = new URL(path, window.location.origin).href;

    document.title = pageTitle;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
  }, [title, description, path]);
}
