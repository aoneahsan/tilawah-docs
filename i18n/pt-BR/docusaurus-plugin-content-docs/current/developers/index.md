---
slug: /developers
title: "Conecte suas próprias ferramentas"
sidebar_label: "Visão geral"
sidebar_position: 0
description: "O que a API, os webhooks e a conexão para assistentes do Tilawah podem fazer, o que nunca mostram e um primeiro pedido que você mesmo faz em dois minutos."
topics: [api, developers]
---

Uma mesquita que quer seus horários em uma tela no salão. Um responsável que pergunta ao Claude o que há para esta semana. Uma escola que guarda a presença no próprio sistema. Cada um precisa de uma pequena abertura em uma conta do Tilawah, e é isso que estas três coisas são.

| Você quer | Use |
|---|---|
| Fazer perguntas no Claude, ChatGPT, Claude Code ou Cursor | [Um assistente](./assistants.md) |
| Ler ou alterar coisas a partir de um programa | [A API](./api/index.md) com [uma chave](./keys.md) |
| Saber quando algo acontece | [Webhooks](./webhooks.md) |
| Ver as sessões em uma agenda | [O link da agenda](../account/calendar.md) |

Qualquer pessoa com uma conta pode usá-las, em todos os planos.

## Seu primeiro pedido {#first}

1. No Tilawah, abra **Configurações**, depois **Conexões**, depois **Chaves**, e escolha **Criar uma chave**.
2. Dê um nome a ela, marque **Sessões** no que pode ler e copie a chave.
3. Coloque-a no seu terminal e peça suas próximas sessões:

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

Você recebe até cinco sessões, da mais próxima em diante:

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

Os nomes aqui são inventados, e alguns campos ficaram de fora.

## O que nenhuma delas vê {#never}

Mensagens, gravações, links de reunião, pagamentos, endereços de e-mail, as notas que um professor não enviou e o motivo de uma sessão ter sido recusada. Nenhuma chave pode ter acesso a isso.

Uma chave vê o que o dono dela vê: o registro do próprio aluno e dos filhos, ou os alunos de um professor. O texto do Alcorão não está na API. As passagens são dadas em números, como `67:1-5`.

## Para máquinas {#machines}

A API descreve a si mesma em [OpenAPI 3.1](pathname:///openapi.json), e em texto simples em `/v1/openapi.md`, ao lado. Este site tem um [llms.txt](pathname:///llms.txt).
