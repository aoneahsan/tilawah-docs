---
title: Connect Claude, ChatGPT, Claude Code or Cursor
title_meta: Connect Claude, ChatGPT or Cursor
sidebar_label: AI assistants
description: Let an AI assistant look up your lessons, homework and revision, choose what it may do, and stop it whenever you like. One address works for all four.
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

Ask "what's my Sabaq this week?" or "move Thursday's session" where you already ask other things. The connection is a remote MCP server, and this is its address:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## Connect it {#connect}

**Claude**

1. Open **Settings**, then **Connectors**.
2. Choose **Add custom connector** and paste the address.
3. Sign in to Tilawah and choose what it may see.

**ChatGPT**

1. Open **Settings**, then **Connectors**.
2. Create a connector and paste the address.
3. Sign in to Tilawah and choose what it may see.

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

Then start Claude Code, type `/mcp` and sign in.

**Cursor**

Open **Settings**, then **MCP**, add a server and paste the address.

These menus belong to other companies and get renamed. If you can't find one, search their help for "custom connector".

## What it can do {#tools}

| Tools | What for |
|---|---|
| `list_sessions`, `get_sessions` | Your sessions |
| `create_sessions`, `update_sessions` | Ask for one, or for another time |
| `prepare_delete_sessions` | Get a cancellation ready for you to confirm |
| `list_open_times` | Free times with your teachers |
| `list_homework`, `get_homework`, `update_homework` | Homework, and marking it done |
| `list_teacher_notes`, `get_teacher_notes` | Notes after a lesson |
| `list_revision`, `get_revision` | What's due and when |
| `list_recitations`, `get_recitations` | What your teacher heard |

It gets only the tools for what you ticked.

## You confirm a cancellation {#confirm}

An assistant can't cancel a lesson by itself. It gives you a link to a page on Tilawah that shows the session, and nothing happens until you say yes there. The link lasts ten minutes and works once.

## What it can't do {#never}

It can't recite, teach or say whether a recitation was right. It never sees your messages, recordings or payments. What it does read goes to the company that runs it, under that company's own privacy terms, so think about that before you connect a child's record.

## Stop it {#stop}

Open **Settings**, then **Connections**, and choose **Disconnect**. It loses access at once.
