---
title: "Webhooks"
title_meta: "वेबहुक: आपके अपने सिस्टम को संदेश"
description: "सत्र बुक हो, होमवर्क मिले या हिस्सा पास हो तो Tilawah आपके सिस्टम को बताए, और आप जाँच सकें कि हर संदेश सचमुच हमारा है।"
sidebar_position: 3
topics: [webhooks, events, security]
---

हमें एक पता दें, और कुछ होने पर हम वहाँ एक छोटा JSON संदेश भेजते हैं। बार-बार पूछने की ज़रूरत नहीं।

## पता जोड़ें {#add}

1. **सेटिंग्स** खोलें, फिर **कनेक्शन**, फिर **वेबहुक**, और **पता जोड़ें** चुनें।
2. `https` से शुरू होने वाला पूरा पता लिखें। वह इंटरनेट से खुलना चाहिए।
3. निशान लगाएँ कि उसे किन बातों की ख़बर चाहिए।
4. उसकी **हस्ताक्षर की गुप्त कुंजी** खोलें और अपने सर्वर पर कॉपी करें।
5. **जाँच भेजें** चुनें और उसी पेज पर जवाब देखें।

## हम क्या भेजते हैं {#events}

| `type` | कब |
|---|---|
| `session.booked` | दोनों पक्ष सत्र पर राज़ी हुए |
| `session.moved` | बुक किए सत्र का समय बदला |
| `session.cancelled` | बुक किया सत्र रद्द हुआ |
| `homework.set` | शिक्षक ने होमवर्क दिया |
| `homework.handed_in` | होमवर्क पूरा हुआ |
| `portion.passed` | शिक्षक ने हिस्सा सुना और दोहराने को कुछ नहीं |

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

संदेश में id, समय और आयतों की जगहें होती हैं, कोई नाम या नोट कभी नहीं। बाक़ी [API](./api/index.md) से माँगें।

## जाँचें कि वह हमसे आया है {#verify}

हर संदेश में [Standard Webhooks](https://www.standardwebhooks.com/) के रूप में तीन हेडर होते हैं:

| हेडर | उसमें क्या है |
|---|---|
| `webhook-id` | घटना की id। हर कोशिश में वही रहती है |
| `webhook-timestamp` | भेजने का समय, सेकंड में |
| `webhook-signature` | एक या ज़्यादा हस्ताक्षर, बीच में ख़ाली जगह के साथ |

अपनी गुप्त कुंजी से `id.timestamp.body` पर हस्ताक्षर बनाएँ और मिलाएँ। सामग्री ठीक वैसी लें जैसी आई थी, किसी JSON पार्सर के छूने से पहले, और पाँच मिनट से पुराना कुछ भी न मानें।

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

## जल्दी जवाब दें {#answer}

दस सेकंड के अंदर कोई भी `2xx` लौटाएँ, फिर अपना काम करें। हम रीडायरेक्ट के पीछे नहीं जाते। वही संदेश दो बार आ सकता है, इसलिए हर निपटाया हुआ `webhook-id` याद रखें।

जवाब न मिले तो हम 5 सेकंड, 5 मिनट, 30 मिनट, 2 घंटे, 5 घंटे, 10 घंटे और फिर 10 घंटे बाद कोशिश करते हैं। कुल आठ कोशिशें। जो पता पाँच दिन तक न चले वह बंद कर दिया जाता है और हम आपको ईमेल करते हैं। `410` लौटाने पर वह तुरंत बंद हो जाता है।

## जो छूटा वह पाएँ {#missed}

पते के पेज पर पिछले एक घंटे, एक दिन या सात दिन के लिए **छूटी ख़बरें भेजें** चुनें। कोई एक संदेश भी दोबारा भेज सकते हैं।

## गुप्त कुंजी बदलें {#secret}

**नई गुप्त कुंजी** एक और बनाती है। एक दिन तक हम दोनों से हस्ताक्षर करते हैं, ताकि बदलते समय कोई भी चल जाए।
