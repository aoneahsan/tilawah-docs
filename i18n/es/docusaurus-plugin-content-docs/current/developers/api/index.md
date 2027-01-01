---
slug: /developers/api
title: "Cómo funciona la API"
sidebar_label: "La API en general"
description: "La dirección, los permisos, las páginas, los reintentos seguros, los límites y los errores que comparten todos los recursos de la API de Tilawah. Léelo antes de empezar."
sidebar_position: 2
topics: [api, errors, limits]
---

Todas las llamadas van a una sola dirección:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

Envía tu clave como `Authorization: Bearer <key>`. Lo que envías y lo que recibes es JSON. Las horas van en UTC y los días se escriben `2027-01-07`.

## Páginas de resultados {#pages}

Una lista devuelve 20 cada vez. Pide hasta 50 con `limit`. Mientras haya más, `meta.next_cursor` tiene un valor; envíalo como `cursor` con los mismos filtros y para cuando sea `null`.

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## Reintenta sin hacerlo dos veces {#retry}

Al pedir una sesión, envía el encabezado `Idempotency-Key` con cualquier texto único. Si se corta la conexión y envías la misma solicitud con la misma clave antes de 24 horas, recibes la primera respuesta con `Idempotent-Replayed: true` y no se reserva una segunda sesión. La misma clave con otro contenido se rechaza con `409`.

## Límites {#limits}

120 solicitudes por minuto para cada clave o asistente conectado. Además, un número al día para cada cuenta, que depende del plan:

| | Gratis | Pro | Team |
|---|---|---|---|
| Solicitudes al día | 1,000 | 10,000 | 50,000 |
| Claves | 5 | 10 | 20 |
| Direcciones de webhook | 3 | 10 | 20 |
| Asistentes conectados | 5 | 10 | 20 |

El día empieza a medianoche UTC. Por encima de un límite recibes `429` con el encabezado `Retry-After` en segundos. Tus páginas de Tilawah siguen como siempre. **Conexiones** muestra la cuenta de hoy.

## Cuando algo sale mal {#errors}

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the sessions:write permission.",
    "details": { "scope": "sessions:write" },
    "correlation_id": "req_95bcb2d49c4516f0"
  }
}
```

Decide por `code`. El `message` es para una persona y puede cambiar. Guarda el `correlation_id`; con él encontramos tu solicitud.

| Estado | `code` | Qué hacer |
|---|---|---|
| 400 | `invalid_request` | Corrige el campo que nombra el mensaje |
| 401 | `invalid_token` | La clave está mal, terminó o fue revocada. Crea otra |
| 403 | `scope_required` | A la clave le falta este permiso |
| 403 | `plan_limit` | El plan no tiene espacio para eso |
| 404 | `not_found` | No existe o no es tuyo |
| 409 | `conflict` | Otra persona tomó la hora, o la clave ya se usó para otra cosa |
| 413 | `payload_too_large` | Envía menos |
| 429 | `rate_limited` | Espera lo que diga `Retry-After` |
| 500 | `internal` | Inténtalo más tarde y avísanos si sigue igual |

## Cambios en la API {#versions}

`v1` está en la dirección. Podemos agregarle un campo o un recurso, así que ignora lo que no conozcas. Lo que rompería un programa recibe una versión nueva. [Novedades](/whats-new) recoge cada cambio.
