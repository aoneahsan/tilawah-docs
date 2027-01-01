---
title: "创建和保管密钥"
sidebar_label: "密钥"
description: "创建只含所需权限的 Tilawah API 密钥，在登录后十分钟内再次查看，不间断地续期，或者撤销。"
sidebar_position: 1
topics: [api, keys, security]
---

密钥代表你行事，所以权限给得越少越好。

## 新建一个 {#make}

打开**设置**，再到**连接**，再到**密钥**。取一个一年后还认得的名字，选择它能做什么、什么时候到期：30 天、90 天或一年后。

| 它可以 | 权限 |
|---|---|
| 读取课时和空闲时间 | `sessions:read` |
| 读取背诵和复习 | `hifz:read` |
| 读取作业和老师的笔记 | `homework:read` |
| 申请课时和改时间 | `sessions:write` |
| 把作业标为完成 | `homework:write` |
| 取消课时 | `sessions:delete` |

除非你勾选，否则不能取消课时。

## 再次查看 {#show}

密钥可以在**登录后十分钟内**显示。过了时间就重新登录，选择**显示**。如果开启了两步验证，还会要求输入新的验证码。

## 妥善保管 {#safe}

它应该放在服务器或密码管理器里，绝不能放进网页、应用或公开的代码仓库。拿到它的人，能做它能做的一切。

## 续期 {#renew}

**续期**会给你一个名称和权限都相同的新密钥。旧的还能再用一天，留出时间替换。

## 停用 {#revoke}

**撤销**会让密钥立刻失效。如果泄露了，先撤销，再查原因。列表里显示每个密钥最后一次使用的时间。

## 查看密钥能做什么 {#check}

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/token" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

回应里有密钥的权限和到期日。
