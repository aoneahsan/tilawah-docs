---
slug: /developers
title: "连接你自己的工具"
sidebar_label: "概览"
sidebar_position: 0
description: "Tilawah 的 API、webhook 和助手连接能做什么，从不显示什么，以及一个两分钟就能自己运行的第一个请求。"
topics: [api, developers]
---

清真寺想把课表放到大厅的屏幕上。家长想问 Claude 这周还有什么没做。学校把考勤记在自己的系统里。它们都需要通往一个 Tilawah 账户的小入口，这三样就是入口。

| 你想要 | 就用 |
|---|---|
| 在 Claude、ChatGPT、Claude Code 或 Cursor 里提问 | [助手](./assistants.md) |
| 用程序读取或修改内容 | [API](./api/index.md)，加上[密钥](./keys.md) |
| 有事发生时马上知道 | [Webhook](./webhooks.md) |
| 在日历里看到课时 | [日历链接](../account/calendar.md) |

任何有账户的人都能用，不限方案。

## 你的第一个请求 {#first}

1. 在 Tilawah 里打开**设置**，再到**连接**，再到**密钥**，选择**创建密钥**。
2. 起个名字，在可读取的内容里勾选**课时**，然后复制密钥。
3. 把它放进终端，请求接下来的课时：

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

你会得到最多五次课时，最近的在最前：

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

这里的名字是虚构的，也省略了几个字段。

## 它们都看不到什么 {#never}

消息、录音、会议链接、付款、邮箱地址、老师未发送的笔记，以及课时被婉拒的原因。没有任何密钥能获得这些权限。

密钥能看到的，就是它的主人能看到的：学习者自己和孩子的记录，或老师自己的学习者。API 里没有古兰经的经文。段落用数字表示，例如 `67:1-5`。

## 给机器读的 {#machines}

API 用 [OpenAPI 3.1](pathname:///openapi.json) 描述自己，旁边的 `/v1/openapi.md` 是纯文本版。本网站还有 [llms.txt](pathname:///llms.txt)。
