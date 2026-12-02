# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Portfolio

Produkční výstup vytvoří `npm run build`. Pro lokální kontrolu předrenderovaného HTML spusťte `npm run build:preview` a `npm run preview:local`. Přehled je dostupný na `http://127.0.0.1:4174/portfolio/`. Tlačítka Živá ukázka otevírají ověřená veřejná dema v nové záložce.

Další koncept přidejte do `src/portfolio/projects.mjs`, vložte jeho screenshoty do `public/portfolio/<slug>/` a doplňte `portfolio/<slug>/index.html` s odpovídajícím `data-page`, vlastními metadaty a záznamem v `public/sitemap.xml`. Záznam s `featured: true` se objeví i na úvodní stránce. Pole `live` zapněte po ověření HTTPS stránky na `concepts.metadevhouse.cz`. Pole `audit` je volitelné.

Náhledy jsou skutečné screenshoty veřejných dem v Chromu při velikostech 1440 × 900, 820 × 850 a 390 × 844 CSS pixelů, uložené ve WebP. Měření v detailu FORMA. z 2. 12. 2026 používá výchozí mobilní simulaci Lighthouse 12.8.2 nad lokálním buildem dema.
