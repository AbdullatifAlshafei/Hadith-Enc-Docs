---
title: "خادم MCP"
description: "استخدم محتوى موسوعة الأحاديث من خلال أدوات MCP: خادم Model Context Protocol عبر Streamable HTTP، فيه أربع أدوات مبنية على مسارات الواجهة."
---

<div class="endpoint"><span class="method">POST</span>https://hadeethenc.com/mcp/</div>

استخدم محتوى موسوعة الأحاديث من خلال أدوات MCP. ‏[Model Context Protocol](https://modelcontextprotocol.io) بروتوكول مفتوح لربط مساعدات الذكاء الاصطناعي بمصادر البيانات، ويعمل هذا الخادم عبر Streamable HTTP. يمكن للمساعد المتصل بالخادم البحث عن الأحاديث وقراءتها كاملة، والرجوع إلى نصوص الأحاديث وبياناتها من المصدر عند الاستشهاد بها مع درجتها وتخريجها.

لا تحتاج إلى مفتاح وصول أو إنشاء جلسة. كل طلب يُرسل بشكل مستقل.

:::tip
يشمل هذا الخادم موسوعة الأحاديث فقط. إذا كان المساعد يجيب أيضًا من القرآن الكريم ومكتبة إسلام هاوس، فاستخدم الخادم الموحد للجمعية `https://mcp.islamiccontent.org/mcp`. انظر [MCP](/ar/tools/mcp/).
:::

## توصيل مساعد بالخادم

أضف عنوان الخادم في أي تطبيق يدعم خوادم MCP البعيدة:

```
https://hadeethenc.com/mcp/
```

في التطبيقات التي تستخدم ملف إعدادات بصيغة JSON (مثل Claude Desktop وCursor وVS Code)، أضف الإعداد بهذا الشكل. يختلف اسم الملف والمفتاح من تطبيق لآخر:

```json
{
  "mcpServers": {
    "hadeethenc": {
      "type": "http",
      "url": "https://hadeethenc.com/mcp/"
    }
  }
}
```

وفي Claude Code:

```bash
claude mcp add --transport http hadeethenc https://hadeethenc.com/mcp/
```

## الأدوات

| الأداة | المعاملات | المسار المستخدم |
|---|---|---|
| `get_supported_languages` | لا توجد | [`GET /languages`](/ar/reference/languages/) |
| `search_hadeeths` | `language`، `phrase` (من 3 إلى 120 حرفًا) | [`GET /hadeeths/search/`](/ar/reference/search/) |
| `get_hadeeth_by_id` | `language`، `id` | [`GET /hadeeths/one/`](/ar/reference/hadeeths/#حديث-واحد) |
| `get_hadeeths_by_ids` | `language`، `ids` (مفصولة بفواصل، مثل `2962,4560`) | [`GET /hadeeths/multiple/`](/ar/reference/hadeeths/#عدة-أحاديث) |

جميع المعاملات مطلوبة، ويجب إرسالها كنصوص. تُرجع كل أداة استجابة الواجهة بصيغة JSON في عنصر نصي واحد. إذا لم تجد الواجهة نتيجة (معرّف غير موجود، أو حديث غير متاح باللغة المطلوبة)، فستُرجع الأداة جملة نصية مثل `The requested hadeeth was not found.` بدل JSON، دون أن تُعلَّم النتيجة على أنها خطأ.

يتضمن الخادم تعليمات توضح للمساعد ترتيب استخدام الأدوات: طلب رموز اللغات أولًا عند الحاجة، ثم البحث للحصول على معرّفات الأحاديث، ثم استرجاع الأحاديث كاملة.

## استدعاء الخادم يدويًا

أرسل كل رسالة في طلب `POST` بصيغة JSON-RPC 2.0، مع الترويسات التالية:

| الترويسة | القيمة |
|---|---|
| `Content-Type` | `application/json` |
| `Accept` | `application/json, text/event-stream` |
| `MCP-Protocol-Version` | `2025-06-18` |

بدء الاتصال (initialize):

```bash
curl -X POST "https://hadeethenc.com/mcp/" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"my-app","version":"1.0.0"}}}'
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "protocolVersion": "2025-06-18",
    "capabilities": { "tools": {} },
    "serverInfo": { "name": "hadeethenc-mcp", "version": "1.1.0" },
    "instructions": "Use get_supported_languages to retrieve valid language ISO codes. Use search_hadeeths to find hadith IDs, then get_hadeeth_by_id or get_hadeeths_by_ids for full hadith details."
  }
}
```

لعرض الأدوات، أرسل `{"jsonrpc":"2.0","id":2,"method":"tools/list"}`. تتضمن الاستجابة وصف كل أداة ومخطط JSON Schema لمعاملاتها.

استدعاء أداة:

```bash
curl -X POST "https://hadeethenc.com/mcp/" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_hadeeth_by_id","arguments":{"language":"ar","id":"2962"}}}'
```

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [
      { "type": "text", "text": "{\n    \"id\": \"2962\",\n    \"title\": \"أول ما يقضى بين الناس يوم القيامة في الدماء\",\n ..." }
    ]
  }
}
```

قيمة `text` هي JSON نفسه الذي يُرجعه المسار [`/hadeeths/one/`](/ar/reference/hadeeths/#حديث-واحد).
