# Technical SEO audit

## Rendered output

`npm run build` builds the existing React client and prerenders routes with a server-only React entry. The production files provide titles, descriptions, canonical URLs, social metadata, primary content, status distinctions and ordinary links before JavaScript loads. Interactive controls attach after the React app starts. Route metadata also updates as visitors navigate in the SPA.

The default HTTPS origin is `https://shiksha-source-co.netlify.app`, identified independently in the backend client configuration and CORS allowlist. Its HTTPS endpoint returned 200. To change it, use `VITE_SITE_URL` with the verified production origin and regenerate the HTML, sitemap and robots file.

## Indexing, redirects and data

- The sitemap contains 41 indexable canonical URLs and excludes the admin, sign-in, signup, profile, 404 and legal-information pages. Newly authored guides include their documented publication date. Other URLs omit lastmod when a reliable date is unavailable.
- Existing `/aboutus`, `/by-domain`, `/by-degree`, `/by-technology`, `/cheatsheet` and `/ats-resume` remain valid. Established account URLs remain reachable and ask crawlers not to index them. The classic legal and custom-project paths have single-step 301 redirects.
- The Vite preview gives unknown routes a true 404 and produces the generated 301s. The build emits Netlify redirect and rewrite rules for those behaviours. HTTP enforcement on the live host is a release check.
- Canonicals identify the same path for project enquiry links that carry a query string. Catalogue filters are local state, so combinations do not create crawlable URLs.
- Visible, evidence-backed JSON-LD uses Organization, WebSite, WebPage, BreadcrumbList, Service and Article. Content does not assert ratings, Product offers, prices, course completion or FAQ rich results.
- The site uses the existing auth guards and backend contact endpoint. Robots rules are for crawl discovery. Account and backend access controls must continue to enforce authorisation.
- The local browser suite inspected static HTML for every sitemap URL, checked distinct titles and descriptions, validated JSON parsing and breadcrumb targets, and traversed internal links from the homepage.

For release procedures and limitations, see the [production checklist](PRODUCTION-CHECKLIST.md). [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
