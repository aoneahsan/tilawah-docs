---
slug: /developers
title: "自分のツールをつなぐ"
sidebar_label: "概要"
sidebar_position: 0
description: "TilawahのAPI、Webhook、アシスタント接続でできること、決して見せないもの、そして2分で自分で試せる最初のリクエスト。"
topics: [api, developers]
---

時間割をホールの画面に出したいモスク。今週の宿題をClaudeに聞く保護者。出席を自分たちのシステムに残す学校。どれも、1つのTilawahアカウントへの小さな入口が必要です。この3つが、その入口です。

| したいこと | 使うもの |
|---|---|
| Claude、ChatGPT、Claude Code、Cursorで質問する | [アシスタント](./assistants.md) |
| プログラムから読み書きする | [API](./api/index.md)と[キー](./keys.md) |
| 何か起きたときに知らせを受ける | [Webhook](./webhooks.md) |
| セッションをカレンダーで見る | [カレンダーのリンク](../account/calendar.md) |

アカウントがあれば誰でも、どのプランでも使えます。

## 最初のリクエスト {#first}

1. Tilawahで**設定**、**連携**、**キー**の順に開き、**キーを作る**を選びます。
2. 名前を付け、読み取れるものの中の**セッション**にチェックを入れ、キーをコピーします。
3. ターミナルに入れて、次のセッションを求めます。

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

近い順に、最大5件のセッションが返ります。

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

ここの名前は架空のもので、いくつかのフィールドは省いています。

## どれからも見えないもの {#never}

メッセージ、録音、ミーティングのリンク、支払い、メールアドレス、先生がまだ送っていないノート、セッションを断った理由。どのキーにも、これらの権限は与えられません。

キーに見えるのは、持ち主に見えるものだけです。学習者なら自分とお子さんの記録、先生なら自分の学習者です。クルアーンの本文はAPIにありません。箇所は`67:1-5`のように数字で示します。

## 機械向け {#machines}

APIの説明は[OpenAPI 3.1](pathname:///openapi.json)にあり、その隣の`/v1/openapi.md`にプレーンテキスト版があります。このサイトには[llms.txt](pathname:///llms.txt)もあります。
