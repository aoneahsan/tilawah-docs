---
title: "连接 Claude、ChatGPT、Claude Code 或 Cursor"
title_meta: "连接 Claude、ChatGPT 或 Cursor"
sidebar_label: "AI 助手"
description: "让 AI 助手查看你的课时、作业和复习，由你决定它能做什么，想停随时可以停。四种助手用同一个地址。"
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

在你平时提问的地方直接问“我这周的新课是什么？”，或者说“把周四的课时改个时间”。连接方式是远程 MCP 服务器，地址如下：

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## 连接 {#connect}

**Claude**

1. 打开 **Settings**（设置），再到 **Connectors**（连接器）。
2. 选择 **Add custom connector**（添加自定义连接器），粘贴地址。
3. 登录 Tilawah，选择它可以看到什么。

**ChatGPT**

1. 打开 **Settings**（设置），再到 **Connectors**（连接器）。
2. 创建一个连接器，粘贴地址。
3. 登录 Tilawah，选择它可以看到什么。

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

然后启动 Claude Code，输入 `/mcp` 并登录。

**Cursor**

打开 **Settings**（设置），再到 **MCP**，添加服务器并粘贴地址。

这些菜单属于别的公司，名称会变。如果找不到，就在它们的帮助里搜索“custom connector”。

## 它能做什么 {#tools}

| 工具 | 用途 |
|---|---|
| `list_sessions`, `get_sessions` | 你的课时 |
| `create_sessions`, `update_sessions` | 申请课时，或申请改时间 |
| `prepare_delete_sessions` | 准备好取消，等你确认 |
| `list_open_times` | 你的老师们的空闲时间 |
| `list_homework`, `get_homework`, `update_homework` | 作业，以及标为完成 |
| `list_teacher_notes`, `get_teacher_notes` | 课后笔记 |
| `list_revision`, `get_revision` | 该复习什么、什么时候 |
| `list_recitations`, `get_recitations` | 老师听了什么 |

它只会得到你勾选内容所需的工具。

## 取消由你确认 {#confirm}

助手不能自己取消课时。它会给你一个 Tilawah 页面的链接，上面显示那次课时，在你点头之前什么都不会发生。链接十分钟内有效，只能用一次。

## 它不能做什么 {#never}

它不能诵读、不能教，也不能判断诵读对不对。它永远看不到你的消息、录音或付款。它读到的内容会交给运营它的公司，适用那家公司自己的隐私条款，所以连接孩子的记录之前请先想一想。

## 停用 {#stop}

打开**设置**，再到**连接**，选择**断开连接**。它会立刻失去访问权限。
