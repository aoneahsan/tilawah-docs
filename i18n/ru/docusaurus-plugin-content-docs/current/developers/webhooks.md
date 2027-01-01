---
title: "Webhooks"
title_meta: "Вебхуки: сообщения вашей собственной системе"
description: "Пусть Tilawah сообщает вашей системе о назначенном занятии, новом задании или сданной части, а вы проверяйте, что каждое сообщение правда от нас."
sidebar_position: 3
topics: [webhooks, events, security]
---

Дайте нам адрес, и когда что-то случится, мы отправим туда небольшое сообщение JSON. Спрашивать снова и снова не придётся.

## Добавить адрес {#add}

1. Откройте **Настройки**, затем **Подключения**, затем **Вебхуки**, и выберите **Добавить адрес**.
2. Напишите полный адрес, который начинается с `https`. Он должен быть доступен из интернета.
3. Отметьте, о чём ему сообщать.
4. Откройте его **Секрет подписи** и скопируйте на свой сервер.
5. Выберите **Отправить проверку** и посмотрите ответ на той же странице.

## Что мы отправляем {#events}

| `type` | Когда |
|---|---|
| `session.booked` | Обе стороны договорились о занятии |
| `session.moved` | У назначенного занятия новое время |
| `session.cancelled` | Назначенное занятие отменено |
| `homework.set` | Преподаватель задал домашнее задание |
| `homework.handed_in` | Задание сделано |
| `portion.passed` | Преподаватель выслушал часть, и повторять нечего |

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

В сообщении есть идентификаторы, время и отрывки, но никогда нет имён и заметок. Остальное спросите у [API](./api/index.md).

## Проверьте, что оно от нас {#verify}

В каждом сообщении три заголовка, в формате [Standard Webhooks](https://www.standardwebhooks.com/):

| Заголовок | Содержит |
|---|---|
| `webhook-id` | Идентификатор события. При каждой попытке он один и тот же |
| `webhook-timestamp` | Когда отправлено, в секундах |
| `webhook-signature` | Одна или несколько подписей через пробел |

Подпишите `id.timestamp.body` своим секретом и сравните. Берите тело ровно таким, каким оно пришло, до того как его тронет разбор JSON, и отклоняйте всё, что старше пяти минут.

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

## Отвечайте быстро {#answer}

Ответьте любым `2xx` в течение десяти секунд, потом делайте своё дело. По перенаправлениям мы не переходим. Одно сообщение может прийти дважды, поэтому запоминайте каждый обработанный `webhook-id`.

Если ответа нет, мы пробуем снова через 5 секунд, 5 минут, 30 минут, 2 часа, 5 часов, 10 часов и ещё через 10 часов. Всего восемь попыток. Адрес, который не отвечает пять дней, отключается, и мы пишем вам. Ответ `410` отключает его сразу.

## Наверстать {#missed}

На странице адреса выберите **Отправить пропущенное** за последний час, день или семь дней. Любое отдельное сообщение тоже можно отправить снова.

## Сменить секрет {#secret}

**Новый секрет** создаёт другой. Один день мы подписываем обоими, так что во время замены подойдёт любой.
