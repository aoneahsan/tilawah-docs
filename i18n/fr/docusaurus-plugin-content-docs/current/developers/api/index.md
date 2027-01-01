---
slug: /developers/api
title: "Comment marche l’API"
sidebar_label: "Les bases de l’API"
description: "L’adresse, les autorisations, la pagination, les nouvelles tentatives sans risque, les limites et les erreurs communes à toute l’API de Tilawah. À lire avant de commencer."
sidebar_position: 2
topics: [api, errors, limits]
---

Chaque appel va à une seule adresse :

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

Envoyez votre clé sous la forme `Authorization: Bearer <key>`. Les corps et les réponses sont en JSON. Les heures sont en UTC et les jours s’écrivent `2027-01-07`.

## Pages de résultats {#pages}

Une liste en renvoie 20 à la fois. Demandez-en jusqu’à 50 avec `limit`. Tant qu’il en reste, `meta.next_cursor` contient une valeur ; renvoyez-la dans `cursor` avec les mêmes filtres, et arrêtez-vous quand elle vaut `null`.

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## Réessayer sans le faire deux fois {#retry}

Quand vous demandez une séance, envoyez un en-tête `Idempotency-Key` avec n’importe quel texte unique. Si la connexion tombe et que vous renvoyez la même demande avec la même clé dans les 24 heures, vous recevez la première réponse avec `Idempotent-Replayed: true`, et aucune seconde séance n’est réservée. La même clé avec un autre corps est refusée avec `409`.

## Limites {#limits}

120 requêtes par minute pour chaque clé ou assistant connecté. En plus, un nombre par jour pour chaque compte, selon la formule :

| | Gratuit | Pro | Team |
|---|---|---|---|
| Requêtes par jour | 1,000 | 10,000 | 50,000 |
| Clés | 5 | 10 | 20 |
| Adresses de webhook | 3 | 10 | 20 |
| Assistants connectés | 5 | 10 | 20 |

La journée commence à minuit UTC. Au-delà d’une limite, vous recevez `429` avec un en-tête `Retry-After` en secondes. Vos pages Tilawah continuent normalement. **Connexions** montre le compte du jour.

## Quand quelque chose échoue {#errors}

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

Décidez d’après `code`. Le `message` est pour une personne et peut être reformulé. Gardez le `correlation_id` ; avec lui, nous retrouvons votre requête.

| Statut | `code` | Que faire |
|---|---|---|
| 400 | `invalid_request` | Corrigez le champ nommé dans le message |
| 401 | `invalid_token` | La clé est fausse, terminée ou révoquée. Créez-en une autre |
| 403 | `scope_required` | Il manque cette autorisation à la clé |
| 403 | `plan_limit` | La formule n’a pas la place |
| 404 | `not_found` | Cela n’existe pas, ou n’est pas à vous |
| 409 | `conflict` | L’heure a été prise, ou la clé a déjà servi à autre chose |
| 413 | `payload_too_large` | Envoyez moins |
| 429 | `rate_limited` | Attendez la durée de `Retry-After` |
| 500 | `internal` | Réessayez plus tard, et dites-le-nous si cela dure |

## Les changements de l’API {#versions}

`v1` est dans l’adresse. Nous pouvons y ajouter un champ ou une ressource : ignorez donc ce que vous ne connaissez pas. Ce qui casserait un programme reçoit une nouvelle version. [Nouveautés](/whats-new) annonce chaque changement.
