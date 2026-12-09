import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getHead, getPage, parseSiteOrigin } from "../content/siteRoutes";

export function HeadTags({ head }) {
  return (
    <>
      <title data-site-seo="">{head.title}</title>
      <meta data-site-seo="" name="description" content={head.description} />
      {!head.index && <meta data-site-seo="" name="robots" content="noindex, follow" />}
      {head.canonical && <link data-site-seo="" rel="canonical" href={head.canonical} />}
      <meta data-site-seo="" property="og:title" content={head.title} />
      <meta data-site-seo="" property="og:description" content={head.description} />
      <meta data-site-seo="" property="og:type" content={head.type} />
      <meta data-site-seo="" property="og:locale" content="en_IN" />
      {head.canonical && <meta data-site-seo="" property="og:url" content={head.canonical} />}
      <meta data-site-seo="" property="og:image" content={head.image} />
      <meta data-site-seo="" name="twitter:card" content="summary_large_image" />
      {head.structured.length > 0 && <script data-site-seo="" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": head.structured }).replace(/</g, "\\u003c") }} />}
    </>
  );
}

export default function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Keep the server-generated head until client navigation, then replace only tags owned here.
    const head = getHead(getPage(pathname), parseSiteOrigin(import.meta.env.VITE_SITE_URL));
    const initialTitle = document.querySelector("title[data-site-seo]");
    const initialCanonical = document.querySelector("link[data-site-seo][rel=canonical]");
    if (initialTitle?.textContent === head.title && (initialCanonical?.href ?? null) === head.canonical) return;

    document.head.querySelectorAll("[data-site-seo]").forEach((node) => node.remove());
    document.title = head.title;
    document.head.querySelector("title")?.setAttribute("data-site-seo", "");
    const tag = (name, attributes, text) => {
      const element = document.createElement(name);
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
      element.setAttribute("data-site-seo", "");
      if (text) element.textContent = text;
      document.head.append(element);
    };
    tag("meta", { name: "description", content: head.description });
    if (!head.index) tag("meta", { name: "robots", content: "noindex, follow" });
    if (head.canonical) tag("link", { rel: "canonical", href: head.canonical });
    const og = { title: head.title, description: head.description, type: head.type, locale: "en_IN", image: head.image, url: head.canonical };
    for (const [key, content] of Object.entries(og)) if (content) tag("meta", { property: `og:${key}`, content });
    tag("meta", { name: "twitter:card", content: "summary_large_image" });
    if (head.structured.length) tag("script", { type: "application/ld+json" }, JSON.stringify({ "@context": "https://schema.org", "@graph": head.structured }));
  }, [pathname]);
  return null;
}
