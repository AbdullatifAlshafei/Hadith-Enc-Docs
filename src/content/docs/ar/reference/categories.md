---
title: "التصنيفات"
description: "تصنيفات الأحاديث وترتيبها الهرمي بحسب اللغة، مع عدد الأحاديث في كل تصنيف."
---

تصنيفات الأحاديث وترتيبها الهرمي بحسب اللغة، مع عدد الأحاديث في كل تصنيف. يُرجع كلا المسارين البيانات بالحقول نفسها:

| الحقل | المعنى |
|---|---|
| `id` | معرّف التصنيف (نص). أرسله في `category_id` [لعرض أحاديثه](/ar/reference/hadeeths/#أحاديث-تصنيف). |
| `title` | اسم التصنيف باللغة المطلوبة في `language`. |
| `hadeeths_count` | عدد الأحاديث في هذا التصنيف والتصنيفات الفرعية تحته، باللغة المطلوبة (نص). |
| `parent_id` | معرّف التصنيف الأعلى، أو `null` للتصنيف الرئيسي. |

## قائمة التصنيفات

<div class="endpoint"><span class="method">GET</span>/categories/list/</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `language` | اختياري | رمز ISO. العربية إذا لم ترسله. |

تُرجع الواجهة جميع التصنيفات في قائمة واحدة، دون عرضها في شكل شجرة: التصنيفات الرئيسية أولًا، ثم التصنيفات الفرعية. يحتوي كل تصنيف على معرّف التصنيف الأعلى. تضم القائمة مئات التصنيفات (نحو 490 بالعربية و450 بالإنجليزية)، لذلك اطلبها مرة واحدة وخزّنها.

```bash
curl "https://hadeethenc.com/api/v1/categories/list/?language=ar"
```

```json
[
  { "id": "1", "title": "القرآن الكريم وعلومه", "hadeeths_count": "197", "parent_id": null },
  { "id": "3", "title": "العقيدة", "hadeeths_count": "725", "parent_id": null },
  { "id": "8", "title": "نزول القرآن وجمعه", "hadeeths_count": "76", "parent_id": "1" },
  { "id": "14", "title": "أسباب النزول", "hadeeths_count": "55", "parent_id": "8" }
]
```

لبناء شجرة التصنيفات، اجمع العناصر التي لها قيمة `parent_id` واحدة:

```js
const res = await fetch("https://hadeethenc.com/api/v1/categories/list/?language=ar");
const categories = await res.json();
const children = Map.groupBy(categories, (c) => c.parent_id);
const roots = children.get(null);
```

تختلف قائمة التصنيفات باختلاف اللغة: لا يظهر في القائمة التصنيف الذي ليس فيه حديث مترجم إلى اللغة المطلوبة. وإذا أرسلت لغة غير معروفة، فستكون الاستجابة `200` فارغة.

## التصنيفات الرئيسية

<div class="endpoint"><span class="method">GET</span>/categories/roots/</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `language` | اختياري | رمز ISO. العربية إذا لم ترسله. |

التصنيفات الرئيسية السبعة فقط، لعرضها في الصفحة الرئيسية أو في أول قائمة للتنقل.

```bash
curl "https://hadeethenc.com/api/v1/categories/roots/?language=ar"
```

```json
[
  { "id": "1", "title": "القرآن الكريم وعلومه", "hadeeths_count": "197", "parent_id": null },
  { "id": "2", "title": "الحديث وعلومه", "hadeeths_count": "16", "parent_id": null },
  { "id": "3", "title": "العقيدة", "hadeeths_count": "725", "parent_id": null },
  { "id": "4", "title": "الفقه وأصوله", "hadeeths_count": "1820", "parent_id": null }
]
```

قد يندرج الحديث تحت أكثر من تصنيف رئيسي، لذلك يزيد مجموع أعداد التصنيفات الرئيسية على عدد الأحاديث الفعلي.
