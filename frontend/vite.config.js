import { readFile } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { getPage, normalisePath, redirects } from "./src/content/siteRoutes.js";

function siteHttpRoutes() {
  function handleRoutes(request, response, next, dist) {
    if (!request.url || !["GET", "HEAD"].includes(request.method)) return next();
    const url = new URL(request.url, "http://localhost");
    if (url.pathname.includes(".") || url.pathname.startsWith("/@") || url.pathname.startsWith("/__")) return next();
    const path = normalisePath(url.pathname);
    const redirect = Object.hasOwn(redirects, path) ? redirects[path] : null;
    const page = getPage(path);
    const canonicalPath = page.path === "/404" ? null : page.path;
    if (redirect || (canonicalPath && url.pathname !== canonicalPath)) {
      response.writeHead(301, { Location: (redirect ?? canonicalPath) + url.search });
      return response.end();
    }
    if (!dist || (request.headers.accept && !request.headers.accept.includes("text/html") && !request.headers.accept.includes("*/*"))) return next();

    const file = resolve(dist, page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`);
    readFile(file, (error, content) => {
      if (error) return next(error);
      response.writeHead(page.path === "/404" ? 404 : 200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(request.method === "HEAD" ? undefined : content);
    });
  }

  return {
    name: "shiksha-site-http-routes",
    configureServer(server) {
      server.middlewares.use((request, response, next) => handleRoutes(request, response, next));
    },
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((request, response, next) => handleRoutes(request, response, next, dist));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHttpRoutes()],
  resolve: { dedupe: ["react", "react-dom"] },
  server: { port: 5173, strictPort: true },
});
