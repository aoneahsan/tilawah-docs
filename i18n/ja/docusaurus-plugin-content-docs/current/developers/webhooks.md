---
title: "Webhooks"
title_meta: "Webhook：自分のシステムへのお知らせ"
description: "セッションの予約、宿題、範囲の合格を、Tilawahからご自分のシステムへ知らせます。どのメッセージも本当に私たちからのものか、確かめる方法も説明します。"
sidebar_position: 3
topics: [webhooks, events, security]
---

アドレスを教えてください。何か起きると、そこへ小さなJSONメッセージを送ります。何度も聞きに来る必要はありません。

## アドレスを追加する {#add}

1. **設定**、**連携**、**Webhook**の順に開き、**アドレスを追加**を選びます。
2. `https`で始まる完全なアドレスを書きます。インターネットから届く必要があります。
3. 知らせてほしいことにチェックを付けます。
4. **署名シークレット**を開き、サーバーにコピーします。
5. **テストを送る**を選び、同じページで答えを見ます。

## 送る内容 {#events}

| `type` | いつ |
|---|---|
| `session.booked` | 双方がセッションに合意した |
| `session.moved` | 予約済みのセッションの時間が変わった |
| `session.cancelled` | 予約済みのセッションがなくなった |
| `homework.set` | 先生が宿題を出した |
| `homework.handed_in` | 宿題が完了した |
| `portion.passed` | 先生が範囲を聞き、もう一度のところがなかった |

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

メッセージに入るのはID、時刻、箇所だけで、名前やノートは決して入りません。それ以外は[API](./api/index.md)で読んでください。

## 私たちからのものか確かめる {#verify}

どのメッセージにも、[Standard Webhooks](https://www.standardwebhooks.com/)の形式で3つのヘッダーが付いています。

| ヘッダー | 内容 |
|---|---|
| `webhook-id` | イベントのID。再送しても同じです |
| `webhook-timestamp` | 送った時刻（秒） |
| `webhook-signature` | 1つ以上の署名。空白で区切ります |

シークレットで`id.timestamp.body`に署名し、比べてください。bodyは、JSONパーサーが触れる前の、届いたままのものを使います。5分より古いものは受け付けないでください。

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

## すばやく答える {#answer}

10秒以内に`2xx`を返し、処理はそのあとで行ってください。リダイレクトには従いません。同じメッセージが2回届くことがあるので、処理した`webhook-id`を覚えておいてください。

答えがないときは、5秒、5分、30分、2時間、5時間、10時間、さらに10時間後に送り直します。全部で8回です。5日間失敗が続いたアドレスはオフになり、メールでお知らせします。`410`を返すと、すぐにオフになります。

## 取りこぼしを補う {#missed}

アドレスのページで**届かなかった分を送る**を選ぶと、直近の1時間、1日、7日分を送り直せます。メッセージを1つだけ送り直すこともできます。

## シークレットを替える {#secret}

**新しいシークレット**で、もう1つ作ります。1日の間は両方で署名するので、入れ替えている間もどちらかが通ります。
