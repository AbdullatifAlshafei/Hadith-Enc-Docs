---
title: "MCP"
description: "Three MCP servers give AI assistants HadeethEnc: the Association's unified server for the Quran, hadiths and the IslamHouse library, HadeethEnc's own server, and a local npm package."
---

MCP (Model Context Protocol) is the open standard AI assistants such as Claude, ChatGPT, Cursor and VS Code use to call outside data sources. Three servers give them HadeethEnc:

| Server | Covers | Use it when |
|---|---|---|
| `https://mcp.islamiccontent.org/mcp` | The Quran, hadiths and the IslamHouse library together, with one search across all three. 11 tools. | An assistant should answer from all the encyclopedias. |
| `https://hadeethenc.com/mcp/` | HadeethEnc only. 4 tools. | The assistant works with hadiths only. See [HadeethEnc's MCP server](/reference/mcp/). |
| `islamic-content-mcp-server` on npm | Every service of the [SDK](/tools/sdk/), run on your own machine (stdio). | Your client only runs local servers. |

## The unified server

`https://mcp.islamiccontent.org/mcp` is a remote server: no install, no key, no account. Add the URL as a custom connector in Claude or ChatGPT, or in Claude Code:

```bash
claude mcp add --transport http islamic-content https://mcp.islamiccontent.org/mcp
```

Its tools:

| Tools | What they do |
|---|---|
| `search`, `fetch` | Search the Quran, hadiths and library at once, then fetch a result in full. |
| `get_hadith`, `browse_hadith_categories` | A hadith with its grade and explanation; the category tree. |
| `get_quran_verses`, `list_quran_translations`, `get_quran_audio` | Ayat with a translation, the translations, recitation audio. |
| `browse_library`, `get_library_item`, `list_library_categories` | The IslamHouse library. |
| `list_languages` | The languages each source supports. |

Every result carries a link to its source, and the server tells the assistant to cite it and to quote the text rather than rephrase it. Step-by-step setup for each client is at [mcp.islamiccontent.org](https://mcp.islamiccontent.org/en).

## The local npm package

For a client that runs servers on your own machine, the client starts the package itself:

```json
{
  "mcpServers": {
    "islamic-content": {
      "command": "npx",
      "args": ["-y", "islamic-content-mcp-server"]
    }
  }
}
```
