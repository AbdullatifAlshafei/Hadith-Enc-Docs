---
title: "Getting started"
description: "Every endpoint lives under https://hadeethenc.com/api/v1 and answers JSON. There is no API key and nothing to sign; a plain GET is enough."
---

## Base URL and format

Every endpoint lives under `https://hadeethenc.com/api/v1` and answers JSON. There is no API key and nothing to sign; a plain `GET` is enough. Responses are UTF-8, and Arabic comes back exactly as the source has it, with its diacritics.

```bash
curl -s "https://hadeethenc.com/api/v1/languages"
```

```json
[{"code":"ar","native":"العربية"},{"code":"en","native":"English"},{"code":"ur","native":"اردو"}, ...]
```

Non-ASCII characters are escaped in the raw body (`"ال..."`). Any JSON parser turns them back into text.

Paths end with a slash (`/hadeeths/one/`), and every parameter goes in the query string.

## Languages

Languages are named by ISO code (`en`, `fr`, `bn`, `prs`...). `GET /languages` lists the 72 languages of the site. A hadith is not necessarily translated into all of them: each hadith carries `translations`, the codes it exists in.

Every endpoint takes `language`:

- On categories it gives the titles in that language and counts only the hadiths translated into it.
- On hadiths it selects the translation. Translated answers carry the Arabic original beside it in `*_ar` fields.
- On search it is the language searched.

Arabic is the source language, so `language=ar` is always complete. Where `language` is optional (categories, one hadith, several hadiths), leaving it out means Arabic.

## Ids

| Thing | Id | Example |
|---|---|---|
| Hadith | `id` | `2962` |
| Category | `id`, its parent in `parent_id` | `1` is "The Noble Qur'an and Qur'anic Sciences" |
| Language | `code` | `en` |

Ids are the same in every language: hadith `2962` in Arabic and in English is the same hadith. The API returns ids and counts as **strings** (`"id": "2962"`, `"hadeeths_count": "81"`); convert them if you compare numbers.

## Pagination

Only the hadith listing has pages: `GET /hadeeths/list/?category_id=1&language=en&page=2&per_page=20`. It answers `{ "data": [...], "meta": {...} }`, and `meta` says where you are:

```json
{ "current_page": "2", "last_page": 5, "total_items": 81, "per_page": "20" }
```

`page` starts at 1 and `per_page` defaults to 20. Past the last page, `data` is empty. The languages, the categories and a search come whole; a search is capped at 100 results.

## Errors

The API answers with a status code and, for most errors, an empty body (`""`). Check the status before parsing.

| Status | When |
|---|---|
| `404` | The hadith does not exist, is not translated into `language`, or a required parameter (`id`, `language`, `category_id`) is missing. |
| `400` | The search `phrase` is shorter than 3 or longer than 120 characters. |
| `204` | A search without `language`. |
| `500` | `category_id` does not exist. The body is `{"status":false,"error":{...}}`. |

A few answers are not errors but look different:

- `/categories/list/` with an unknown `language` answers `200` with an empty body.
- `/hadeeths/multiple/` leaves out the ids it cannot find, and answers `[]` without `ids`.
- A search with no match answers an object, `{"suggestions": {...}}`, not an empty array.

## Calling from a browser

CORS is open, so the API can be called straight from client-side code:

```js
const phrase = encodeURIComponent("النية");
const res = await fetch(`https://hadeethenc.com/api/v1/hadeeths/search/?phrase=${phrase}&language=ar`);
const results = await res.json();
```

Encode Arabic phrases with `encodeURIComponent` before putting them in a URL.

## Caching

Answers carry no `Cache-Control` header. The content changes slowly, so cache it on your side: the languages and the categories for a day, a hadith for hours. There is no published rate limit; space out bulk requests, and send a `User-Agent` that says who you are.

## What the API does not do

- No writing: nothing here creates, edits or deletes content.
- No accounts, favourites or user state.
- No audio and no images: hadiths are text only.
