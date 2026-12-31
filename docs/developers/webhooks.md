---
title: Webhooks
title_meta: "Webhooks: messages to your own system"
description: Have Tilawah tell your own system when a session is booked, homework is set or a portion is passed, and check that each message is really ours.
sidebar_position: 3
topics: [webhooks, events, security]
---

Give us an address, and when something happens we send it a small JSON message. You don't have to keep asking.

## Add an address {#add}

1. Open **Settings**, then **Connections**, then **Webhooks**, and choose **Add an address**.
2. Write a full address that starts with `https`. It has to be reachable from the internet.
3. Tick what it should hear about.
4. Open its **Signing secret** and copy it to your server.
5. Choose **Send a test** and look at the answer on the same page.

## What we send {#events}

| `type` | When |
|---|---|
| `session.booked` | Both sides have agreed on a session |
| `session.moved` | A booked session has a new time |
| `session.cancelled` | A booked session is off |
| `homework.set` | A teacher set homework |
| `homework.handed_in` | Homework is done |
| `portion.passed` | A teacher heard a portion with nothing to repeat |

```json
{
  "type": "session.moved",
  "timestamp": "2027-01-05T09:12:44.120Z",
  "data": {
    "id": "0d6f5a1e-5f0f-4a53-9f0e-6b1f3a5c7d21",
    "teacher_id": "7a5b6d1c-0c57-4a4e-9a51-3b1f0e2d4c68",
    "child_id": null,
    "starts_at": "2027-01-08T16:30:00+00:00",
    "ends_at": "2027-01-08T17:00:00+00:00",
    "moved_from": "2027-01-07T16:30:00+00:00"
  }
}
```

A message carries ids, times and passages, never a name or a note. Ask [the API](./api/index.md) for the rest.

## Check that it came from us {#verify}

Each message has three headers, in the [Standard Webhooks](https://www.standardwebhooks.com/) form:

| Header | Holds |
|---|---|
| `webhook-id` | The event's id. It stays the same on every try |
| `webhook-timestamp` | When it was sent, in seconds |
| `webhook-signature` | One or more signatures, with spaces between |

Sign `id.timestamp.body` with your secret and compare. Use the body exactly as it arrived, before any JSON parser touches it, and refuse anything older than five minutes.

**Node**

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function isFromTilawah(secret, headers, body) {
  const id = headers['webhook-id'];
  const sentAt = headers['webhook-timestamp'];
  if (!id || Math.abs(Date.now() / 1000 - Number(sentAt)) > 300) return false;

  const key = Buffer.from(secret.replace('whsec_', ''), 'base64');
  const ours = createHmac('sha256', key).update(`${id}.${sentAt}.${body}`).digest();

  return headers['webhook-signature'].split(' ').some((part) => {
    const theirs = Buffer.from(part.replace('v1,', ''), 'base64');
    return theirs.length === ours.length && timingSafeEqual(theirs, ours);
  });
}
```

**Python**

```python
import base64, hashlib, hmac, time

def is_from_tilawah(secret: str, headers: dict, body: bytes) -> bool:
    message_id, sent_at = headers["webhook-id"], headers["webhook-timestamp"]
    if abs(time.time() - int(sent_at)) > 300:
        return False

    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{message_id}.{sent_at}.".encode() + body
    ours = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()

    return any(
        hmac.compare_digest(part.removeprefix("v1,"), ours)
        for part in headers["webhook-signature"].split(" ")
    )
```

**PHP**

```php
function isFromTilawah(string $secret, array $headers, string $body): bool
{
    [$id, $sentAt] = [$headers['webhook-id'], $headers['webhook-timestamp']];
    if (abs(time() - (int) $sentAt) > 300) {
        return false;
    }

    $key = base64_decode(substr($secret, strlen('whsec_')));
    $ours = base64_encode(hash_hmac('sha256', "$id.$sentAt.$body", $key, true));

    foreach (explode(' ', $headers['webhook-signature']) as $part) {
        if (hash_equals($ours, substr($part, strlen('v1,')))) {
            return true;
        }
    }
    return false;
}
```

## Answer quickly {#answer}

Answer with any `2xx` within ten seconds, then do your work. We don't follow redirects. The same message can arrive twice, so remember each `webhook-id` you've dealt with.

If you don't answer, we try again after 5 seconds, 5 minutes, 30 minutes, 2 hours, 5 hours, 10 hours and 10 hours more. That's eight tries in all. An address that fails for five days is turned off and we email you. Answering `410` turns it off at once.

## Catch up {#missed}

On the address's page, choose **Send missed news** for the last hour, day or seven days. You can also send any single message again.

## Change the secret {#secret}

**New secret** makes another one. For one day we sign with both, so either is accepted while you swap.
