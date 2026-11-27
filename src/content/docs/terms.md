---
title: "Terms of use"
description: "The HadeethEnc content can be used in any application, on two conditions: do not change it, and name HadeethEnc.com as its source."
---

HadeethEnc is a project that provides simplified explanations and clear translations of authentic Prophetic hadiths. Its content can be used in any application, website or script, on two conditions.

## The conditions

1. **No modification, addition or deletion of the content.** Show the hadith text, its explanation, its benefits and its translations as the API returns them. Do not rewrite, summarise inside the text, or mix in other material as if it were part of it.
2. **Clearly name the publisher and the source: [HadeethEnc.com](https://hadeethenc.com).** Where the content is displayed, say that it comes from HadeethEnc.com, ideally with a link to the hadith on the site.

## In practice

- Keep the `grade` and `attribution` with the text wherever you show a hadith: they are part of it.
- Show a translation together with its title and text as given; when you show the Arabic beside it, take it from the `*_ar` fields of the same answer.
- Cache and store the content as you need, as long as what you display stays unchanged.
- The API has no published rate limit. Space out bulk requests and identify your client with a `User-Agent`.

## No warranty

The API is provided as is, with no uptime guarantee. Endpoints may change; changes are recorded in the [changelog](/changelog/).
