// Build step: turns every public route into a ready-made HTML file.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// For each public route it renders the React app to HTML and writes
// dist/<route>/index.html with the page's own title, description,
// canonical URL, social-share tags and clinic structured data.
// It also writes sitemap.xml and spa.html (an empty shell used for
// non-prerendered routes such as /login and /dashboard).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Must be set before the server bundle loads: antd picks its CSS class prefix
// from NODE_ENV ("css-dev-only-…" vs "css-…"). If the prerendered HTML uses the
// dev prefix, the browser's production styles never match and inputs/selects
// show up unstyled.
process.env.NODE_ENV = "production";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const ssr = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const { render, getPageMeta, getPublicRoutes, clinicJsonLd, SITE_URL, SITE_NAME, OG_IMAGE } = ssr;

// 0. Old URLs (/treatment/skin, /service/acne-peels) must keep working.
//    Fail the build if vercel.json is missing a redirect for any of them.
const vercelRedirects = new Map(
  (JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8")).redirects || []).map(
    (r) => [r.source, r.destination]
  )
);
const expectedRedirects = [
  ...ssr.legacyTreatmentRedirects(),
  ...ssr.legacyServiceRedirects(Object.keys(ssr.SERVICE_DATA)),
];
const missingRedirects = expectedRedirects.filter(
  ([from, to]) => vercelRedirects.get(from) !== to
);
if (missingRedirects.length) {
  throw new Error(
    "prerender: vercel.json is missing redirects for:\n" +
      missingRedirects.map(([from, to]) => `  ${from} -> ${to}`).join("\n")
  );
}

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const TITLE_RE = /<title>[\s\S]*?<\/title>/;
const DESCRIPTION_RE = /<meta name="description"[^>]*>/;
const HEAD_MARKER = "<!--app-head-->";
const ROOT_EMPTY = '<div id="root"></div>';

for (const marker of [HEAD_MARKER, ROOT_EMPTY]) {
  if (!template.includes(marker)) {
    throw new Error(`prerender: dist/index.html is missing "${marker}"`);
  }
}
if (!TITLE_RE.test(template) || !DESCRIPTION_RE.test(template)) {
  throw new Error("prerender: dist/index.html is missing <title> or meta description");
}

const buildHead = (route, meta) => {
  const url = `${SITE_URL}${route === "/" ? "/" : route}`;
  const jsonLd = JSON.stringify(clinicJsonLd()).replace(/</g, "\\u003c");
  return [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
};

const applyMeta = (html, meta, extraHead) =>
  html
    .replace(TITLE_RE, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      DESCRIPTION_RE,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    )
    .replace(HEAD_MARKER, extraHead);

// 1. Empty shell for routes we don't prerender (login, dashboard, unknown URLs).
//    Must be written before index.html is overwritten with the homepage.
const shell = template.replace(
  HEAD_MARKER,
  '<meta name="robots" content="noindex" />'
);
fs.writeFileSync(path.join(distDir, "spa.html"), shell);

// 2. Prerender every public route.
const routes = getPublicRoutes();
for (const route of routes) {
  const meta = getPageMeta(route);
  if (!meta) throw new Error(`prerender: no SEO meta for ${route}`);

  const appHtml = render(route);
  if (!appHtml || appHtml.length < 500) {
    throw new Error(`prerender: ${route} rendered almost nothing (${appHtml.length} chars)`);
  }

  const html = applyMeta(template, meta, buildHead(route, meta)).replace(
    ROOT_EMPTY,
    `<div id="root">${appHtml}</div>`
  );

  const outDir = route === "/" ? distDir : path.join(distDir, route.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
}

// 3. sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const priority = (route) =>
  route === "/" ? "1.0" : route.startsWith("/treatment/") ? "0.9" : "0.8";
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority(route)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);

// 4. The server bundle is only needed during the build.
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${routes.length} pages, sitemap.xml and spa.html`);
