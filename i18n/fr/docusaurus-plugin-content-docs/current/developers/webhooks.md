---
title: "Webhooks"
title_meta: "Webhooks : des messages vers votre propre système"
description: "Tilawah prévient votre système quand une séance est réservée, un devoir donné ou une portion acquise, et vous vérifiez que chaque message vient bien de nous."
sidebar_position: 3
topics: [webhooks, events, security]
---

Donnez-nous une adresse : quand quelque chose se passe, nous lui envoyons un petit message JSON. Vous n’avez pas à redemander sans cesse.

## Ajouter une adresse {#add}

1. Ouvrez **Paramètres**, puis **Connexions**, puis **Webhooks**, et choisissez **Ajouter une adresse**.
2. Écrivez une adresse complète qui commence par `https`. Elle doit être joignable depuis Internet.
3. Cochez ce dont elle doit être prévenue.
4. Ouvrez son **Secret de signature** et copiez-le sur votre serveur.
5. Choisissez **Envoyer un test** et regardez la réponse sur la même page.

## Ce que nous envoyons {#events}

| `type` | Quand |
|---|---|
| `session.booked` | Les deux parties se sont accordées sur une séance |
| `session.moved` | Une séance réservée a une nouvelle heure |
| `session.cancelled` | Une séance réservée est annulée |
| `homework.set` | Un enseignant a donné un devoir |
| `homework.handed_in` | Un devoir est fait |
| `portion.passed` | Un enseignant a entendu une portion sans rien à reprendre |

```json
{
  "type": "session.moved",
  "timestamp": "2027-01-05T09:12:44.120Z",
  "data": {
    "id": "0d6f5a1e-5f0f-4a53-9f0e-6b1f3a5c7d21",
    "teacher_id": "7a5b6d1c-0c57-4a4e-9a51-3b1f0e2d4c68",
    "child_id": null,
    "starts_at": "2027-01-08T16:30:00+00:00",
    "ends_at": "2027-01-08T17:00:00+00:00",
    "moved_from": "2027-01-07T16:30:00+00:00"
  }
}
```

Un message porte des identifiants, des heures et des passages, jamais un nom ni une note. Demandez le reste à [l’API](./api/index.md).

## Vérifier qu’il vient de nous {#verify}

Chaque message a trois en-têtes, au format [Standard Webhooks](https://www.standardwebhooks.com/) :

| En-tête | Contient |
|---|---|
| `webhook-id` | L’identifiant de l’événement. Il reste le même à chaque tentative |
| `webhook-timestamp` | Quand il a été envoyé, en secondes |
| `webhook-signature` | Une ou plusieurs signatures, séparées par des espaces |

Signez `id.timestamp.body` avec votre secret et comparez. Prenez le corps exactement tel qu’il est arrivé, avant qu’un lecteur JSON y touche, et refusez tout ce qui a plus de cinq minutes.

**Node**

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function isFromTilawah(secret, headers, body) {
  const id = headers['webhook-id'];
  const sentAt = headers['webhook-timestamp'];
  if (!id || Math.abs(Date.now() / 1000 - Number(sentAt)) > 300) return false;

  const key = Buffer.from(secret.replace('whsec_', ''), 'base64');
  const ours = createHmac('sha256', key).update(`${id}.${sentAt}.${body}`).digest();

  return headers['webhook-signature'].split(' ').some((part) => {
    const theirs = Buffer.from(part.replace('v1,', ''), 'base64');
    return theirs.length === ours.length && timingSafeEqual(theirs, ours);
  });
}
```

**Python**

```python
import base64, hashlib, hmac, time

def is_from_tilawah(secret: str, headers: dict, body: bytes) -> bool:
    message_id, sent_at = headers["webhook-id"], headers["webhook-timestamp"]
    if abs(time.time() - int(sent_at)) > 300:
        return False

    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{message_id}.{sent_at}.".encode() + body
    ours = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()

    return any(
        hmac.compare_digest(part.removeprefix("v1,"), ours)
        for part in headers["webhook-signature"].split(" ")
    )
```

**PHP**

```php
function isFromTilawah(string $secret, array $headers, string $body): bool
{
    [$id, $sentAt] = [$headers['webhook-id'], $headers['webhook-timestamp']];
    if (abs(time() - (int) $sentAt) > 300) {
        return false;
    }

    $key = base64_decode(substr($secret, strlen('whsec_')));
    $ours = base64_encode(hash_hmac('sha256', "$id.$sentAt.$body", $key, true));

    foreach (explode(' ', $headers['webhook-signature']) as $part) {
        if (hash_equals($ours, substr($part, strlen('v1,')))) {
            return true;
        }
    }
    return false;
}
```

## Répondre vite {#answer}

Répondez avec n’importe quel `2xx` dans les dix secondes, puis faites votre travail. Nous ne suivons pas les redirections. Le même message peut arriver deux fois : retenez donc chaque `webhook-id` déjà traité.

Si vous ne répondez pas, nous réessayons après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures et encore 10 heures. Cela fait huit tentatives en tout. Une adresse qui échoue pendant cinq jours est désactivée et nous vous écrivons. Répondre `410` la désactive aussitôt.

## Rattraper le retard {#missed}

Sur la page de l’adresse, choisissez **Renvoyer ce qui a manqué** pour la dernière heure, le dernier jour ou les sept derniers. Vous pouvez aussi renvoyer un seul message.

## Changer le secret {#secret}

**Nouveau secret** en crée un autre. Pendant un jour, nous signons avec les deux : l’un ou l’autre est donc accepté pendant le changement.
