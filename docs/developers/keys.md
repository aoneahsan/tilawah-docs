---
title: Make and look after a key
sidebar_label: Keys
description: Create a Tilawah API key with only the permissions it needs, show it again within ten minutes of signing in, renew it without a gap, or revoke it.
sidebar_position: 1
topics: [api, keys, security]
---

A key stands in for you, so give it as little as it needs.

## Make one {#make}

Open **Settings**, then **Connections**, then **Keys**. Choose a name you'll recognise in a year, what it may do, and when it ends: after 30 days, 90 days or a year.

| It may | Permission |
|---|---|
| Read sessions and open times | `sessions:read` |
| Read hifz and revision | `hifz:read` |
| Read homework and teacher's notes | `homework:read` |
| Ask for and move sessions | `sessions:write` |
| Mark homework done | `homework:write` |
| Cancel sessions | `sessions:delete` |

Cancelling is off unless you tick it.

## See it again {#show}

A key can be shown for **ten minutes after you sign in**. Later than that, sign in again and choose **Show**. With two-step sign-in on, a fresh code is asked for as well.

## Keep it safe {#safe}

It belongs on a server or in a password manager, never in a web page, an app or a public repository. Anyone who has it can do what it may do.

## Renew it {#renew}

**Renew** gives you a new key with the same name and permissions. The old one works for one more day, which leaves time to swap it.

## Stop it {#revoke}

**Revoke** ends a key at once. If one got out, revoke it first and look for the cause afterwards. The list shows when each was last used.

## Check what a key may do {#check}

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/token" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

It answers with the key's permissions and its end date.
