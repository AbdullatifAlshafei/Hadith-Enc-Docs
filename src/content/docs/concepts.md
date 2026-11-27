---
title: "Concepts"
description: "The data model behind the endpoints, so the field names make sense before you read the reference."
---

The data model behind the endpoints, so the field names make sense before you read the reference.

## The hadith

A hadith (`id`) is one entry of the encyclopedia: a Prophetic narration, chosen for its authenticity, with a simplified explanation written for it. Its fields:

| Field | Meaning |
|---|---|
| `title` | A short title, usually the core of the Prophet's words. |
| `hadeeth` | The full text: who reported it, then the narration. |
| `hadeeth_intro` | The opening of the text alone, before the Prophet's words ("‘Abdullah ibn Mas‘ūd reported that the Messenger of Allah said:"). Useful to style the narration apart from its chain. |
| `attribution` | Where it is reported: `متفق عليه` / *Agreed upon* (by al-Bukhari and Muslim), `رواه مسلم` / *Narrated by Muslim*... |
| `grade` | Its authenticity: `صحيح` / *Authentic*, `حسن` / *Hasan*, sometimes with the scholar who graded it (`قال الترمذي: حديث حسن`). |
| `explanation` | The simplified explanation (sharh). |
| `hints` | The benefits drawn from it (fawa'id), a list of sentences. |
| `words_meanings` | Arabic only: the hard words of the text, each `{ "word", "meaning" }`. |
| `reference` | Arabic only: the sources consulted, one per line. |
| `categories` | The ids of the categories it is filed under. |
| `translations` | The language codes it exists in. |

`attribution` and `grade` are free text written for each hadith, not values from a fixed list: display them, don't match on them.

## Arabic and translations

Arabic is the original. A translation covers the title, the text, the attribution, the grade, the explanation and the benefits, but not the word meanings or the references. So the shape of a hadith depends on `language`:

- **`language=ar`** (or no `language`): every field above.
- **Any other language**: the translated fields, plus the Arabic original beside them in `hadeeth_ar`, `hadeeth_intro_ar`, `explanation_ar`, `hints_ar`, `words_meanings_ar`, `attribution_ar` and `grade_ar`. A bilingual page needs one request.

A translation can be partial: `hints` may be an empty list in a language where the benefits have not been translated yet.

## Categories

Categories form a tree. Seven roots ("The Noble Qur'an and Qur'anic Sciences", "The Creed", "Jurisprudence and Juristic Principles", "Virtues and Manners"...) branch into hundreds of subcategories, each with a `parent_id`.

- A hadith can be filed under several categories, at any depth.
- `hadeeths_count` and the hadith listing of a category include every category under it.
- The tree is per language: a category with no hadith translated into a language is left out of that language's tree, and the counts are the counts in that language.

## Search

Search looks for a word or phrase in the hadiths of one language, and returns each match with `hadith_text_highlights`: the text with the matched words wrapped in `<mark>`. Results are ranked by the API, capped at 100, and have no pages. To show a result in full, take its `id` to `/hadeeths/one/`.

## The MCP server

The MCP server at `https://hadeethenc.com/mcp/` wraps four of these endpoints as tools (languages, search, one hadith, several hadiths), so an AI assistant can look hadiths up and quote them. See [MCP server](/reference/mcp/).
