---
title: "Webhooks"
title_meta: "Webhooks: mensagens para o seu próprio sistema"
description: "Faça o Tilawah avisar seu sistema quando uma sessão é reservada, uma tarefa é passada ou um trecho fica firme, e confira que cada mensagem é mesmo nossa."
sidebar_position: 3
topics: [webhooks, events, security]
---

Dê-nos um endereço e, quando algo acontecer, enviamos uma pequena mensagem JSON para ele. Você não precisa ficar perguntando.

## Adicione um endereço {#add}

1. Abra **Configurações**, depois **Conexões**, depois **Webhooks**, e escolha **Adicionar um endereço**.
2. Escreva um endereço completo que comece com `https`. Ele precisa ser alcançável pela internet.
3. Marque do que ele deve ficar sabendo.
4. Abra o **Segredo de assinatura** dele e copie-o para o seu servidor.
5. Escolha **Enviar um teste** e veja a resposta na mesma página.

## O que enviamos {#events}

| `type` | Quando |
|---|---|
| `session.booked` | Os dois lados combinaram uma sessão |
| `session.moved` | Uma sessão reservada tem novo horário |
| `session.cancelled` | Uma sessão reservada foi cancelada |
| `homework.set` | Um professor passou uma tarefa |
| `homework.handed_in` | Uma tarefa está feita |
| `portion.passed` | Um professor ouviu um trecho sem nada a repetir |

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

Uma mensagem leva identificadores, horários e passagens, nunca um nome nem uma nota. Peça o resto à [API](./api/index.md).

## Confira que veio de nós {#verify}

Cada mensagem tem três cabeçalhos, no formato [Standard Webhooks](https://www.standardwebhooks.com/):

| Cabeçalho | Contém |
|---|---|
| `webhook-id` | O identificador do evento. É o mesmo em cada tentativa |
| `webhook-timestamp` | Quando foi enviada, em segundos |
| `webhook-signature` | Uma ou mais assinaturas, separadas por espaços |

Assine `id.timestamp.body` com o seu segredo e compare. Use o corpo exatamente como chegou, antes que qualquer leitor de JSON toque nele, e recuse o que tiver mais de cinco minutos.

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

## Responda rápido {#answer}

Responda com qualquer `2xx` em até dez segundos e depois faça seu trabalho. Não seguimos redirecionamentos. A mesma mensagem pode chegar duas vezes, então lembre cada `webhook-id` que já tratou.

Se você não responder, tentamos de novo após 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas e mais 10 horas. São oito tentativas ao todo. Um endereço que falha por cinco dias é desligado e avisamos você por e-mail. Responder `410` o desliga na hora.

## Ponha-se em dia {#missed}

Na página do endereço, escolha **Enviar o que se perdeu** da última hora, do último dia ou dos últimos sete. Você também pode reenviar uma única mensagem.

## Troque o segredo {#secret}

**Novo segredo** cria outro. Por um dia assinamos com os dois, então qualquer um é aceito enquanto você troca.
