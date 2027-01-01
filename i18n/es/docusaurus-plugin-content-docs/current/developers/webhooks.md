---
title: "Webhooks"
title_meta: "Webhooks: mensajes a tu propio sistema"
description: "Haz que Tilawah avise a tu sistema cuando se reserva una sesión, se pone una tarea o queda firme una porción, y comprueba que cada mensaje es nuestro."
sidebar_position: 3
topics: [webhooks, events, security]
---

Danos una dirección y, cuando algo suceda, le enviamos un pequeño mensaje JSON. No tienes que preguntar una y otra vez.

## Agrega una dirección {#add}

1. Abre **Configuración**, luego **Conexiones**, luego **Webhooks**, y elige **Agregar una dirección**.
2. Escribe una dirección completa que empiece con `https`. Tiene que poder alcanzarse desde internet.
3. Marca de qué debe enterarse.
4. Abre su **Secreto de firma** y cópialo en tu servidor.
5. Elige **Enviar una prueba** y mira la respuesta en la misma página.

## Qué enviamos {#events}

| `type` | Cuándo |
|---|---|
| `session.booked` | Las dos partes acordaron una sesión |
| `session.moved` | Una sesión reservada tiene otra hora |
| `session.cancelled` | Una sesión reservada se cancela |
| `homework.set` | Un docente puso una tarea |
| `homework.handed_in` | Una tarea está hecha |
| `portion.passed` | Un docente escuchó una porción sin nada por repetir |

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

Un mensaje lleva identificadores, horas y pasajes, nunca un nombre ni una nota. Pide lo demás a [la API](./api/index.md).

## Comprueba que viene de nosotros {#verify}

Cada mensaje tiene tres encabezados, en el formato de [Standard Webhooks](https://www.standardwebhooks.com/):

| Encabezado | Contiene |
|---|---|
| `webhook-id` | El identificador del evento. Es el mismo en cada intento |
| `webhook-timestamp` | Cuándo se envió, en segundos |
| `webhook-signature` | Una o más firmas, separadas por espacios |

Firma `id.timestamp.body` con tu secreto y compara. Usa el cuerpo exactamente como llegó, antes de que lo toque un lector de JSON, y rechaza lo que tenga más de cinco minutos.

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

## Responde rápido {#answer}

Responde con cualquier `2xx` en menos de diez segundos y después haz tu trabajo. No seguimos redirecciones. El mismo mensaje puede llegar dos veces, así que recuerda cada `webhook-id` que ya atendiste.

Si no respondes, lo intentamos de nuevo después de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas y 10 horas más. Son ocho intentos en total. Una dirección que falla durante cinco días se desactiva y te enviamos un correo. Responder `410` la desactiva al instante.

## Ponte al día {#missed}

En la página de la dirección, elige **Enviar lo que se perdió** de la última hora, el último día o los últimos siete. También puedes enviar de nuevo un solo mensaje.

## Cambia el secreto {#secret}

**Secreto nuevo** crea otro. Durante un día firmamos con los dos, así que ambos sirven mientras haces el cambio.
