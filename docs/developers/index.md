---
slug: /developers
title: Connect your own tools
sidebar_label: Overview
sidebar_position: 0
description: What the Tilawah API, webhooks and assistant connection can do, what they never show, and a first request that you can run yourself in two minutes.
topics: [api, developers]
---

A mosque that wants its timetable on a screen in the hall. A parent who asks Claude what's due this week. A school that keeps attendance in its own system. Each needs a small opening into one Tilawah account, and that's what these three are.

| You want to | Use |
|---|---|
| Ask questions in Claude, ChatGPT, Claude Code or Cursor | [An assistant](./assistants.md) |
| Read or change things from a program | [The API](./api/index.md) with [a key](./keys.md) |
| Hear about something when it happens | [Webhooks](./webhooks.md) |
| See sessions in a calendar | [The calendar link](../account/calendar.md) |

Anyone with an account can use them, on every plan.

## Your first request {#first}

1. In Tilawah, open **Settings**, then **Connections**, then **Keys**, and choose **Make a key**.
2. Name it, tick **Sessions** under what it may read, and copy the key.
3. Put it in your terminal and ask for your next sessions:

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

You get up to five sessions, soonest first:

```json
{
  "data": [
    {
      "id": "0d6f5a1e-5f0f-4a53-9f0e-6b1f3a5c7d21",
      "my_part": "learner",
      "status": "booked",
      "starts_at": "2027-01-07T16:30:00+00:00",
      "ends_at": "2027-01-07T17:00:00+00:00",
      "kind": "weekly",
      "teacher_name": "Ustadha Example",
      "learner_name": "Maryam"
    }
  ],
  "meta": { "next_cursor": null, "limit": 5 }
}
```

The names here are invented, and a few fields are left out.

## What none of them can see {#never}

Messages, recordings, meeting links, payments, email addresses, a teacher's unsent notes and the reason a session was turned down. No key can be given access to them.

A key sees what its owner sees: a learner's own record and their children's, or a teacher's own learners. The Quran's text isn't in the API. Passages are given as numbers, such as `67:1-5`.

## For machines {#machines}

The API describes itself in [OpenAPI 3.1](pathname:///openapi.json), and as plain text at `/v1/openapi.md` beside it. This site has an [llms.txt](pathname:///llms.txt).
