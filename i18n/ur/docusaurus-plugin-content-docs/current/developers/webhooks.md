---
title: "Webhooks"
title_meta: "ویب ہُکس: آپ کے اپنے نظام کو پیغامات"
description: "نشست بک ہو، ہوم ورک ملے یا حصہ پاس ہو تو Tilawah آپ کے نظام کو بتائے، اور آپ جانچ سکیں کہ ہر پیغام واقعی ہمارا ہے۔"
sidebar_position: 3
topics: [webhooks, events, security]
---

ہمیں ایک پتا دیں، اور کچھ ہونے پر ہم وہاں ایک چھوٹا JSON پیغام بھیجتے ہیں۔ بار بار پوچھنے کی ضرورت نہیں۔

## پتا شامل کریں {#add}

1. **ترتیبات** کھولیں، پھر **کنکشنز**، پھر **ویب ہُکس**، اور **پتا شامل کریں** چنیں۔
2. `https` سے شروع ہونے والا پورا پتا لکھیں۔ وہ انٹرنیٹ سے کھلنا چاہیے۔
3. نشان لگائیں کہ اسے کن باتوں کی خبر چاہیے۔
4. اس کی **دستخط کی خفیہ کلید** کھولیں اور اپنے سرور پر کاپی کریں۔
5. **جانچ بھیجیں** چنیں اور اسی صفحے پر جواب دیکھیں۔

## ہم کیا بھیجتے ہیں {#events}

| `type` | کب |
|---|---|
| `session.booked` | دونوں فریق نشست پر راضی ہوئے |
| `session.moved` | بک کی ہوئی نشست کا وقت بدلا |
| `session.cancelled` | بک کی ہوئی نشست منسوخ ہوئی |
| `homework.set` | استاد نے ہوم ورک دیا |
| `homework.handed_in` | ہوم ورک مکمل ہوا |
| `portion.passed` | استاد نے حصہ سنا اور دہرانے کو کچھ نہیں |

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

پیغام میں شناختی نمبر، اوقات اور آیات کے مقامات ہوتے ہیں، کوئی نام یا نوٹ کبھی نہیں۔ باقی [API](./api/index.md) سے مانگیں۔

## جانچیں کہ وہ ہم سے آیا ہے {#verify}

ہر پیغام میں [Standard Webhooks](https://www.standardwebhooks.com/) کی شکل میں تین ہیڈر ہوتے ہیں:

| ہیڈر | اس میں کیا ہے |
|---|---|
| `webhook-id` | واقعے کا شناختی نمبر۔ ہر کوشش میں وہی رہتا ہے |
| `webhook-timestamp` | بھیجنے کا وقت، سیکنڈ میں |
| `webhook-signature` | ایک یا زیادہ دستخط، بیچ میں خالی جگہ کے ساتھ |

اپنی خفیہ کلید سے `id.timestamp.body` پر دستخط بنائیں اور ملائیں۔ مواد بالکل ویسا لیں جیسا آیا تھا، کسی JSON پارسر کے چھونے سے پہلے، اور پانچ منٹ سے پرانا کچھ بھی نہ مانیں۔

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

## جلدی جواب دیں {#answer}

دس سیکنڈ کے اندر کوئی بھی `2xx` لوٹائیں، پھر اپنا کام کریں۔ ہم ری ڈائریکٹ کے پیچھے نہیں جاتے۔ وہی پیغام دو بار آ سکتا ہے، اس لیے ہر نمٹایا ہوا `webhook-id` یاد رکھیں۔

جواب نہ ملے تو ہم 5 سیکنڈ، 5 منٹ، 30 منٹ، 2 گھنٹے، 5 گھنٹے، 10 گھنٹے اور پھر 10 گھنٹے بعد کوشش کرتے ہیں۔ کل آٹھ کوششیں۔ جو پتا پانچ دن تک نہ چلے وہ بند کر دیا جاتا ہے اور ہم آپ کو ای میل کرتے ہیں۔ `410` لوٹانے پر وہ فوراً بند ہو جاتا ہے۔

## جو رہ گیا وہ پائیں {#missed}

پتے کے صفحے پر پچھلے ایک گھنٹے، ایک دن یا سات دن کے لیے **رہ جانے والی خبریں بھیجیں** چنیں۔ کوئی ایک پیغام بھی دوبارہ بھیج سکتے ہیں۔

## خفیہ کلید بدلیں {#secret}

**نئی خفیہ کلید** ایک اور بناتی ہے۔ ایک دن تک ہم دونوں سے دستخط کرتے ہیں، تاکہ بدلتے وقت کوئی بھی چل جائے۔
