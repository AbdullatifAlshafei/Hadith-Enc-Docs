---
title: "Hadiths"
description: "List the hadiths of a category one page at a time, then fetch one hadith or several in full: text, grade, source, explanation, benefits, word meanings and references."
---

List the hadiths of a category one page at a time, then fetch one hadith or several in full. The fields are explained in [Concepts](/concepts/#the-hadith).

## The hadiths of a category

<div class="endpoint"><span class="method">GET</span>/hadeeths/list/</div>

| Parameter | Status | Description |
|---|---|---|
| `language` | required | ISO code. Only hadiths translated into it are listed. |
| `category_id` | required | A category id from [`/categories/list/`](/reference/categories/). Hadiths of every category under it are included. |
| `page` | optional | Page number, from 1. Default `1`. |
| `per_page` | optional | Hadiths per page. Default `20`. |

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/list/?language=en&category_id=1&page=1&per_page=2"
```

```json
{
  "data": [
    {
      "id": "5907",
      "title": "Keep on reciting this Qur'an, for by the One in Whose Hand my soul is, the Qur'an slips away from memory faster than camels escaping their tying ropes",
      "translations": ["ar", "bn", "bs", "en", "es", "fa", "fr", "id", "ru", "tl", "tr", "ur", "zh", "..."]
    },
    {
      "id": "5913",
      "title": "The best of you are those who learn the Qur’an and teach it",
      "translations": ["ar", "bn", "bs", "en", "es", "fa", "fr", "id", "ru", "tl", "tr", "ur", "zh", "..."]
    }
  ],
  "meta": { "current_page": "1", "last_page": 41, "total_items": 81, "per_page": "2" }
}
```

| Field | Meaning |
|---|---|
| `data[].id` | The hadith id: pass it to `/hadeeths/one/` or `/hadeeths/multiple/` for the full hadith. |
| `data[].title` | The title in `language`. |
| `data[].translations` | Every language the hadith exists in. |
| `meta.total_items` | Hadiths in the category and below it, in `language` (the category's `hadeeths_count`). |
| `meta.last_page` | The last page for this `per_page`. Past it, `data` is `[]`. |

`current_page` and `per_page` echo the query and come back as strings (`current_page` is the number `1` when `page` is left out); `last_page` and `total_items` are numbers.

Errors: without `language` or `category_id` the answer is `404` with an empty body. An unknown `category_id` answers `500`.

## One hadith

<div class="endpoint"><span class="method">GET</span>/hadeeths/one/</div>

| Parameter | Status | Description |
|---|---|---|
| `id` | required | The hadith id. |
| `language` | optional | ISO code. Arabic when absent. |

The answer depends on the language. In Arabic, every field, including the word meanings and the references:

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/one/?id=2962&language=ar"
```

```json
{
  "id": "2962",
  "title": "أول ما يقضى بين الناس يوم القيامة في الدماء",
  "hadeeth": "عَنْ عَبْدِ اللهِ بنِ مَسْعُودٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «أَوَّلُ مَا يُقْضَى بَيْنَ النَّاسِ يَوْمَ الْقِيَامَةِ فِي الدِّمَاءِ».",
  "attribution": "متفق عليه",
  "grade": "صحيح",
  "explanation": "ذَكَرَ النبيُّ صلى الله عليه وسلم أنَّ أوَّلَ ما يُحْكَمُ بين الناس في ظُلمِ بعضِهم بعضًا يومَ القيامة: في الدماء، كالقتل والجروح.",
  "hints": [
    "عِظَمُ أمر الدِّماء، فإنَّ البَدَاءةَ تكونُ بالأهم.",
    "الذنوب تَعْظُمُ بحسب عِظَمِ المَفسدة الواقعة بها، وإزهاق الأنفس البريئة من أعظم المفاسد ولا أعظم منها إلا الكفر والشرك بالله تعالى."
  ],
  "categories": ["85", "219"],
  "translations": ["ar", "bn", "bs", "en", "es", "fa", "id", "ru", "..."],
  "hadeeth_intro": "عَنْ عَبْدِ اللهِ بنِ مَسْعُودٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ:",
  "words_meanings": [],
  "reference": "صحيح البخاري (9/ 2) (6864).\nصحيح مسلم (3/ 1304) (1678).\nخلاصة الكلام شرح عمدة الأحكام، لفيصل آل مبارك (ص319).\n..."
}
```

In any other language, the translated fields, with the Arabic original beside them in `*_ar` fields. There is no `reference`, and the word meanings come in Arabic only (`words_meanings_ar`):

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/one/?id=2962&language=en"
```

```json
{
  "id": "2962",
  "title": "The first cases to be settled among people on the Day of Judgement will be the cases of blood (homicide)",
  "hadeeth": "‘Abdullah ibn Mas‘ūd (may Allah be pleased with him) reported that the Messenger of Allah (may Allah's peace and blessings be upon him) said: \"The first cases to be settled among people on the Day of Judgement will be the cases of blood (homicide).\"",
  "attribution": "Agreed upon",
  "grade": "Authentic",
  "explanation": "The Prophet (may Allah's peace and blessings be upon him) mentioned that the first cases to be settled on the Day of Judgment, regarding the injustices committed among people, would be the cases of blood like homicide and the infliction of wounds.",
  "hints": [
    "The significance of the cases of blood, for what is most important always comes first.\r",
    "The gravity of sins depends on the amount of harm they cause, and killing an innocent soul is one of the gravest kinds of harm and nothing is graver than this except disbelief in Allah Almighty and associating partners with Him."
  ],
  "categories": ["85", "219"],
  "translations": ["ar", "bn", "bs", "en", "es", "fa", "id", "ru", "..."],
  "hadeeth_intro": "‘Abdullah ibn Mas‘ūd (may Allah be pleased with him) reported that the Messenger of Allah (may Allah's peace and blessings be upon him) said:",
  "hadeeth_ar": "عَنْ عَبْدِ اللهِ بنِ مَسْعُودٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «أَوَّلُ مَا يُقْضَى بَيْنَ النَّاسِ يَوْمَ الْقِيَامَةِ فِي الدِّمَاءِ».",
  "hadeeth_intro_ar": "عَنْ عَبْدِ اللهِ بنِ مَسْعُودٍ رضي الله عنه قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ:",
  "explanation_ar": "ذَكَرَ النبيُّ صلى الله عليه وسلم أنَّ أوَّلَ ما يُحْكَمُ بين الناس في ظُلمِ بعضِهم بعضًا يومَ القيامة: في الدماء، كالقتل والجروح.",
  "hints_ar": ["عِظَمُ أمر الدِّماء، فإنَّ البَدَاءةَ تكونُ بالأهم.", "..."],
  "words_meanings_ar": [],
  "attribution_ar": "متفق عليه",
  "grade_ar": "صحيح"
}
```

Some strings end with a stray `\r` (see the first `hints` item above); trim before display.

`hadeeth_intro` is the start of `hadeeth`. To style the chain apart from the Prophet's words, cut `hadeeth` after `hadeeth_intro.length` characters.

Errors: an unknown `id`, a hadith not translated into `language`, an unknown `language` or a missing `id` all answer `404` with an empty body. Check `translations` on the listing first to avoid the second case.

## Several hadiths

<div class="endpoint"><span class="method">GET</span>/hadeeths/multiple/</div>

| Parameter | Status | Description |
|---|---|---|
| `ids` | required | Comma-separated hadith ids: `2962,4560`. |
| `language` | optional | ISO code. Arabic when absent. |

Several hadiths in one request, each in the same shape as [`/hadeeths/one/`](#one-hadith) for that language. Use it to fill a page of results from `/hadeeths/list/` or a search.

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/multiple/?ids=2962,4560&language=en"
```

```json
[
  { "id": "2962", "title": "The first cases to be settled among people on the Day of Judgement will be the cases of blood (homicide)", "...": "..." },
  { "id": "4560", "title": "Verily, the reward of deeds depends on the intentions, and each person will be rewarded according to what he intended", "...": "..." }
]
```

The answer is always `200` and an array. Ids that do not exist in `language` are left out without an error, so compare the ids you get with the ids you asked for. Without `ids` the answer is `[]`.
