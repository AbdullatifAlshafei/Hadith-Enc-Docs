---
title: "Categories"
description: "The category tree hadiths are filed under, in each language, with the number of hadiths under every category."
---

The category tree hadiths are filed under, in each language, with the number of hadiths under every category. Both endpoints return the same kind of item:

| Field | Meaning |
|---|---|
| `id` | The category id, a string. Pass it as `category_id` to [list its hadiths](/reference/hadeeths/#the-hadiths-of-a-category). |
| `title` | The category's name in `language`. |
| `hadeeths_count` | Hadiths in this category and every category under it, in `language`. A string. |
| `parent_id` | The parent category's id, or `null` for a root. |

## All categories

<div class="endpoint"><span class="method">GET</span>/categories/list/</div>

| Parameter | Status | Description |
|---|---|---|
| `language` | optional | ISO code. Arabic when absent. |

The whole tree, flat: roots first, then their descendants, each pointing to its parent. Hundreds of items (about 490 in Arabic, 450 in English): fetch once and cache.

```bash
curl "https://hadeethenc.com/api/v1/categories/list/?language=en"
```

```json
[
  { "id": "1", "title": "The Noble Qur'an and Qur'anic Sciences", "hadeeths_count": "81", "parent_id": null },
  { "id": "3", "title": "The Creed", "hadeeths_count": "471", "parent_id": null },
  { "id": "8", "title": "Revelation and Collection of the Qur'an", "hadeeths_count": "15", "parent_id": "1" },
  { "id": "14", "title": "Occasions of Revelation", "hadeeths_count": "5", "parent_id": "8" }
]
```

To build the tree, group by `parent_id`:

```js
const res = await fetch("https://hadeethenc.com/api/v1/categories/list/?language=en");
const categories = await res.json();
const children = Map.groupBy(categories, (c) => c.parent_id);
const roots = children.get(null);
```

The tree depends on the language: a category with no hadith translated into `language` is not in the list. With an unknown `language` the answer is `200` with an empty body.

## Root categories

<div class="endpoint"><span class="method">GET</span>/categories/roots/</div>

| Parameter | Status | Description |
|---|---|---|
| `language` | optional | ISO code. Arabic when absent. |

The seven top-level categories only, for a home page or a first menu.

```bash
curl "https://hadeethenc.com/api/v1/categories/roots/?language=en"
```

```json
[
  { "id": "1", "title": "The Noble Qur'an and Qur'anic Sciences", "hadeeths_count": "81", "parent_id": null },
  { "id": "2", "title": "The Hadith and Hadith Sciences", "hadeeths_count": "10", "parent_id": null },
  { "id": "3", "title": "The Creed", "hadeeths_count": "471", "parent_id": null },
  { "id": "4", "title": "Jurisprudence and Juristic Principles", "hadeeths_count": "1150", "parent_id": null },
  { "id": "5", "title": "Virtues and Manners", "hadeeths_count": "751", "parent_id": null },
  { "id": "6", "title": "Da‘wah and Hisbah", "hadeeths_count": "100", "parent_id": null },
  { "id": "7", "title": "Seerah and History", "hadeeths_count": "213", "parent_id": null }
]
```

A hadith can sit under more than one root, so the counts of the roots add up to more than the number of hadiths.
