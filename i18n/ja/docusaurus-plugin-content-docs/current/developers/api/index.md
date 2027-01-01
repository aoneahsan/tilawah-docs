---
slug: /developers/api
title: "APIのしくみ"
sidebar_label: "APIの基本"
description: "Tilawah APIのどの部分にも共通する、アドレス、権限、ページ分け、安全な再試行、上限、エラーコード。始める前に一度読んでください。"
sidebar_position: 2
topics: [api, errors, limits]
---

呼び出しはすべて1つのアドレスへ送ります。

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

キーは`Authorization: Bearer <key>`の形で送ります。送る内容も答えもJSONです。時刻はUTC、日付は`2027-01-07`のように書きます。

## 結果のページ分け {#pages}

一覧は一度に20件を返します。`limit`で50件まで増やせます。続きがある間は`meta.next_cursor`に値が入ります。同じ絞り込みのまま`cursor`として送り返し、`null`になったら終わりです。

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## 二重にせずに、もう一度試す {#retry}

セッションを申し込むときは、`Idempotency-Key`ヘッダーにほかと重ならない文字列を入れてください。通信が切れ、24時間以内に同じキーで同じ内容を送ると、最初の答えが`Idempotent-Replayed: true`付きで返り、2つ目のセッションは予約されません。同じキーで違う内容を送ると、`409`で断られます。

## 上限 {#limits}

キーまたは接続したアシスタントごとに、1分120回までです。それとは別に、アカウントごとの1日の回数がプランによって決まっています。

| | 無料 | Pro | Team |
|---|---|---|---|
| 1日のリクエスト数 | 1,000 | 10,000 | 50,000 |
| キー | 5 | 10 | 20 |
| Webhookのアドレス | 3 | 10 | 20 |
| 接続したアシスタント | 5 | 10 | 20 |

1日はUTCの午前0時に始まります。上限を超えると`429`が返り、待つ秒数が`Retry-After`ヘッダーに入ります。Tilawahのページはいつもどおり使えます。今日の回数は**連携**で見られます。

## うまくいかないとき {#errors}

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

判断には`code`を使ってください。`message`は人が読むためのもので、言い回しが変わることがあります。`correlation_id`は控えておいてください。それがあれば、リクエストを見つけられます。

| 状態 | `code` | すること |
|---|---|---|
| 400 | `invalid_request` | メッセージにあるフィールドを直す |
| 401 | `invalid_token` | キーが違う、期限切れ、または無効。新しく作る |
| 403 | `scope_required` | キーにこの権限がない |
| 403 | `plan_limit` | プランに空きがない |
| 404 | `not_found` | 存在しない、またはあなたのものではない |
| 409 | `conflict` | 時間がもう埋まっている、またはキーがほかのことに使われている |
| 413 | `payload_too_large` | 送る量を減らす |
| 429 | `rate_limited` | `Retry-After`の分だけ待つ |
| 500 | `internal` | 時間をおいて試し、続くようなら知らせる |

## APIの変更 {#versions}

アドレスには`v1`が入っています。フィールドやリソースを加えることがあるので、知らないものは無視してください。プログラムが動かなくなるような変更は、新しいバージョンで行います。変更はすべて[新しいこと](/whats-new)に載せます。
