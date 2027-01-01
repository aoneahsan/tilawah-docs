---
title: "Webhooks"
title_meta: "Webhooks: رسائل إلى نظامك"
description: "اجعل Tilawah يخبر نظامك حين تُحجز جلسة أو يُعطى واجب أو يُجتاز مقطع، وتأكد أن كل رسالة منا حقًا."
sidebar_position: 3
topics: [webhooks, events, security]
---

أعطنا عنوانًا، وحين يحدث شيء نرسل إليه رسالة JSON صغيرة. ولا حاجة إلى السؤال مرة بعد مرة.

## إضافة عنوان {#add}

1. من **الإعدادات** ثم **الاتصالات** ثم **Webhooks** يُختار **إضافة عنوان**.
2. كتابة عنوان كامل يبدأ بكلمة `https`. ويجب أن يمكن الوصول إليه من الإنترنت.
3. تحديد ما ينبغي أن يُبلَّغ به.
4. فتح **سر التوقيع** الخاص به ونسخه إلى خادمك.
5. اختيار **إرسال اختبار** والنظر إلى الرد في الصفحة نفسها.

## ما الذي نرسله {#events}

| `type` | متى |
|---|---|
| `session.booked` | اتفق الطرفان على جلسة |
| `session.moved` | صار لجلسة محجوزة وقت جديد |
| `session.cancelled` | أُلغيت جلسة محجوزة |
| `homework.set` | أعطى معلّم واجبًا |
| `homework.handed_in` | أُنجز الواجب |
| `portion.passed` | استمع معلّم إلى مقطع ولا شيء فيه يُعاد |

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

تحمل الرسالة معرّفات وأوقاتًا ومواضع، ولا تحمل اسمًا ولا ملاحظة أبدًا. والبقية تُطلب من [API](./api/index.md).

## التأكد أنها منا {#verify}

في كل رسالة ثلاث ترويسات بصيغة [Standard Webhooks](https://www.standardwebhooks.com/):

| الترويسة | يحمل |
|---|---|
| `webhook-id` | معرّف الحدث. ويبقى نفسه في كل محاولة |
| `webhook-timestamp` | وقت الإرسال بالثواني |
| `webhook-signature` | توقيع أو أكثر، بينها مسافات |

وقّع `id.timestamp.body` بسرّك وقارن. استخدم المحتوى كما وصل تمامًا، قبل أن يلمسه أي محلّل JSON، وارفض كل ما مضى عليه أكثر من خمس دقائق.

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

## الرد بسرعة {#answer}

يُرَد بأي `2xx` خلال عشر ثوانٍ ثم يُنجز العمل. ولا نتبع إعادة التوجيه. وقد تصل الرسالة نفسها مرتين، فليُحفظ كل `webhook-id` عولج.

إن لم يصل رد نحاول من جديد بعد 5 ثوانٍ، و5 دقائق، و30 دقيقة، وساعتين، و5 ساعات، و10 ساعات، ثم 10 ساعات أخرى. وهي ثماني محاولات في المجموع. والعنوان الذي يفشل خمسة أيام يُوقَف ونراسلك. والرد بالرمز `410` يوقفه فورًا.

## استدراك ما فات {#missed}

في صفحة العنوان يُختار **إرسال ما فات** لآخر ساعة أو يوم أو سبعة أيام. ويمكن أيضًا إعادة إرسال أي رسالة وحدها.

## تغيير السر {#secret}

يُنشئ **سر جديد** سرًا آخر. ونوقّع بالاثنين يومًا واحدًا، فيُقبل أي منهما أثناء الاستبدال.
