/*
 * GitHub Pages serves only static files. Without this step every subpage
 * (e.g. /kontakt) was answered by 404.html with HTTP status 404, which is why
 * Google Search Console reported "Nenalezeno (404)".
 *
 * For each route we write <route>.html (GitHub Pages serves /kontakt from
 * kontakt.html with HTTP 200), a real 404.html for unknown URLs and a sitemap.
 */
const fs = require("fs");
const path = require("path");

const SITE = "https://valtes.cz";
const build = path.join(__dirname, "..", "build");
const index = fs.readFileSync(path.join(build, "index.html"), "utf8");

const routes = [
  { path: "obrabeni", title: "Obrábění", priority: "0.9" },
  { path: "zamprace", title: "Zámečnické práce", priority: "0.8" },
  { path: "svarovani", title: "Svařování", priority: "0.8" },
  { path: "techdokum", title: "Technická dokumentace", priority: "0.7" },
  { path: "technologie", title: "Technologie a strojní vybavení", priority: "0.9" },
  { path: "kontakt", title: "Kontakt", priority: "0.8" },
];

const withMeta = (html, route) =>
  html
    .replace(/<title>[^<]*<\/title>/, `<title>${route.title} | VALTES s.r.o.</title>`)
    .replace("</head>", `<link rel="canonical" href="${SITE}/${route.path}"/></head>`);

routes.forEach((route) => {
  fs.writeFileSync(path.join(build, `${route.path}.html`), withMeta(index, route));
});

// Unknown URLs: the app renders its NotFound page, GitHub keeps HTTP 404.
fs.writeFileSync(
  path.join(build, "404.html"),
  index.replace("</head>", '<meta name="robots" content="noindex"/></head>')
);

const today = new Date().toISOString().slice(0, 10);
const urls = [{ path: "", priority: "1.0" }, ...routes]
  .map(
    (r) =>
      `  <url><loc>${SITE}/${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`
  )
  .join("\n");
fs.writeFileSync(
  path.join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

console.log(`postbuild: ${routes.length} route pages, 404.html and sitemap.xml written`);
