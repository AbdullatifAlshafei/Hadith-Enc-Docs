---
title: "SDK"
description: "islamic-content-sdk wraps the Association's encyclopedias, HadeethEnc among them, in one client for Node.js and Python."
---

`islamic-content-sdk` wraps the APIs of the Association's encyclopedias in one client, for Node.js and Python, with the same method names in both. It is listed on the [unified platform](/tools/platform/).

## Install

| Language | Install | Package |
|---|---|---|
| Node.js / TypeScript | `npm install islamic-content-sdk` | [npm](https://www.npmjs.com/package/islamic-content-sdk) |
| Python | `pip install islamic-content-sdk` | [PyPI](https://pypi.org/project/islamic-content-sdk/) |

## HadeethEnc in the SDK

HadeethEnc is `sdk.hadeethenc`:

| Method | Endpoint |
|---|---|
| `languages()` | [`GET /languages`](/reference/languages/) |
| `categories(language, parentId?)` | [`GET /categories/list/`](/reference/categories/#all-categories); `parentId` filters the list on your side. |
| `rootCategories(language)` | [`GET /categories/roots/`](/reference/categories/#root-categories) |
| `hadithsList({ language, categoryId, page, perPage })` | [`GET /hadeeths/list/`](/reference/hadeeths/#the-hadiths-of-a-category) |
| `hadithDetails({ id, language })` | [`GET /hadeeths/one/`](/reference/hadeeths/#one-hadith) |

```ts
import { IslamicContentSdk } from "islamic-content-sdk";

const sdk = new IslamicContentSdk();
const hadith = await sdk.hadeethenc.hadithDetails({ id: 2962, language: "en" });
```

```python
from islamic_content_sdk import IslamicContentSdk

sdk = IslamicContentSdk()
hadith = sdk.hadeethenc.hadithDetails({"id": 2962, "language": "en"})
```

The SDK does not cover [search](/reference/search/) or [several hadiths at once](/reference/hadeeths/#several-hadiths); call those endpoints directly.

## The other encyclopedias

The same client reaches the other encyclopedias: `sdk.quranenc` and `sdk.islamhouse`. See its [README](https://github.com/2yousefreda/islamic-content-sdk-npm#readme) for every method.
