import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, loadEnv } from "vite";
import { nonIndexablePaths, notFound, parseSiteOrigin, privatePage, publicPages, redirects } from "../src/content/siteRoutes.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const origin = parseSiteOrigin(loadEnv("production", root).VITE_SITE_URL);
const allPages = [...publicPages, ...nonIndexablePaths.map(privatePage), notFound];

await build({ root });
const template = await readFile(path.join(dist, "index.html"), "utf8");
const headMarker = /<!--SITE_HEAD_START-->[\s\S]*?<!--SITE_HEAD_END-->/;
const rootMarker = '<div id="root"></div>';
if (!headMarker.test(template) || !template.includes(rootMarker)) throw new Error("Missing prerender markers in index.html.");

const temporary = await mkdtemp(path.join(root, ".prerender-"));
try {
  // Keep the SSR-only output next to node_modules so package externals can resolve.
  await build({
    root, configFile: false,
    esbuild: { jsx: "automatic" },
    build: { ssr: path.join(root, "src/seo/prerender.jsx"), outDir: temporary, emptyOutDir: true, minify: false },
  });
  const { renderPage } = await import(pathToFileURL(path.join(temporary, "prerender.js")).href);
  for (const page of allPages) {
    const { head, body } = renderPage(page, origin);
    const file = path.join(dist, page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, template.replace(headMarker, () => head).replace(rootMarker, () => `<div id="root">${body}</div>`));
  }

  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + publicPages.filter(({ index }) => index).map(({ path, article }) => `  <url><loc>${origin + path}</loc>${article ? `<lastmod>${article.published}</lastmod>` : ""}</url>`).join("\n") + "\n</urlset>\n";
  const baseRobotRules = await readFile(path.join(dist, "robots.txt"), "utf8");
  const netlifyRules = [
    ...Object.entries(redirects).map(([from, to]) => `${from} ${to} 301!`),
    ...allPages.filter(({ path }) => path !== "/" && path !== "/404").map(({ path }) => `${path} ${path}.html 200`),
    "/* /404.html 404",
  ];
  await Promise.all([
    writeFile(path.join(dist, "sitemap.xml"), sitemap),
    writeFile(path.join(dist, "robots.txt"), `${baseRobotRules.trimEnd()}\n\nSitemap: ${origin}/sitemap.xml\n`),
    writeFile(path.join(dist, "_redirects"), netlifyRules.join("\n") + "\n"),
  ]);
  console.log(`Prerendered ${publicPages.length} public pages and generated site metadata, redirects, and sitemap.`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
