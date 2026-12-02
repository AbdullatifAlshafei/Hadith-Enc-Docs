---
title: "حزمة SDK"
description: "تجمع حزمة islamic-content-sdk واجهات موسوعات الجمعية، ومنها موسوعة الأحاديث، في أداة واحدة لـNode.js وPython."
---

تجمع حزمة `islamic-content-sdk` واجهات موسوعات الجمعية في أداة واحدة، لـNode.js وPython، وبأسماء الدوال نفسها في اللغتين. وهي مدرجة في [المنصة الموحدة](/ar/tools/platform/).

## التثبيت

| اللغة | التثبيت | الحزمة |
|---|---|---|
| Node.js / TypeScript | `npm install islamic-content-sdk` | [npm](https://www.npmjs.com/package/islamic-content-sdk) |
| Python | `pip install islamic-content-sdk` | [PyPI](https://pypi.org/project/islamic-content-sdk/) |

## موسوعة الأحاديث في الحزمة

تجد موسوعة الأحاديث في `sdk.hadeethenc`:

| الدالة | المسار |
|---|---|
| `languages()` | [`GET /languages`](/ar/reference/languages/) |
| `categories(language, parentId?)` | [`GET /categories/list/`](/ar/reference/categories/#قائمة-التصنيفات)، و`parentId` يصفّي القائمة في تطبيقك. |
| `rootCategories(language)` | [`GET /categories/roots/`](/ar/reference/categories/#التصنيفات-الرئيسية) |
| `hadithsList({ language, categoryId, page, perPage })` | [`GET /hadeeths/list/`](/ar/reference/hadeeths/#أحاديث-تصنيف) |
| `hadithDetails({ id, language })` | [`GET /hadeeths/one/`](/ar/reference/hadeeths/#حديث-واحد) |

```ts
import { IslamicContentSdk } from "islamic-content-sdk";

const sdk = new IslamicContentSdk();
const hadith = await sdk.hadeethenc.hadithDetails({ id: 2962, language: "ar" });
```

```python
from islamic_content_sdk import IslamicContentSdk

sdk = IslamicContentSdk()
hadith = sdk.hadeethenc.hadithDetails({"id": 2962, "language": "ar"})
```

لا تشمل الحزمة [البحث](/ar/reference/search/) ولا [استرجاع عدة أحاديث](/ar/reference/hadeeths/#عدة-أحاديث)، فاستدعِ هذين المسارين مباشرة.

## بقية الموسوعات

تصل الأداة نفسها إلى بقية الموسوعات: `sdk.quranenc` و`sdk.islamhouse`. تجد كل الدوال في [صفحة الحزمة](https://github.com/2yousefreda/islamic-content-sdk-npm#readme).
