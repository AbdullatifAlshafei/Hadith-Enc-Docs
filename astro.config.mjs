// HadeethEnc API docs - Starlight.
//
// Same layout as the Islamenc docs (Islamenc/api-docs): English is the default
// locale at the site root, Arabic under /ar/ with the same file names, so the
// language switcher maps page to page. The sidebar is declared here (labels
// translated inline) so the order is the reading order, not the alphabet.
//
// Published on GitHub Pages as a project site, so it lives under a base path:
// https://abdullatifalshafei.github.io/Hadith-Enc-Docs/. Pages link to each
// other as `/reference/...`; rehype-base-links and routeData.ts add the base
// at build. For a custom domain at its root, set SITE and BASE=/ (or change
// the defaults below); nothing else needs to change.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

const t = (en, ar) => ({ label: en, translations: { ar } });

const site = process.env.SITE || 'https://abdullatifalshafei.github.io';
const base = process.env.BASE || '/Hadith-Enc-Docs';
const docsUrl = site + base.replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  markdown: {
    rehypePlugins: [[rehypeBaseLinks, { base }]],
  },
  integrations: [
    starlight({
      title: { en: 'HadeethEnc API', ar: 'واجهة موسوعة الأحاديث النبوية البرمجية' },
      description:
        'Developer documentation for the HadeethEnc API: authentic hadiths with simplified explanations, their benefits and translations in dozens of languages, over a public JSON API and an MCP server.',
      // hadeethenc.com's logo (assets_v2/images/new_logo.png). Its text is
      // near-black, so the dark copy lightens the text and keeps the green.
      // The logo carries the name in both languages, so it replaces the title.
      logo: {
        light: './src/assets/logo-light.png',
        dark: './src/assets/logo-dark.png',
        alt: 'HadeethEnc.com - موسوعة الأحاديث النبوية',
        replacesTitle: true,
      },
      // hadeethenc.com's own favicon.
      favicon: '/favicon.ico',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      // Base path on the hero buttons, home-page titles, social cards and
      // JSON-LD (see src/routeData.ts and src/seo.ts).
      routeMiddleware: './src/routeData.ts',
      // "Last updated" on every page, from git: a freshness signal for search
      // engines and assistants (the deploy workflow checks out full history).
      lastUpdated: true,
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#66803a' } },
        // For AI assistants and agents: the docs as Markdown, and the API's
        // machine-readable description (RFC 8631 service-desc).
        { tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: docsUrl + '/llms.txt' } },
        { tag: 'link', attrs: { rel: 'service-desc', type: 'application/openapi+json', href: docsUrl + '/openapi.json' } },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap',
          },
        },
      ],
      sidebar: [
        { ...t('Getting started', 'ابدأ من هنا'), slug: 'getting-started' },
        { ...t('Concepts', 'المفاهيم'), slug: 'concepts' },
        {
          ...t('Reference', 'المرجع'),
          items: [
            { ...t('Languages', 'اللغات'), slug: 'reference/languages' },
            { ...t('Categories', 'التصنيفات'), slug: 'reference/categories' },
            { ...t('Hadiths', 'الأحاديث'), slug: 'reference/hadeeths' },
            { ...t('Search', 'البحث'), slug: 'reference/search' },
            { ...t('HadeethEnc MCP server', 'خادم MCP للموسوعة'), slug: 'reference/mcp' },
            { ...t('OpenAPI', 'OpenAPI'), slug: 'reference/openapi' },
          ],
        },
        {
          ...t('Developer tools', 'أدوات المطورين'),
          items: [
            { ...t('Unified platform', 'المنصة الموحدة'), slug: 'tools/platform' },
            { ...t('SDK', 'حزمة SDK'), slug: 'tools/sdk' },
            { ...t('MCP', 'MCP'), slug: 'tools/mcp' },
          ],
        },
        { ...t('FAQ', 'الأسئلة الشائعة'), slug: 'faq' },
        { ...t('Terms of use', 'شروط الاستخدام'), slug: 'terms' },
        { ...t('Changelog', 'سجل التغييرات'), slug: 'changelog' },
      ],
      // /llms.txt, /llms-full.txt and /llms-small.txt: the docs as Markdown
      // for assistants and agents, beside the OpenAPI file and the MCP server.
      plugins: [
        starlightLlmsTxt({
          projectName: 'HadeethEnc API',
          description:
            'Public, read-only JSON API over HadeethEnc.com: authentic hadiths with their text, grade, source, simplified explanation, benefits and word meanings, in Arabic and translated into dozens of languages, organised in a category tree. Base URL https://hadeethenc.com/api/v1, no authentication. An MCP server at https://hadeethenc.com/mcp/ exposes the same data as tools; https://mcp.islamiccontent.org/mcp covers the Quran, hadiths and the IslamHouse library together. SDK: islamic-content-sdk on npm and PyPI. All the Association\'s encyclopedias are listed on its unified developer platform, https://dev.islamiccontent.org. Machine-readable contract: ' + docsUrl + '/openapi.json',
          details:
            'The site is bilingual; the English pages are the reference. Ids and counts are returned as strings. Arabic text is returned as is, with its diacritics.',
          promote: ['index*', 'getting-started*', 'reference/**', 'faq*', 'tools/**', 'terms*'],
          exclude: ['ar/**'],
        }),
      ],
    }),
  ],
});
