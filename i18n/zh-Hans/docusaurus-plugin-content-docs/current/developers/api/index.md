---
slug: /developers/api
title: "API 的工作方式"
sidebar_label: "API 基础"
description: "Tilawah API 各种资源共用的地址、权限、分页、安全重试、限额和错误代码。开始之前读一遍就好。"
sidebar_position: 2
topics: [api, errors, limits]
---

所有调用都发到同一个地址：

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1
```

密钥以 `Authorization: Bearer <key>` 的形式发送。请求和回应都是 JSON。时间用 UTC，日期写成 `2027-01-07`。

## 结果分页 {#pages}

列表每次返回 20 条，用 `limit` 最多可以要 50 条。还有更多时，`meta.next_cursor` 里会有一个值；把它作为 `cursor` 连同相同的筛选条件发回，遇到 `null` 就停止。

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/revision?due_on.lte=2027-01-07&limit=50" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

## 重试，但不重复办理 {#retry}

申请课时时，请在 `Idempotency-Key` 请求头里放任意一段独一无二的文字。如果连接断开，你在 24 小时内用同一个键再发同样的请求，就会得到第一次的回应，并带有 `Idempotent-Replayed: true`，不会预约第二次。同一个键配上不同的内容，会被拒绝并返回 `409`。

## 限额 {#limits}

每个密钥或已连接的助手每分钟 120 次请求。此外，每个账户每天还有总数限制，取决于方案：

| | 免费 | Pro | Team |
|---|---|---|---|
| 每天请求数 | 1,000 | 10,000 | 50,000 |
| 密钥 | 5 | 10 | 20 |
| Webhook 地址 | 3 | 10 | 20 |
| 已连接的助手 | 5 | 10 | 20 |

一天从 UTC 零点开始。超出限额会返回 `429`，并在 `Retry-After` 响应头里写明要等的秒数。你的 Tilawah 页面照常使用。**连接**里可以看到今天的次数。

## 出错的时候 {#errors}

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

请根据 `code` 判断。`message` 是给人看的，措辞可能会变。保存好 `correlation_id`，有了它我们就能找到你的请求。

| 状态 | `code` | 怎么办 |
|---|---|---|
| 400 | `invalid_request` | 改正消息里提到的字段 |
| 401 | `invalid_token` | 密钥不对、已到期或已撤销。请另建一个 |
| 403 | `scope_required` | 密钥没有这项权限 |
| 403 | `plan_limit` | 方案里没有余量了 |
| 404 | `not_found` | 不存在，或者不是你的 |
| 409 | `conflict` | 时间已被别人约走，或这个键已用在别的请求上 |
| 413 | `payload_too_large` | 发少一点 |
| 429 | `rate_limited` | 等够 `Retry-After` 的时间 |
| 500 | `internal` | 稍后再试，如果一直这样请告诉我们 |

## API 的变动 {#versions}

地址里有 `v1`。我们可能会在里面增加字段或资源，所以遇到不认识的请忽略。凡是会让程序出错的改动，都会用新版本。所有变动都写在[新变化](/whats-new)里。
