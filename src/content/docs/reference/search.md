---
title: "Search"
description: "Find hadiths by a word or phrase in one language. Each result carries the text with the matches marked."
---

<div class="endpoint"><span class="method">GET</span>/hadeeths/search/</div>

Find hadiths by a word or phrase in one language. Each result carries the text with the matches marked.

| Parameter | Status | Description |
|---|---|---|
| `phrase` | required | A word or phrase, 3 to 120 characters. URL-encode it. |
| `language` | required | ISO code: the language whose text is searched. |

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/search/?phrase=intention&language=en"
```

An array of results; one of them:

```json
[
  {
    "id": "65085",
    "title": "I came to the Prophet (may Allah’s peace and blessings be upon him) with the intention of embracing Islam. He commanded me to take a bath with water and the leaves of a lote tree",
    "hadith_text": "Qays ibn ‘Āsim (may Allah be pleased with him) reported:I came to the Prophet (may Allah’s peace and blessings be upon him) with the intention of embracing Islam. He commanded me to take a bath with water and the leaves of a lote tree.",
    "hadith_text_highlights": "Qays ibn ‘Āsim (may Allah be pleased with him) reported:I came to the Prophet (may Allah’s peace and blessings be upon him) with the <mark>intention</mark> of embracing Islam. He commanded me to take a bath with water and the leaves of a lote tree."
  }
]
```

| Field | Meaning |
|---|---|
| `id` | The hadith id: pass it to [`/hadeeths/one/`](/reference/hadeeths/#one-hadith) for the explanation, the grade and the rest. |
| `title` | The title in `language`. |
| `hadith_text` | The text of the hadith (the same as `hadeeth` on the full hadith). |
| `hadith_text_highlights` | `hadith_text` with each match wrapped in `<mark>...</mark>`. |

`hadith_text_highlights` is HTML. Escape everything in it except the `<mark>` tags before you insert it into a page.

In Arabic, search the way a reader types, without diacritics; the text is matched with its diacritics ignored:

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/search/?phrase=%D8%A7%D9%84%D9%86%D9%8A%D8%A9&language=ar"
```

Here `phrase` is `النية` encoded, and the first result is hadith `4560`, "إنما الأعمال بالنيات", with `<mark>بِالنِّيَّةِ</mark>` in its highlights.

## Limits

- **At most 100 results**, and no pages: `page` is ignored. Narrow the phrase if you hit 100.
- **No match** answers `200` with an object rather than an empty array:

  ```json
  { "suggestions": { "id": null, "title": "", "hadith_text": "", "hadith_text_highlights": "" } }
  ```

  Treat any answer that is not an array as "no results".
- **`phrase` under 3 or over 120 characters** answers `400` with an empty body.
- **No `language`** answers `204 No Content`.

The search returns only the hadith's text, not its explanation, grade or source. To show several results in full, pass their ids to [`/hadeeths/multiple/`](/reference/hadeeths/#several-hadiths) in one request.
