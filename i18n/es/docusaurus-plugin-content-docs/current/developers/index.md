---
slug: /developers
title: "Conecta tus propias herramientas"
sidebar_label: "Resumen"
sidebar_position: 0
description: "Qué pueden hacer la API, los webhooks y la conexión para asistentes de Tilawah, qué no muestran nunca y una primera solicitud que haces tú en dos minutos."
topics: [api, developers]
---

Una mezquita que quiere su horario en una pantalla de la sala. Una madre que le pregunta a Claude qué toca esta semana. Una escuela que lleva la asistencia en su propio sistema. Cada una necesita una pequeña entrada a una cuenta de Tilawah, y eso son estas tres cosas.

| Quieres | Usa |
|---|---|
| Hacer preguntas en Claude, ChatGPT, Claude Code o Cursor | [Un asistente](./assistants.md) |
| Leer o cambiar cosas desde un programa | [La API](./api/index.md) con [una clave](./keys.md) |
| Enterarte cuando algo sucede | [Webhooks](./webhooks.md) |
| Ver las sesiones en un calendario | [El enlace de calendario](../account/calendar.md) |

Cualquiera que tenga una cuenta puede usarlas, en todos los planes.

## Tu primera solicitud {#first}

1. En Tilawah, abre **Configuración**, luego **Conexiones**, luego **Claves**, y elige **Crear una clave**.
2. Ponle un nombre, marca **Sesiones** en lo que puede leer y copia la clave.
3. Ponla en tu terminal y pide tus próximas sesiones:

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

Recibes hasta cinco sesiones, la más cercana primero:

```json
{
  "data": [
    {
      "id": "0d6f5a1e-5f0f-4a53-9f0e-6b1f3a5c7d21",
      "my_part": "learner",
      "status": "booked",
      "starts_at": "2027-01-07T16:30:00+00:00",
      "ends_at": "2027-01-07T17:00:00+00:00",
      "kind": "weekly",
      "teacher_name": "Ustadha Example",
      "learner_name": "Maryam"
    }
  ],
  "meta": { "next_cursor": null, "limit": 5 }
}
```

Los nombres son inventados y faltan algunos campos.

## Lo que ninguna puede ver {#never}

Mensajes, grabaciones, enlaces de reunión, pagos, direcciones de correo, las notas que un docente no ha enviado y el motivo por el que se rechazó una sesión. Ninguna clave puede tener acceso a eso.

Una clave ve lo que ve su titular: el registro de un estudiante y el de sus hijos, o los estudiantes de un docente. El texto del Corán no está en la API. Los pasajes se dan con números, como `67:1-5`.

## Para máquinas {#machines}

La API se describe a sí misma en [OpenAPI 3.1](pathname:///openapi.json), y en texto sencillo en `/v1/openapi.md`, al lado. Este sitio tiene un [llms.txt](pathname:///llms.txt).
