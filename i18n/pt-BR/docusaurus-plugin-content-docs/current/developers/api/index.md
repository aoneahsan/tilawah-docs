---
slug: /developers/api
title: "Como a API funciona"
sidebar_label: "Noções da API"
description: "O endereço, as permissões, as páginas, as novas tentativas seguras, os limites e os erros comuns a todos os recursos da API do Tilawah. Leia antes de começar."
sidebar_position: 2
topics: [api, errors, limits]
---

Toda chamada vai para um só endereço:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

Envie sua chave como `Authorization: Bearer <key>`. O que você envia e recebe é JSON. Os horários são em UTC, e os dias se escrevem `2027-01-07`.

## Páginas de resultados {#pages}

Uma lista devolve 20 por vez. Peça até 50 com `limit`. Enquanto houver mais, `meta.next_cursor` traz um valor; envie-o de volta como `cursor` com os mesmos filtros e pare quando for `null`.

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## Tente de novo sem fazer duas vezes {#retry}

Ao pedir uma sessão, envie o cabeçalho `Idempotency-Key` com qualquer texto único. Se a conexão cair e você enviar o mesmo pedido com a mesma chave em até 24 horas, recebe a primeira resposta com `Idempotent-Replayed: true` e nenhuma segunda sessão é reservada. A mesma chave com outro conteúdo é recusada com `409`.

## Limites {#limits}

120 pedidos por minuto para cada chave ou assistente conectado. Além disso, um número por dia para cada conta, que depende do plano:

| | Grátis | Pro | Team |
|---|---|---|---|
| Pedidos por dia | 1,000 | 10,000 | 50,000 |
| Chaves | 5 | 10 | 20 |
| Endereços de webhook | 3 | 10 | 20 |
| Assistentes conectados | 5 | 10 | 20 |

O dia começa à meia-noite UTC. Acima de um limite você recebe `429` com o cabeçalho `Retry-After` em segundos. Suas páginas do Tilawah seguem normalmente. **Conexões** mostra a contagem de hoje.

## Quando algo dá errado {#errors}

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

Decida por `code`. O `message` é para uma pessoa e pode mudar de redação. Guarde o `correlation_id`; com ele encontramos seu pedido.

| Status | `code` | O que fazer |
|---|---|---|
| 400 | `invalid_request` | Corrija o campo citado na mensagem |
| 401 | `invalid_token` | A chave está errada, venceu ou foi revogada. Crie outra |
| 403 | `scope_required` | Falta esta permissão na chave |
| 403 | `plan_limit` | O plano não tem espaço para isso |
| 404 | `not_found` | Não existe ou não é seu |
| 409 | `conflict` | O horário foi ocupado, ou a chave já foi usada para outra coisa |
| 413 | `payload_too_large` | Envie menos |
| 429 | `rate_limited` | Espere o que diz `Retry-After` |
| 500 | `internal` | Tente mais tarde e nos avise se continuar |

## Mudanças na API {#versions}

`v1` está no endereço. Podemos acrescentar um campo ou um recurso, então ignore o que não conhece. O que quebraria um programa ganha uma versão nova. [Novidades](/whats-new) traz cada mudança.
