# OpenROM website

The official OpenROM website — [openrom.dpdns.org](https://openrom.dpdns.org/) — built with
Astro and TypeScript.

It is the front door of the OpenROM ecosystem and links to the two sites that carry the detail:

| Site | URL |
| --- | --- |
| Marketplace | <https://store.openrom.dpdns.org/> |
| Documentation | <https://docs.openrom.dpdns.org/> |
| Downloads | <https://openrom.dpdns.org/download> |

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check (TypeScript + .astro diagnostics)
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

Node 22 is what CI uses.

## Structure

```
src/
  assets/logo.svg        Hexagon brand mark (shared with the Docs site)
  components/            Navbar, Hero, Features, Install, Footer, Icon
  layouts/Layout.astro   <head> metadata, fonts, skip link
  lib/site.ts            Links, feature copy, install commands (single source of truth)
  pages/index.astro      Landing page
  pages/download.astro   Full download matrix with live release metadata
  pages/404.astro        ROMeo-themed not-found page
  styles/global.css      Design tokens and shared primitives
public/
  favicon.svg            Hexagon favicon
  images/romeo*.png|gif  ROMeo mascot artwork
```

Design tokens mirror the Marketplace and Docs: near-black surfaces (`#0a0a0f`), red
(`#e94560`), purple (`#9b59ff`) and cyan (`#00d4ff`), with Space Grotesk headings and Inter
body text.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it with `actions/deploy-pages`.
GitHub Pages must be set to **Source: GitHub Actions** once in repository settings; until
then the workflow probes the Pages API and skips the deploy instead of failing.

## License

Site code is MIT (see `LICENSE`). ROMeo artwork and other brand assets are © the OpenROM
contributors and are not covered by the MIT grant.
