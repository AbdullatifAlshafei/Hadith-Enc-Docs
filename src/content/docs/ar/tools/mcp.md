---
title: "MCP"
description: "ثلاثة خوادم MCP تتيح موسوعة الأحاديث لمساعدات الذكاء الاصطناعي: الخادم الموحد للجمعية للقرآن والأحاديث ومكتبة إسلام هاوس، وخادم موسوعة الأحاديث الخاص، وحزمة محلية على npm."
---

MCP (Model Context Protocol) معيار مفتوح تستخدمه مساعدات الذكاء الاصطناعي، مثل Claude وChatGPT وCursor وVS Code، للوصول إلى مصادر بيانات خارجية. ثلاثة خوادم تتيح لها موسوعة الأحاديث:

| الخادم | ما يشمله | متى تستخدمه |
|---|---|---|
| `https://mcp.islamiccontent.org/mcp` | القرآن الكريم والأحاديث ومكتبة إسلام هاوس معًا، مع بحث واحد في المصادر الثلاثة. 11 أداة. | إذا كان المساعد يجيب من كل الموسوعات. |
| `https://hadeethenc.com/mcp/` | موسوعة الأحاديث فقط. 4 أدوات. | إذا كان المساعد يتعامل مع الأحاديث فقط. انظر [خادم MCP لموسوعة الأحاديث](/ar/reference/mcp/). |
| الحزمة `islamic-content-mcp-server` على npm | كل خدمات [حزمة SDK](/ar/tools/sdk/)، تعمل على جهازك (stdio). | إذا كان تطبيقك يشغّل الخوادم المحلية فقط. |

## الخادم الموحد

`https://mcp.islamiccontent.org/mcp` خادم بعيد: لا تثبيت ولا مفتاح ولا حساب. أضف العنوان موصّلًا مخصّصًا (custom connector) في Claude أو ChatGPT، أو في Claude Code:

```bash
claude mcp add --transport http islamic-content https://mcp.islamiccontent.org/mcp
```

أدواته:

| الأدوات | الوظيفة |
|---|---|
| `search`، `fetch` | ابحث في القرآن والأحاديث والمكتبة معًا، ثم استرجع النتيجة كاملة. |
| `get_hadith`، `browse_hadith_categories` | حديث مع درجته وشرحه، وشجرة التصنيفات. |
| `get_quran_verses`، `list_quran_translations`، `get_quran_audio` | الآيات مع ترجمتها، وقائمة الترجمات، وتلاوة الآية صوتيًا. |
| `browse_library`، `get_library_item`، `list_library_categories` | مكتبة إسلام هاوس. |
| `list_languages` | اللغات المتاحة في كل مصدر. |

كل نتيجة تتضمن رابط مصدرها، ويتضمن الخادم تعليمات توجّه المساعد إلى ذكر الرابط ونقل النص كما هو دون إعادة صياغته. تجد طريقة الإعداد خطوة بخطوة لكل تطبيق في [mcp.islamiccontent.org](https://mcp.islamiccontent.org).

## الحزمة المحلية على npm

إذا كان تطبيقك يشغّل الخوادم على جهازك، فيشغّل الحزمة بنفسه بهذا الإعداد:

```json
{
  "mcpServers": {
    "islamic-content": {
      "command": "npx",
      "args": ["-y", "islamic-content-mcp-server"]
    }
  }
}
```
