---
title: "Webhooks"
title_meta: "Webhook：发给你自己系统的消息"
description: "课时预约成功、布置作业或段落通过时，让 Tilawah 通知你自己的系统，并核验每条消息确实来自我们。"
sidebar_position: 3
topics: [webhooks, events, security]
---

给我们一个地址，有事发生时，我们就往那里发一条简短的 JSON 消息。你不用一直来问。

## 添加地址 {#add}

1. 打开**设置**，再到**连接**，再到 **Webhook**，选择**添加地址**。
2. 写下以 `https` 开头的完整地址。它必须能从互联网访问。
3. 勾选它要接收哪些消息。
4. 打开它的**签名密钥**，复制到你的服务器。
5. 选择**发送测试**，在同一页查看回应。

## 我们发送什么 {#events}

| `type` | 什么时候 |
|---|---|
| `session.booked` | 双方都同意了一次课时 |
| `session.moved` | 已预约的课时改了时间 |
| `session.cancelled` | 已预约的课时取消了 |
| `homework.set` | 老师布置了作业 |
| `homework.handed_in` | 作业完成了 |
| `portion.passed` | 老师听了一段，没有需重背的 |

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

消息里有编号、时间和段落位置，从不包含名字或笔记。其余的请向 [API](./api/index.md) 查询。

## 核验是否来自我们 {#verify}

每条消息都带有三个请求头，采用 [Standard Webhooks](https://www.standardwebhooks.com/) 格式：

| 请求头 | 内容 |
|---|---|
| `webhook-id` | 事件的编号。每次重试都不变 |
| `webhook-timestamp` | 发送时间，以秒计 |
| `webhook-signature` | 一个或多个签名，用空格隔开 |

用你的签名密钥对 `id.timestamp.body` 签名，然后比较。正文要用收到时的原样，在任何 JSON 解析器碰到它之前；超过五分钟的一律拒绝。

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

## 尽快回应 {#answer}

请在十秒内返回任意 `2xx`，再去做你的事。我们不跟随重定向。同一条消息可能来两次，所以请记住处理过的每个 `webhook-id`。

如果你没有回应，我们会在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时和再过 10 小时后重试，一共八次。连续五天失败的地址会被关闭，我们会发邮件告诉你。返回 `410` 会让它立刻关闭。

## 补上错过的 {#missed}

在地址的页面上，选择**补发错过的消息**，范围可以是最近一小时、一天或七天。任何一条消息也可以单独重发。

## 更换签名密钥 {#secret}

**新签名密钥**会再生成一个。一天之内，我们用两个密钥同时签名，替换期间哪个都有效。
