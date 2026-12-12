# VALTES s.r.o. – web

Web [valtes.cz](https://valtes.cz) (React, Create React App).

```bash
npm ci
npm start      # vývoj na http://localhost:3000
npm run build  # produkční build do build/ (+ stránky pro jednotlivé routy a sitemap)
```

Nasazení: každý push do `main` spustí GitHub Actions (`.github/workflows/deploy.yml`),
který web sestaví a nahraje do větve `gh-pages` (GitHub Pages, doména valtes.cz).
