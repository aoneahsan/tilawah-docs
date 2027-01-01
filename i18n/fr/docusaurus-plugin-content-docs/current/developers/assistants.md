---
title: "Connecter Claude, ChatGPT, Claude Code ou Cursor"
title_meta: "Connecter Claude, ChatGPT ou Cursor"
sidebar_label: "Assistants IA"
description: "Laissez un assistant IA consulter vos leçons, vos devoirs et votre révision, choisissez ce qu’il peut faire et arrêtez-le quand vous voulez. Une même adresse pour les quatre."
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

Demandez « quel est mon Sabaq cette semaine ? » ou « déplace la séance de jeudi » là où vous posez déjà d’autres questions. La connexion est un serveur MCP distant, et voici son adresse :

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## Connectez-le {#connect}

**Claude**

1. Ouvrez **Settings** (Paramètres), puis **Connectors** (Connecteurs).
2. Choisissez **Add custom connector** (Ajouter un connecteur personnalisé) et collez l’adresse.
3. Connectez-vous à Tilawah et choisissez ce qu’il peut voir.

**ChatGPT**

1. Ouvrez **Settings** (Paramètres), puis **Connectors** (Connecteurs).
2. Créez un connecteur et collez l’adresse.
3. Connectez-vous à Tilawah et choisissez ce qu’il peut voir.

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

Lancez ensuite Claude Code, tapez `/mcp` et connectez-vous.

**Cursor**

Ouvrez **Settings**, puis **MCP**, ajoutez un serveur et collez l’adresse.

Ces menus appartiennent à d’autres entreprises et changent de nom. Si vous n’en trouvez pas un, cherchez « custom connector » dans leur aide.

## Ce qu’il peut faire {#tools}

| Outils | À quoi cela sert |
|---|---|
| `list_sessions`, `get_sessions` | Vos séances |
| `create_sessions`, `update_sessions` | En demander une, ou une autre heure |
| `prepare_delete_sessions` | Préparer une annulation que vous confirmez |
| `list_open_times` | Les heures libres de vos enseignants |
| `list_homework`, `get_homework`, `update_homework` | Les devoirs, et les marquer faits |
| `list_teacher_notes`, `get_teacher_notes` | Les notes après une leçon |
| `list_revision`, `get_revision` | Ce qui est à réviser, et quand |
| `list_recitations`, `get_recitations` | Ce que votre enseignant a entendu |

Il ne reçoit que les outils de ce que vous avez coché.

## C’est vous qui confirmez une annulation {#confirm}

Un assistant ne peut pas annuler une leçon tout seul. Il vous donne un lien vers une page de Tilawah qui montre la séance, et rien ne se passe avant que vous y disiez oui. Le lien dure dix minutes et sert une fois.

## Ce qu’il ne peut pas faire {#never}

Il ne peut ni réciter, ni enseigner, ni dire si une récitation était juste. Il ne voit jamais vos messages, vos enregistrements ou vos paiements. Ce qu’il lit va à l’entreprise qui le fournit, selon ses propres règles de confidentialité : pensez-y avant de connecter le suivi d’un enfant.

## Arrêtez-le {#stop}

Ouvrez **Paramètres**, puis **Connexions**, et choisissez **Déconnecter**. Il perd l’accès aussitôt.
