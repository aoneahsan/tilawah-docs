---
title: "Créer une clé et en prendre soin"
sidebar_label: "Clés"
description: "Créez une clé d’API Tilawah avec les seules autorisations utiles, revoyez-la dans les dix minutes après la connexion, renouvelez-la sans coupure ou révoquez-la."
sidebar_position: 1
topics: [api, keys, security]
---

Une clé agit à votre place : donnez-lui le moins possible.

## En créer un {#make}

Ouvrez **Paramètres**, puis **Connexions**, puis **Clés**. Choisissez un nom que vous reconnaîtrez dans un an, ce qu’elle peut faire et quand elle se termine : après 30 jours, 90 jours ou un an.

| Elle peut | Autorisation |
|---|---|
| Lire les séances et les heures libres | `sessions:read` |
| Lire le hifz et la révision | `hifz:read` |
| Lire les devoirs et les notes de l’enseignant | `homework:read` |
| Demander et déplacer des séances | `sessions:write` |
| Marquer un devoir fait | `homework:write` |
| Annuler des séances | `sessions:delete` |

L’annulation reste coupée si vous ne la cochez pas.

## La revoir {#show}

Une clé peut s’afficher pendant **dix minutes après votre connexion**. Plus tard, reconnectez-vous et choisissez **Afficher**. Avec la validation en deux étapes, un nouveau code est aussi demandé.

## La garder en sûreté {#safe}

Sa place est sur un serveur ou dans un gestionnaire de mots de passe, jamais dans une page web, une appli ou un dépôt public. Quiconque l’a peut faire ce qu’elle peut faire.

## La renouveler {#renew}

**Renouveler** vous donne une nouvelle clé avec le même nom et les mêmes autorisations. L’ancienne marche encore un jour, ce qui laisse le temps de la remplacer.

## Arrêtez-le {#revoke}

**Révoquer** met fin à une clé aussitôt. Si l’une a fuité, révoquez-la d’abord et cherchez la cause ensuite. La liste montre quand chacune a servi pour la dernière fois.

## Vérifier ce qu’une clé peut faire {#check}

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/token" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

La réponse contient les autorisations de la clé et sa date de fin.
