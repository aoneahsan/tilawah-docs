---
title: "ربط Claude أو ChatGPT أو Claude Code أو Cursor"
title_meta: "ربط Claude أو ChatGPT أو Cursor"
sidebar_label: "مساعدو الذكاء الاصطناعي"
description: "دع مساعد ذكاء اصطناعي يطّلع على دروسك وواجباتك ومراجعتك، وقرّر ما المسموح له، وأوقفه متى شئت. عنوان واحد يصلح للأربعة."
sidebar_position: 4
topics: [assistants, mcp, claude, chatgpt]
---

اسأل «ما حفظي الجديد هذا الأسبوع؟» أو اطلب «انقل جلسة الخميس» حيث تسأل عن أمور أخرى أصلًا. الاتصال خادم MCP بعيد، وهذا عنوانه:

```text
https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

## الربط {#connect}

**Claude**

1. فتح **Settings** (الإعدادات) ثم **Connectors** (الموصلات).
2. اختيار **Add custom connector** (إضافة موصل مخصّص) ولصق العنوان.
3. تسجيل الدخول إلى Tilawah وتحديد ما يمكنه رؤيته.

**ChatGPT**

1. فتح **Settings** (الإعدادات) ثم **Connectors** (الموصلات).
2. إنشاء موصل ولصق العنوان.
3. تسجيل الدخول إلى Tilawah وتحديد ما يمكنه رؤيته.

**Claude Code**

```bash
claude mcp add --transport http tilawah https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/mcp
```

ثم تشغيل Claude Code وكتابة `/mcp` وتسجيل الدخول.

**Cursor**

فتح **Settings** ثم **MCP**، وإضافة خادم ولصق العنوان.

هذه القوائم لشركات أخرى وتتغيّر أسماؤها. فإن لم تجد إحداها فابحث في مساعدتهم عن «custom connector».

## ما الذي يستطيعه {#tools}

| الأدوات | لماذا |
|---|---|
| `list_sessions`, `get_sessions` | جلساتك |
| `create_sessions`, `update_sessions` | طلب جلسة أو وقت آخر |
| `prepare_delete_sessions` | تجهيز إلغاء لتؤكّده أنت |
| `list_open_times` | الأوقات المتاحة لدى معلّميك |
| `list_homework`, `get_homework`, `update_homework` | الواجبات وتعليمها منجزة |
| `list_teacher_notes`, `get_teacher_notes` | الملاحظات بعد الدرس |
| `list_revision`, `get_revision` | ما حان وقته ومتى |
| `list_recitations`, `get_recitations` | ما استمع إليه معلّمك |

لا يحصل إلا على أدوات ما حدّدته.

## أنت من يؤكّد الإلغاء {#confirm}

لا يستطيع المساعد إلغاء درس بنفسه. يعطيك رابطًا إلى صفحة على Tilawah تعرض الجلسة، ولا يحدث شيء حتى توافق هناك. يدوم الرابط عشر دقائق ويعمل مرة واحدة.

## ما الذي لا يستطيعه {#never}

لا يستطيع أن يتلو أو يعلّم أو يقول إن كانت القراءة صحيحة. ولا يرى رسائلك ولا تسجيلاتك ولا مدفوعاتك أبدًا. وما يقرؤه يذهب إلى الشركة التي تديره، وفق شروط الخصوصية الخاصة بها، ففكّر في ذلك قبل ربط سجل طفل.

## إيقافه {#stop}

من **الإعدادات** ثم **الاتصالات** يُختار **قطع الاتصال**. ويفقد الوصول فورًا.
