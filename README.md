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

`dist/` is static: serve it from any web server or static host. `site` in `astro.config.mjs` is set to `https://docs.hadeethenc.com`; change it if the docs are published elsewhere.

## When the API changes

1. Run `npm run check-openapi` to see what moved.
2. Update `public/openapi.json`, the page under `src/content/docs/reference/` and its Arabic twin.
3. Add a dated entry to `changelog.md` in both languages.
4. Rebuild and publish.
