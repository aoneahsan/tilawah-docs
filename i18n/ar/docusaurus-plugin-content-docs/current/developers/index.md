---
slug: /developers
title: "ربط أدواتك"
sidebar_label: "نظرة عامة"
sidebar_position: 0
description: "ما الذي تتيحه واجهة API وwebhooks وربط المساعدين في Tilawah، وما الذي لا تعرضه أبدًا، وأول طلب تجرّبه بنفسك في دقيقتين."
topics: [api, developers]
---

مسجد يريد جدوله على شاشة في القاعة. وليّ أمر يسأل Claude عمّا حان هذا الأسبوع. مدرسة تحفظ الحضور في نظامها. يحتاج كل منهم إلى نافذة صغيرة على حساب Tilawah واحد، وهذه الثلاثة هي تلك النوافذ.

| تريد | استخدم |
|---|---|
| طرح أسئلة في Claude أو ChatGPT أو Claude Code أو Cursor | [مساعدًا](./assistants.md) |
| قراءة أشياء أو تغييرها من برنامج | [واجهة API](./api/index.md) مع [مفتاح](./keys.md) |
| معرفة الشيء حين يحدث | [Webhooks](./webhooks.md) |
| رؤية الجلسات في تقويم | [رابط التقويم](../account/calendar.md) |

يمكن لكل من لديه حساب استخدامها، في كل الخطط.

## طلبك الأول {#first}

1. في Tilawah تُفتح **الإعدادات** ثم **الاتصالات** ثم **المفاتيح**، ويُختار **إنشاء مفتاح**.
2. تسميته، وتحديد **الجلسات** ضمن ما يمكنه قراءته، ونسخ المفتاح.
3. وضعه في الطرفية وطلب جلساتك القادمة:

```bash
export TILAWAH_KEY="tlw_pat_…"

curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/sessions?limit=5" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

تحصل على خمس جلسات على الأكثر، الأقرب أولًا:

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

الأسماء هنا مختلقة، وبعض الحقول محذوفة.

## ما الذي لا يراه أي منها {#never}

الرسائل والتسجيلات وروابط الاجتماعات والمدفوعات وعناوين البريد وملاحظات المعلّم غير المُرسَلة وسبب رفض جلسة. ولا يمكن منح أي مفتاح وصولًا إليها.

يرى المفتاح ما يراه صاحبه: سجل المتعلّم وسجل أطفاله، أو متعلّمي المعلّم. ونص القرآن ليس في الواجهة. وتُعطى المواضع أرقامًا، مثل `67:1-5`.

## للآلات {#machines}

تصف الواجهة نفسها بصيغة [OpenAPI 3.1](pathname:///openapi.json)، وبنص بسيط في `/v1/openapi.md` بجانبها. ولهذا الموقع [llms.txt](pathname:///llms.txt).
