---
title: "Crie e cuide de uma chave"
sidebar_label: "Chaves"
description: "Crie uma chave da API do Tilawah só com as permissões de que precisa, veja-a de novo até dez minutos após entrar, renove-a sem interrupção ou revogue-a."
sidebar_position: 1
topics: [api, keys, security]
---

Uma chave age em seu nome, então dê a ela o mínimo necessário.

## Criar um {#make}

Abra **Configurações**, depois **Conexões**, depois **Chaves**. Escolha um nome que você reconheça daqui a um ano, o que ela pode fazer e quando termina: depois de 30 dias, 90 dias ou um ano.

| Ela pode | Permissão |
|---|---|
| Ler sessões e horários livres | `sessions:read` |
| Ler hifz e revisão | `hifz:read` |
| Ler tarefas e notas do professor | `homework:read` |
| Pedir e mudar sessões | `sessions:write` |
| Marcar tarefas como feitas | `homework:write` |
| Cancelar sessões | `sessions:delete` |

Cancelar fica desligado, a menos que você marque.

## Veja-a de novo {#show}

Uma chave pode ser mostrada por **dez minutos depois de você entrar**. Passado isso, entre de novo e escolha **Mostrar**. Com a verificação em duas etapas ligada, um código novo também é pedido.

## Mantenha-a segura {#safe}

O lugar dela é um servidor ou um gerenciador de senhas, nunca uma página web, um app ou um repositório público. Quem a tiver pode fazer o que ela pode fazer.

## Renove-a {#renew}

**Renovar** dá a você uma chave nova com o mesmo nome e as mesmas permissões. A antiga funciona por mais um dia, o que dá tempo de trocá-la.

## Pare-o {#revoke}

**Revogar** encerra uma chave na hora. Se uma vazou, revogue primeiro e procure a causa depois. A lista mostra quando cada uma foi usada pela última vez.

## Confira o que uma chave pode fazer {#check}

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/token" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

A resposta traz as permissões da chave e a data em que termina.
