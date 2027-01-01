---
title: "Conecta Claude, ChatGPT, Claude Code o Cursor"
title_meta: "Conecta Claude, ChatGPT o Cursor"
sidebar_label: "Asistentes de IA"
description: "Deja que un asistente de IA consulte tus lecciones, tareas y repaso, elige qué puede hacer y detenlo cuando quieras. Una misma dirección sirve para los cuatro."
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

Pregunta "¿cuál es mi Sabaq de esta semana?" o "mueve la sesión del jueves" donde ya preguntas otras cosas. La conexión es un servidor MCP remoto, y esta es su dirección:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## Conéctalo {#connect}

**Claude**

1. Abre **Settings** (Configuración) y luego **Connectors** (Conectores).
2. Elige **Add custom connector** (Agregar conector personalizado) y pega la dirección.
3. Inicia sesión en Tilawah y elige qué puede ver.

**ChatGPT**

1. Abre **Settings** (Configuración) y luego **Connectors** (Conectores).
2. Crea un conector y pega la dirección.
3. Inicia sesión en Tilawah y elige qué puede ver.

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

Luego abre Claude Code, escribe `/mcp` e inicia sesión.

**Cursor**

Abre **Settings** y luego **MCP**, agrega un servidor y pega la dirección.

Estos menús son de otras empresas y cambian de nombre. Si no encuentras alguno, busca "custom connector" en su ayuda.

## Qué puede hacer {#tools}

| Herramientas | Para qué |
|---|---|
| `list_sessions`, `get_sessions` | Tus sesiones |
| `create_sessions`, `update_sessions` | Pedir una, u otra hora |
| `prepare_delete_sessions` | Preparar una cancelación para que tú la confirmes |
| `list_open_times` | Horas libres con tus docentes |
| `list_homework`, `get_homework`, `update_homework` | Tareas, y marcarlas como hechas |
| `list_teacher_notes`, `get_teacher_notes` | Notas después de una lección |
| `list_revision`, `get_revision` | Qué toca y cuándo |
| `list_recitations`, `get_recitations` | Lo que escuchó tu docente |

Solo recibe las herramientas de lo que marcaste.

## Tú confirmas una cancelación {#confirm}

Un asistente no puede cancelar una lección por su cuenta. Te da un enlace a una página de Tilawah que muestra la sesión, y no pasa nada hasta que digas que sí allí. El enlace dura diez minutos y sirve una vez.

## Qué no puede hacer {#never}

No puede recitar, enseñar ni decir si una recitación estuvo bien. Nunca ve tus mensajes, grabaciones o pagos. Lo que sí lee va a la empresa que lo ofrece, según la privacidad de esa empresa, así que piénsalo antes de conectar el registro de un hijo.

## Detenlo {#stop}

Abre **Configuración**, luego **Conexiones**, y elige **Desconectar**. Pierde el acceso al instante.
