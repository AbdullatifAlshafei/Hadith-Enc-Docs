---
title: "الأحاديث"
description: "اعرض أحاديث التصنيف على صفحات، ثم استرجع بيانات حديث واحد أو عدة أحاديث كاملة: النص والدرجة والتخريج والشرح والفوائد ومعاني الكلمات والمراجع."
---

اعرض أحاديث التصنيف على صفحات، ثم استرجع بيانات حديث واحد أو عدة أحاديث كاملة. تجد شرح الحقول في [المفاهيم](/ar/concepts/#الحديث).

## أحاديث تصنيف

<div class="endpoint"><span class="method">GET</span>/hadeeths/list/</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `language` | مطلوب | رمز ISO. تُعرض الأحاديث المترجمة إلى هذه اللغة فقط. |
| `category_id` | مطلوب | معرّف تصنيف من [`/categories/list/`](/ar/reference/categories/). تشمل النتائج الأحاديث التابعة للتصنيف والتصنيفات الفرعية تحته. |
| `page` | اختياري | رقم الصفحة، يبدأ من 1. القيمة الافتراضية `1`. |
| `per_page` | اختياري | عدد الأحاديث في الصفحة. القيمة الافتراضية `20`. |

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/list/?language=ar&category_id=1&page=1&per_page=2"
```

```json
{
  "data": [
    {
      "id": "5907",
      "title": "تعاهدوا هذا القرآن، فوالذي نفس محمد بيده لهو أشد تفلتا من الإبل في عقلها",
      "translations": ["ar", "bn", "bs", "en", "es", "fa", "fr", "id", "ru", "tl", "tr", "ur", "zh", "..."]
    },
    {
      "id": "5913",
      "title": "خيركم من تعلم القرآن وعلمه",
      "translations": ["ar", "bn", "bs", "en", "es", "fa", "fr", "id", "ru", "tl", "tr", "ur", "zh", "..."]
    }
  ],
  "meta": { "current_page": "1", "last_page": 99, "total_items": 197, "per_page": "2" }
}
```

| الحقل | المعنى |
|---|---|
| `data[].id` | معرّف الحديث. أرسله إلى `/hadeeths/one/` أو `/hadeeths/multiple/` لاسترجاع الحديث كاملًا. |
| `data[].title` | عنوان الحديث باللغة المطلوبة. |
| `data[].translations` | رموز كل اللغات التي تُرجم إليها الحديث. |
| `meta.total_items` | عدد الأحاديث في التصنيف والتصنيفات الفرعية تحته، باللغة المطلوبة (يساوي `hadeeths_count` للتصنيف). |
| `meta.last_page` | رقم الصفحة الأخيرة بحسب قيمة `per_page`. إذا طلبت صفحة بعدها، فستكون `data` قائمة فارغة `[]`. |

تُرجع الواجهة `current_page` و`per_page` كما أرسلتهما في الطلب، في صورة نصوص (ويكون `current_page` الرقم `1` إذا لم ترسل `page`). أما `last_page` و`total_items` فأرقام.

الأخطاء: إذا لم ترسل `language` أو `category_id`، فستكون الاستجابة `404` فارغة. وإذا أرسلت `category_id` غير موجود، فستكون `500`.

## حديث واحد

<div class="endpoint"><span class="method">GET</span>/hadeeths/one/</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `id` | مطلوب | معرّف الحديث. |
| `language` | اختياري | رمز ISO. العربية إذا لم ترسله. |

تختلف بيانات الاستجابة حسب اللغة المطلوبة. عند طلب العربية، تُرجع الواجهة كل الحقول، ومنها معاني الكلمات والمراجع:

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

عند طلب لغة أخرى، تُرجع الواجهة الحقول المترجمة، ومعها النص العربي الأصلي في حقول تنتهي بـ`_ar`. لا تتضمن الاستجابة `reference`، ومعاني الكلمات متاحة بالعربية فقط (`words_meanings_ar`):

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
  "hints": ["The significance of the cases of blood, for what is most important always comes first.\r", "..."],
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

تنتهي بعض النصوص بالرمز `\r` (انظر أول عنصر في `hints` أعلاه). احذفه قبل العرض.

`hadeeth_intro` هو بداية `hadeeth`. لتمييز الإسناد عن كلام النبي صلى الله عليه وسلم، اقطع `hadeeth` بعد عدد أحرف `hadeeth_intro`.

الأخطاء: تُرجع الواجهة `404` فارغة في الحالات التالية: معرّف غير موجود، أو حديث غير مترجم إلى اللغة المطلوبة، أو لغة غير معروفة، أو عدم إرسال `id`. لتجنب الحالة الثانية، تحقّق أولًا من الحقل `translations` في قائمة الأحاديث.

## عدة أحاديث

<div class="endpoint"><span class="method">GET</span>/hadeeths/multiple/</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `ids` | مطلوب | معرّفات الأحاديث مفصولة بفواصل، مثل `2962,4560`. |
| `language` | اختياري | رمز ISO. العربية إذا لم ترسله. |

استرجع بيانات عدة أحاديث في طلب واحد. يأتي كل حديث بالحقول نفسها التي يُرجعها [`/hadeeths/one/`](#حديث-واحد) لتلك اللغة. استخدم هذا المسار لعرض صفحة كاملة من نتائج `/hadeeths/list/` أو من نتائج البحث.

```bash
curl "https://hadeethenc.com/api/v1/hadeeths/multiple/?ids=2962,4560&language=ar"
```

```json
[
  { "id": "2962", "title": "أول ما يقضى بين الناس يوم القيامة في الدماء", "...": "..." },
  { "id": "4560", "title": "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى", "...": "..." }
]
```

تكون الاستجابة دائمًا `200` ومصفوفة. تتجاهل الواجهة المعرّفات غير المتاحة باللغة المطلوبة دون إرجاع خطأ، لذلك قارن المعرّفات التي وصلتك بالمعرّفات التي طلبتها. وإذا لم ترسل `ids`، فستكون الاستجابة `[]`.
