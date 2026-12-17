import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Where the site is served from. The deploy workflow sets both from the
// repository it runs in; locally the site is the root of the dev server.
const BASE = process.env.BASE_PATH ?? "/";
const SITE_URL = (process.env.SITE_URL ?? "http://localhost:5173").replace(
  /\/$/,
  "",
);
const PAGES = ["", "hastinapura/", "sabha/", "vana/", "kurukshetra/", "svarga/"];

type Emitter = {
  emitFile(file: { type: "asset"; fileName: string; source: string }): void;
};

// The pages' absolute links (canonical, share cards) use %SITE_URL%.
const siteAddress = {
  name: "site-address",
  transformIndexHtml(html: string) {
    return html.replaceAll("%SITE_URL%", SITE_URL);
  },
};
// Working notes live in HTML comments; the published pages ship without them.
const stripComments = {
  name: "strip-html-comments",
  apply: "build" as const,
  transformIndexHtml(html: string) {
    return html.replace(/<!--(?!\[if)[\s\S]*?-->\s*/g, "");
  },
};
// Files that must know the deployed address or base path: the sitemap, the
// robots file, the 404 page and the web app manifest.
const siteFiles = {
  name: "site-files",
  apply: "build" as const,
  generateBundle(this: Emitter) {
    const day = new Date().toISOString().slice(0, 10);
    const urls = PAGES.map(
      (page) =>
        `  <url><loc>${SITE_URL}/${page}</loc><lastmod>${day}</lastmod></url>`,
    ).join("\n");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
    this.emitFile({
      type: "asset",
      fileName: "robots.txt",
      source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    });
    for (const name of ["404.html", "site.webmanifest"])
      this.emitFile({
        type: "asset",
        fileName: name,
        source: readFileSync(resolve(__dirname, "templates", name), "utf8")
          .replaceAll("%BASE%", BASE)
          .replace(/<!--[\s\S]*?-->\s*/g, ""),
      });
  },
};

export default defineConfig({
  base: BASE,
  plugins: [siteAddress, stripComments, siteFiles],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        kurukshetra: resolve(__dirname, "kurukshetra/index.html"),
        hastinapura: resolve(__dirname, "hastinapura/index.html"),
        sabha: resolve(__dirname, "sabha/index.html"),
        vana: resolve(__dirname, "vana/index.html"),
        svarga: resolve(__dirname, "svarga/index.html"),
      },
    },
  },
});
