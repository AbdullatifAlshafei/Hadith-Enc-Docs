---
title: "Languages"
description: "The 72 languages of HadeethEnc.com, with their ISO codes and their names in their own script. Use code wherever an endpoint takes language."
---

<div class="endpoint"><span class="method">GET</span>/languages</div>

The 72 languages of HadeethEnc.com, with their ISO codes and their names in their own script. Use `code` wherever an endpoint takes `language`. No parameters.

```bash
curl "https://hadeethenc.com/api/v1/languages"
```

```json
[
  { "code": "ar", "native": "العربية" },
  { "code": "en", "native": "English" },
  { "code": "ur", "native": "اردو" },
  { "code": "es", "native": "Español" },
  { "code": "id", "native": "Indonesia" },
  { "code": "prs", "native": "دری" }
]
```

| Field | Meaning |
|---|---|
| `code` | ISO 639 code, two letters or three (`prs` Dari, `mos` Mooré, `kmr` Kurmanji). |
| `native` | The language's name in itself, ready for a language picker. |

The list is not in alphabetical order; sort it yourself if you show it.

Not every hadith is translated into every language. To know what exists:

| Question | Ask |
|---|---|
| Which languages is this hadith in? | `translations` on the hadith, from any hadith endpoint. |
| How many hadiths exist in a language? | `hadeeths_count` on the root categories in that language (`/categories/roots/?language=xx`). |

The API gives no writing direction. Arabic, Urdu (`ur`), Persian (`fa`), Dari (`prs`), Pashto (`ps`) and Uyghur (`ug`) are written right to left; set `dir="rtl"` on what you render in them.
