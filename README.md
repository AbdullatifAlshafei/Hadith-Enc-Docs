# HadeethEnc API docs

Developer documentation for the public HadeethEnc API (`https://hadeethenc.com/api/v1`) and its MCP server (`https://hadeethenc.com/mcp/`), built with [Starlight](https://starlight.astro.build/) (Astro) in English and Arabic.

It follows the layout of the Islamenc docs (`Islamenc/api-docs`, docs.islamenc.com). The source it replaces is the Postman collection at https://documenter.getpostman.com/view/5211979/TVev3j7q; every example here was fetched from the live API.

```
hadeethenc-api-docs/
  astro.config.mjs          site config: locales, sidebar (labels translated inline), llms.txt plugin
  src/content/docs/         the pages (English, the default locale, at the root)
  src/content/docs/ar/      the same pages in Arabic, same file names
  src/components/ScalarReference.astro   the OpenAPI page's embedded client (Scalar)
  src/styles/custom.css     hadeethenc.com's green and the endpoint badge
  src/assets/logo-*.png     hadeethenc.com's logo; logo-dark.png is the same with the text lightened for the dark theme
  public/favicon.ico        hadeethenc.com's favicon
  public/openapi.json       the API as OpenAPI 3.1, written by hand (committed)
  scripts/check-openapi.mjs compares openapi.json with the live API
  src/plugins/rehype-base-links.mjs  adds the base path (/Hadith-Enc-Docs) to links in the pages
  src/routeData.ts          base path on the hero buttons, home titles, social cards, JSON-LD
  src/seo.ts                the facts routeData.ts uses (names, API, publisher)
  scripts/og-cards.mjs      renders public/og.png and og-ar.png
  .github/workflows/deploy.yml  builds and publishes to GitHub Pages on push to main
  dist/                     the build output (not committed)
```

## Write

```bash
npm install
npm run dev            # http://localhost:4321, reloads on save
```

Every page exists twice, `src/content/docs/<page>.md` and `src/content/docs/ar/<page>.md`; the language switcher maps one to the other by file name. Sidebar labels live in `astro.config.mjs` (`translations.ar`), not in the pages. Pages are Markdown with a `title` and `description` in the frontmatter; the two index pages and the OpenAPI pages are MDX because they use components.

Endpoint headings use the `endpoint` block:

```html
<div class="endpoint"><span class="method">GET</span>/hadeeths/one/</div>
```

Keep examples real: fetch them from the API and trim, rather than invent fields.

## The OpenAPI document

HadeethEnc does not serve an OpenAPI document, so unlike the Islamenc docs (which fetch theirs at build time) `public/openapi.json` is written by hand and committed. Check it against the API:

```bash
npm run check-openapi
```

It calls each endpoint once and reports fields the API added or dropped; it exits 1 when they differ.

## What the build produces

```bash
npm run build          # -> dist/
```

- The pages, with a search index (Pagefind) and a sitemap.
- `/openapi.json`.
- `/llms.txt`, `/llms-full.txt`, `/llms-small.txt`: the English docs as Markdown, for assistants and agents (starlight-llms-txt).

## Search engines and AI assistants (SEO / GEO)

What each page carries, beyond what Starlight gives (canonical URL, `hreflang` between English and Arabic, sitemap, Open Graph title and description):

- **Social cards**: `public/og.png` and `public/og-ar.png` (1200x630), set as `og:image` / `twitter:image` per language. Regenerate them with `node scripts/og-cards.mjs . scripts/og-cards.json` when their wording changes (it needs a font with Arabic, such as Segoe UI on Windows).
- **JSON-LD** (`src/routeData.ts`, facts in `src/seo.ts`): the publisher (Organization) and the site (WebSite) on every page; the API (WebAPI) on the home pages; a TechArticle with its breadcrumb trail on the others; and on the FAQ, a FAQPage built from its `###` questions, so a new question there is picked up by itself.
- **Titles**: the home pages get a descriptive `<title>` from `src/seo.ts`. Keep page descriptions under about 160 characters.
- **Freshness**: `lastUpdated` shows each page's last change from git; the deploy workflow checks out the full history for it.
- **For assistants**: `/llms.txt` (with the FAQ and developer tools pages), a `rel="alternate"` link to it on every page, and `rel="service-desc"` to `/openapi.json`.
- **robots.txt** allows every crawler, AI crawlers included. It only takes effect at a domain's root, so on GitHub Pages it waits for a custom domain; the sitemap is linked from every page meanwhile.

After a change, check the JSON-LD with Google's [Rich Results Test](https://search.google.com/test/rich-results) on a live page.

## Publish

The site is published on GitHub Pages at https://abdullatifalshafei.github.io/Hadith-Enc-Docs/. `.github/workflows/deploy.yml` builds and deploys it on every push to `main`; the repository's Pages source must be set to **GitHub Actions** (Settings > Pages).

Because it is a project site, everything lives under `/Hadith-Enc-Docs/`. Write links in the pages as `/reference/hadeeths/` anyway: `src/plugins/rehype-base-links.mjs` adds the base to links in the pages and on cards, and `src/routeData.ts` to the hero buttons.

To serve it from a custom domain at its root, build with `SITE=https://docs.example.com BASE=/ npm run build` (or change the defaults in `astro.config.mjs`) and add the domain in Settings > Pages.

## When the API changes

1. Run `npm run check-openapi` to see what moved.
2. Update `public/openapi.json`, the page under `src/content/docs/reference/` and its Arabic twin.
3. Add a dated entry to `changelog.md` in both languages.
4. Rebuild and publish.
