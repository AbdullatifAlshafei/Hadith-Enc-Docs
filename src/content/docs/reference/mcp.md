---
title: "MCP server"
description: "HadeethEnc as tools for AI assistants: a Model Context Protocol server over Streamable HTTP, with four tools that wrap the API."
---

<div class="endpoint"><span class="method">POST</span>https://hadeethenc.com/mcp/</div>

HadeethEnc as tools for AI assistants: a [Model Context Protocol](https://modelcontextprotocol.io) server over Streamable HTTP. An assistant connected to it can search the hadiths, read one in full and quote it with its grade and source, instead of answering from memory.

No key and no session: each request stands alone.

:::tip
This server covers HadeethEnc only. For an assistant that should also answer from the Quran and the IslamHouse library, use the Association's unified server, `https://mcp.islamiccontent.org/mcp`: see [MCP](/tools/mcp/).
:::

## Connect an assistant

Add the server by URL in any client that supports remote MCP servers:

```
https://hadeethenc.com/mcp/
```

For a client configured with JSON (Claude Desktop, Cursor, VS Code and others), the entry looks like this; the exact file and key depend on the client:

```json
{
  "mcpServers": {
    "hadeethenc": {
      "type": "http",
      "url": "https://hadeethenc.com/mcp/"
    }
  }
}
```

In Claude Code:

```bash
claude mcp add --transport http hadeethenc https://hadeethenc.com/mcp/
```

## Tools

| Tool | Arguments | Wraps |
|---|---|---|
| `get_supported_languages` | none | [`GET /languages`](/reference/languages/) |
| `search_hadeeths` | `language`, `phrase` (3 to 120 characters) | [`GET /hadeeths/search/`](/reference/search/) |
| `get_hadeeth_by_id` | `language`, `id` | [`GET /hadeeths/one/`](/reference/hadeeths/#one-hadith) |
| `get_hadeeths_by_ids` | `language`, `ids` (comma-separated, `2962,4560`) | [`GET /hadeeths/multiple/`](/reference/hadeeths/#several-hadiths) |

All arguments are strings and all are required. Each tool returns the API's JSON answer as one text item. When the API has nothing (an unknown id, a hadith not in that language), the text is a plain sentence such as `The requested hadeeth was not found.`, not JSON, and the result is not flagged as an error.

The server tells the assistant how to use them: get the language codes first if unsure, search to find hadith ids, then fetch the hadiths in full.

## The protocol by hand

Every message is a JSON-RPC 2.0 `POST` with these headers:

| Header | Value |
|---|---|
| `Content-Type` | `application/json` |
| `Accept` | `application/json, text/event-stream` |
| `MCP-Protocol-Version` | `2025-06-18` |

Initialize:

```bash
curl -X POST "https://hadeethenc.com/mcp/" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"my-app","version":"1.0.0"}}}'
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "protocolVersion": "2025-06-18",
    "capabilities": { "tools": {} },
    "serverInfo": { "name": "hadeethenc-mcp", "version": "1.1.0" },
    "instructions": "Use get_supported_languages to retrieve valid language ISO codes. Use search_hadeeths to find hadith IDs, then get_hadeeth_by_id or get_hadeeths_by_ids for full hadith details."
  }
}
```

List the tools with `{"jsonrpc":"2.0","id":2,"method":"tools/list"}`; the answer gives each tool's description and JSON Schema.

Call one:

```bash
curl -X POST "https://hadeethenc.com/mcp/" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_hadeeth_by_id","arguments":{"language":"en","id":"2962"}}}'
```

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [
      { "type": "text", "text": "{\n    \"id\": \"2962\",\n    \"title\": \"The first cases to be settled among people on the Day of Judgement will be the cases of blood (homicide)\",\n ..." }
    ]
  }
}
```

The `text` is the same JSON that [`/hadeeths/one/`](/reference/hadeeths/#one-hadith) returns.
