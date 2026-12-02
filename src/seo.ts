// What search engines and AI assistants should know about this site, used by
// routeData.ts for the social card, the page titles and the JSON-LD. The
// QuranEnc docs have the same file with their own values.

export const SEO = {
  // <title> of the two home pages, instead of "site title | site title".
  homeTitle: {
    en: 'HadeethEnc API: free Hadith API with translations',
    ar: 'واجهة برمجية مجانية للأحاديث النبوية وترجماتها | HadeethEnc',
  },
  siteName: { en: 'HadeethEnc API', ar: 'واجهة موسوعة الأحاديث النبوية البرمجية' },
  ogImage: {
    en: { file: 'og.png', alt: 'HadeethEnc API: authentic hadiths with explanations and translations in 70+ languages, over a free JSON API, SDK and MCP server' },
    ar: { file: 'og-ar.png', alt: 'واجهة موسوعة الأحاديث النبوية البرمجية: أحاديث نبوية مع شروحها وترجماتها بأكثر من 70 لغة' },
  },
  // The API these pages document (schema.org WebAPI).
  api: {
    name: 'HadeethEnc API',
    url: 'https://hadeethenc.com/api/v1',
    description: {
      en: 'Free, public JSON API over HadeethEnc.com: authentic Prophetic hadiths with their grade, source, simplified explanation, benefits and word meanings, in Arabic and translated into 70+ languages, organised in a category tree. No key needed.',
      ar: 'واجهة JSON عامة ومجانية لموسوعة الأحاديث النبوية HadeethEnc.com: أحاديث نبوية صحيحة مع درجتها وتخريجها وشرحها الميسر وفوائدها ومعاني كلماتها، بالعربية ومترجمة إلى أكثر من 70 لغة، في شجرة تصنيفات. لا تحتاج إلى مفتاح.',
    },
    keywords: ['hadith API', 'hadith JSON', 'hadith translations', 'HadeethEnc', 'Islamic API', 'MCP'],
    source: { name: 'HadeethEnc.com', url: 'https://hadeethenc.com' },
  },
  // Section names for the breadcrumb trail, by the first path segment.
  sections: {
    reference: { en: 'Reference', ar: 'المرجع' },
    tools: { en: 'Developer tools', ar: 'أدوات المطورين' },
  } as Record<string, { en: string; ar: string }>,
  publisher: {
    name: { en: 'The Association for Multi-lingual Islamic Content', ar: 'جمعية خدمة المحتوى الإسلامي باللغات' },
    url: 'https://islamiccontent.sa',
    sameAs: ['https://dev.islamiccontent.org', 'https://hadeethenc.com', 'https://quranenc.com'],
  },
  repository: 'https://github.com/AbdullatifAlshafei/Hadith-Enc-Docs',
};
