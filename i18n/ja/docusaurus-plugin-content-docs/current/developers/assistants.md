---
title: "Claude、ChatGPT、Claude Code、Cursorをつなぐ"
title_meta: "Claude、ChatGPT、Cursorをつなぐ"
sidebar_label: "AIアシスタント"
description: "AIアシスタントにレッスン、宿題、復習を調べてもらいます。できることはあなたが選び、いつでも止められます。4つとも同じアドレスで使えます。"
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

いつも質問している場所で「今週のサバクは何？」「木曜日のセッションをずらして」と言うだけです。接続先はリモートMCPサーバーで、アドレスはこちらです。

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## つなぐ {#connect}

**Claude**

1. **Settings**（設定）を開き、**Connectors**（コネクタ）へ進みます。
2. **Add custom connector**（カスタムコネクタを追加）を選び、アドレスを貼り付けます。
3. Tilawahにログインし、見せるものを選びます。

**ChatGPT**

1. **Settings**（設定）を開き、**Connectors**（コネクタ）へ進みます。
2. コネクタを作り、アドレスを貼り付けます。
3. Tilawahにログインし、見せるものを選びます。

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

次にClaude Codeを起動し、`/mcp`と入力してログインします。

**Cursor**

**Settings**（設定）を開いて**MCP**へ進み、サーバーを追加してアドレスを貼り付けます。

これらのメニューはほかの会社のもので、名前が変わることがあります。見つからないときは、それぞれのヘルプで「custom connector」を検索してください。

## できること {#tools}

| ツール | 用途 |
|---|---|
| `list_sessions`, `get_sessions` | あなたのセッション |
| `create_sessions`, `update_sessions` | セッションや、別の時間を申し込む |
| `prepare_delete_sessions` | キャンセルを準備する。確定するのはあなたです |
| `list_open_times` | 先生たちの空き時間 |
| `list_homework`, `get_homework`, `update_homework` | 宿題と、完了にすること |
| `list_teacher_notes`, `get_teacher_notes` | レッスン後のノート |
| `list_revision`, `get_revision` | 何をいつ復習するか |
| `list_recitations`, `get_recitations` | 先生が聞いたもの |

使えるのは、あなたがチェックを付けたもののツールだけです。

## キャンセルを確定するのはあなた {#confirm}

アシスタントが自分でレッスンをキャンセルすることはできません。セッションを表示するTilawahのページへのリンクが渡され、そこであなたが「はい」と答えるまで何も起きません。リンクは10分間、1回だけ有効です。

## できないこと {#never}

読誦すること、教えること、読誦が正しかったかを言うことはできません。メッセージ、録音、支払いは決して見えません。読み取った内容は、そのアシスタントを運営する会社へ、その会社のプライバシー条件のもとで渡ります。お子さんの記録をつなぐ前に、そのことを考えてください。

## 止める {#stop}

**設定**を開いて**連携**へ進み、**連携を解除**を選びます。すぐにアクセスできなくなります。
