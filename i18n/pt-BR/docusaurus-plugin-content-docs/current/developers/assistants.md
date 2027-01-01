---
title: "Conecte Claude, ChatGPT, Claude Code ou Cursor"
title_meta: "Conecte Claude, ChatGPT ou Cursor"
sidebar_label: "Assistentes de IA"
description: "Deixe um assistente de IA ver suas aulas, tarefas e revisão, escolha o que ele pode fazer e pare-o quando quiser. Um só endereço serve para os quatro."
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

Pergunte "qual é meu Sabaq desta semana?" ou "mude a sessão de quinta" onde você já pergunta outras coisas. A conexão é um servidor MCP remoto, e este é o endereço:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## Conecte-o {#connect}

**Claude**

1. Abra **Settings** (Configurações), depois **Connectors** (Conectores).
2. Escolha **Add custom connector** (Adicionar conector personalizado) e cole o endereço.
3. Entre no Tilawah e escolha o que ele pode ver.

**ChatGPT**

1. Abra **Settings** (Configurações), depois **Connectors** (Conectores).
2. Crie um conector e cole o endereço.
3. Entre no Tilawah e escolha o que ele pode ver.

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

Depois abra o Claude Code, digite `/mcp` e entre.

**Cursor**

Abra **Settings**, depois **MCP**, adicione um servidor e cole o endereço.

Esses menus são de outras empresas e mudam de nome. Se não encontrar algum, procure "custom connector" na ajuda delas.

## O que ele pode fazer {#tools}

| Ferramentas | Para quê |
|---|---|
| `list_sessions`, `get_sessions` | Suas sessões |
| `create_sessions`, `update_sessions` | Pedir uma, ou outro horário |
| `prepare_delete_sessions` | Preparar um cancelamento para você confirmar |
| `list_open_times` | Horários livres com seus professores |
| `list_homework`, `get_homework`, `update_homework` | Tarefas, e marcá-las como feitas |
| `list_teacher_notes`, `get_teacher_notes` | Notas depois de uma aula |
| `list_revision`, `get_revision` | O que há para revisar e quando |
| `list_recitations`, `get_recitations` | O que seu professor ouviu |

Ele recebe só as ferramentas do que você marcou.

## Você confirma um cancelamento {#confirm}

Um assistente não pode cancelar uma aula sozinho. Ele dá a você um link para uma página do Tilawah que mostra a sessão, e nada acontece até você dizer sim ali. O link dura dez minutos e vale uma vez.

## O que ele não pode fazer {#never}

Ele não pode recitar, ensinar nem dizer se uma recitação estava certa. Nunca vê suas mensagens, gravações ou pagamentos. O que ele lê vai para a empresa que o oferece, sob os termos de privacidade dela, então pense nisso antes de conectar o registro de uma criança.

## Pare-o {#stop}

Abra **Configurações**, depois **Conexões**, e escolha **Desconectar**. Ele perde o acesso na hora.
