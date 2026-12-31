---
slug: /developers/api
title: How the API works
sidebar_label: API basics
description: The address, permissions, paging, safe retries, limits and error codes shared by every resource in the Tilawah API. Read it once before you start.
sidebar_position: 2
topics: [api, errors, limits]
---

Every call goes to one address:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

Send your key as `Authorization: Bearer <key>`. Bodies and answers are JSON. Times are in UTC, and days are written `2027-01-07`.

## Pages of results {#pages}

A list returns 20 at a time. Ask for up to 50 with `limit`. While there's more, `meta.next_cursor` holds a value; send it back as `cursor` with the same filters, and stop when it's `null`.

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## Try again without doing it twice {#retry}

When you ask for a session, send an `Idempotency-Key` header with any unique text. If the connection drops and you send the same request with the same key within 24 hours, you get the first answer back with `Idempotent-Replayed: true`, and no second session is booked. The same key with a different body is refused with `409`.

## Limits {#limits}

120 requests a minute for each key or connected assistant. On top of that, a number for each account a day, which depends on the plan:

| | Free | Pro | Team |
|---|---|---|---|
| Requests a day | 1,000 | 10,000 | 50,000 |
| Keys | 5 | 10 | 20 |
| Webhook addresses | 3 | 10 | 20 |
| Assistants connected | 5 | 10 | 20 |

The day starts at midnight UTC. Over a limit you get `429` with a `Retry-After` header in seconds. Your Tilawah pages carry on as normal. **Connections** shows today's count.

## When something goes wrong {#errors}

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the sessions:write permission.",
    "details": { "scope": "sessions:write" },
    "correlation_id": "req_95bcb2d49c4516f0"
  }
}
```

Decide on `code`. The `message` is for a person and may be reworded. Keep the `correlation_id`; with it we can find your request.

| Status | `code` | What to do |
|---|---|---|
| 400 | `invalid_request` | Fix the field named in the message |
| 401 | `invalid_token` | The key is wrong, ended or revoked. Make another |
| 403 | `scope_required` | The key lacks this permission |
| 403 | `plan_limit` | The plan has no room for it |
| 404 | `not_found` | It doesn't exist, or it isn't yours |
| 409 | `conflict` | The time was taken, or the key was already used for something else |
| 413 | `payload_too_large` | Send less |
| 429 | `rate_limited` | Wait for `Retry-After` |
| 500 | `internal` | Try again later, and tell us if it stays |

## Changes to the API {#versions}

`v1` is in the address. We may add a field or a resource to it, so ignore what you don't know. Anything that would break a program gets a new version. [What's new](/whats-new) carries every change.
