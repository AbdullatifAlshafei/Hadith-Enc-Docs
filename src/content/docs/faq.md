---
title: "FAQ"
description: "The questions developers and publishers ask HadeethEnc most often: using the content, paid apps and ads, credit and versions, data and the API, the content itself, and reporting mistakes."
---

The questions developers and publishers ask HadeethEnc most often, from the messages the team has received since 2020, most common first. The answers follow HadeethEnc's published terms and the team's replies.

## Using the content

### Can I use HadeethEnc content in my app or website?

Yes. The content is free for everyone, on three required conditions:

- Preserve the integrity of the translated text without any modifications that alter its intended meaning.
- Clearly credit HadeethEnc.com as the source.
- Do not display inappropriate ads alongside the content.

Offline storage and paid apps are allowed, and the terms add a few recommendations. See [Terms of use](/terms/).

### Do I need to ask for permission first?

No separate permission is needed: the [terms](/terms/) are the permission, and the team answers permission requests by pointing to them. If your use does not fit them, write to the team through the [contact page](https://hadeethenc.com/en/home/contact) and describe it.

### Can I shorten, rephrase or combine a hadith or its explanation?

Not in any way that changes its meaning: the first required condition is to preserve the integrity of the translated text. The safest course is to show the text, explanation and benefits as the API returns them, and to keep the `grade` and `attribution` with the hadith.

### Can I store the content in my app for offline use?

Yes. The terms allow you to download and store the content for offline use within your applications or platforms. The terms also recommend keeping the version information with your copy and syncing with the latest updates (see [How do I keep my copy up to date?](#how-do-i-keep-my-copy-up-to-date)).

### Can I use HadeethEnc in a paid app?

Yes. Commercial use in paid apps is permitted, provided the hadith translations remain free to access and are not placed behind a paywall.

### Can I show ads in my app?

Not inappropriate ones alongside the content: that is one of the required conditions. The team has also asked developers not to show ads alongside the hadiths.

## Credit and versions

### How do I credit HadeethEnc?

Clearly credit HadeethEnc.com as the source where the content is shown, ideally with a link to the hadith on the site. The terms also recommend showing the version of the translation you use (see the next question).

### Where do I find the version number?

In the name of the download files for each language: `HadeethEnc.com_en-v1.25.0.xlsx` is version 1.25.0 of the English translation. The API does not return a version.

### How do I keep my copy up to date?

The terms recommend syncing with the latest updates. If you call the API, you always get the current text. If you store a copy, check the download file names now and then, and download again when the version changes.

## Data and the API

### Is there an API? Do I need a key?

Yes, and no key: every endpoint is public. Start with [Getting started](/getting-started/).

### Can I download all the hadiths at once?

Yes, per language, from the downloads section of the [home page](https://hadeethenc.com/en/home): Excel, CSV and SQLite for every language, and PDF for some. For instance, `https://hadeethenc.com/en/browse/download/en`, `/csv` and `/sqlite` give the English files. Use them instead of calling the API for every hadith.

### Is there a rate limit?

None is published. Cache what you fetch, space out bulk requests, and use the download files for whole translations. See [Caching](/getting-started/#caching).

### The API stopped answering for my site. What should I do?

First check the request: a missing parameter, an unknown id or a hadith not translated into the language answers `404` with an empty body (see [Errors](/getting-started/#errors)). If correct requests fail, write to the team through the [contact page](https://hadeethenc.com/en/home/contact) with the request URL, the time and the status you got.

### Can I use HadeethEnc with an AI assistant or chatbot?

Yes, through MCP: HadeethEnc's own server, or the Association's unified server for the Quran, hadiths and the IslamHouse library together. See [MCP](/tools/mcp/).

## The content

### Where do the hadiths come from, and who writes the explanations?

The hadiths come from Sahih al-Bukhari, Sahih Muslim, the four Sunan and other established Sunni sources; the `reference` field of each Arabic hadith lists them. The explanations and benefits are written by a specialized scholarly committee, and are revised over time from the notes of specialists and readers.

### Does HadeethEnc include whole collections, such as the six books?

No. HadeethEnc is a selection of authentic hadiths, each with an explanation and translations. It does not hold the full collections or their translations.

### Is HadeethEnc available in my language? Why is a hadith missing in it?

[`GET /languages`](/reference/languages/) lists the languages, and each hadith's `translations` field lists the ones it exists in. Not every hadith is translated into every language yet. A translation also follows a given edition of the Arabic text, so when the Arabic of a hadith is revised, its translations can lag behind until they are updated.

### Is there audio of the hadiths?

Not through the API: it serves text only.

## Mistakes and contributing

### How do I report a mistake?

Send it through the [contact page](https://hadeethenc.com/en/home/contact) with the link to the hadith page, the text in question and the correction you suggest. The link matters: without it the team has to search for the hadith first. The terms also recommend reporting any translation notes to HadeethEnc.com.

### Can I help translate, or add a new language?

Translators are welcome. Send your CV and samples of your previous translation work through the [contact page](https://hadeethenc.com/en/home/contact). HadeethEnc needs translators who master both Arabic and the Islamic sciences.
