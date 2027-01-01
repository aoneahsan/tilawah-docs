---
slug: /developers
title: "Connectez vos propres outils"
sidebar_label: "Vue d’ensemble"
sidebar_position: 0
description: "Ce que permettent l’API, les webhooks et la connexion aux assistants de Tilawah, ce qu’ils ne montrent jamais, et une première requête à faire en deux minutes."
topics: [api, developers]
---

Une mosquée qui veut ses horaires sur un écran dans la salle. Un parent qui demande à Claude ce qui est prévu cette semaine. Une école qui tient les présences dans son propre système. Chacun a besoin d’une petite ouverture sur un compte Tilawah, et c’est ce que sont ces trois choses.

| Vous voulez | Utilisez |
|---|---|
| Poser des questions dans Claude, ChatGPT, Claude Code ou Cursor | [Un assistant](./assistants.md) |
| Lire ou changer des choses depuis un programme | [L’API](./api/index.md) avec [une clé](./keys.md) |
| Savoir quand quelque chose se passe | [Les webhooks](./webhooks.md) |
| Voir les séances dans un agenda | [Le lien d’agenda](../account/calendar.md) |

Toute personne qui a un compte peut s’en servir, avec toutes les formules.

## Votre première requête {#first}

1. Dans Tilawah, ouvrez **Paramètres**, puis **Connexions**, puis **Clés**, et choisissez **Créer une clé**.
2. Nommez-la, cochez **Séances** dans ce qu’elle peut lire, et copiez la clé.
3. Mettez-la dans votre terminal et demandez vos prochaines séances :

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

Vous recevez jusqu’à cinq séances, la plus proche d’abord :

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

Les noms sont inventés, et quelques champs ont été retirés.

## Ce qu’aucun d’eux ne voit {#never}

Les messages, les enregistrements, les liens de réunion, les paiements, les adresses e-mail, les notes qu’un enseignant n’a pas envoyées et la raison d’un refus. Aucune clé ne peut y avoir accès.

Une clé voit ce que voit son titulaire : le suivi d’un apprenant et celui de ses enfants, ou les apprenants d’un enseignant. Le texte du Coran n’est pas dans l’API. Les passages sont donnés en chiffres, comme `67:1-5`.

## Pour les machines {#machines}

L’API se décrit elle-même en [OpenAPI 3.1](pathname:///openapi.json), et en texte brut sous `/v1/openapi.md`, à côté. Ce site a un [llms.txt](pathname:///llms.txt).
