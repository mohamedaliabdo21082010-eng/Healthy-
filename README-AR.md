HEALTHY — نسخة ربط Supabase وVercel
الحزمة مبنية على واجهة HEALTHY الحالية، وتضيف تسجيل الحسابات وتسجيل الدخول، وربط الـ AI من خلال Backend، ولوحة مطور محمية، وصندوق رسائل الدعم.
الملفات
index.html: واجهة HEALTHY مع تسجيل الدخول، الاشتراكات، ولوحة المطور.
config.js: إعدادات Supabase العامة ورابط Vercel. لا تضع فيه أي مفتاح سري.
api/chat.js: Backend لـ Vercel، يتحقق من جلسة Supabase ويشغّل AI ويحفظ الدعم ويعرض بيانات الإدارة للمسؤول فقط.
supabase-migration.sql: جداول المدفوعات والدعم واستخدام AI والتقييمات وسياسات الوصول.
env.example.txt: أسماء متغيرات البيئة المطلوبة في Vercel.
package.json وvercel.json: إعدادات النشر.
manifest.json وsw.js والأيقونات: تثبيت التطبيق وملفات PWA.
إعداد Supabase
من Project Settings ثم API انسخ Project URL وanon public key.
ضع القيمتين في config.js مكان YOUR_PROJECT_REF وYOUR_SUPABASE_ANON_KEY.
لا تضع service_role في config.js أو GitHub.
افتح SQL Editor وشغّل supabase-migration.sql مرة واحدة. يعتمد الملف على الجداول والدالة public.is_admin() التي أنشأناها سابقاً، وعلى جدول admin_users الموجود بالفعل.
تأكد أن تسجيل المستخدم الجديد ينشئ صفاً في profiles واشتراكاً مجانياً في subscriptions من خلال الـ trigger الذي أنشأناه سابقاً.
إعداد Vercel
أضف المتغيرات الموجودة في env.example.txt داخل Vercel Project Settings → Environment Variables:
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY (سري جداً، على Vercel فقط)
ADMIN_EMAIL (بريد حساب المطور الذي ستسجل به)
FRONTEND_ORIGIN
AI_PROVIDER وAI_API_KEY وAI_MODEL وAI_BASE_URL
لـ Groq استخدم AI_PROVIDER=openai وAI_BASE_URL=https://api.groq.com/openai/v1 مع موديل متاح في حسابك. لمزود OpenAI استخدم AI_BASE_URL=https://api.openai.com/v1. ولـ Gemini استخدم AI_PROVIDER=gemini مع اسم موديل Gemini في AI_MODEL.
النشر
ارفع ملفات الحزمة إلى مستودع GitHub الخاص بالواجهة مع الحفاظ على ملفات الأيقونات.
أنشئ مشروع Vercel من المستودع نفسه أو من نسخة Backend، واترك api/chat.js في جذر المشروع تحت مجلد api.
أضف متغيرات البيئة في Vercel ثم اعمل Deploy.
بعد ظهور رابط Vercel، ضعه في config.js داخل API_BASE_URL من غير / في النهاية.
ارفع config.js بعد ضبطه إلى GitHub Pages.
سجّل حساب المطور بالبريد المطابق تماماً لـ ADMIN_EMAIL بعد تأكيد البريد. عند أول طلب موثّق من الحساب، سيضيفه السيرفر إلى admin_users.
الدفع
الدفع الآلي غير موصل في هذه النسخة لأن مزود الدفع لم يتم اختياره. واجهة الاشتراكات لا تخصم أموالاً ولا تفعّل الباقات من المتصفح. التفعيل التلقائي يحتاج بوابة دفع حقيقية وWebhook موثوق يتحقق من نجاح المعاملة قبل تحديث الاشتراك. لا تستخدم روابط تفعيل يدوية قابلة لإعادة الاستخدام.
ملاحظات أمان
لا تنشر SUPABASE_SERVICE_ROLE_KEY أو مفتاح AI في GitHub أو داخل الواجهة.
لا تضف نفسك إلى admin_users من المتصفح. تعيين المسؤول يتم من السيرفر عبر ADMIN_EMAIL.
لوحة المطور وعمليات الرد على الدعم محمية بالتحقق من جلسة Supabase وصلاحية المسؤول على السيرفر.
سجل الطعام المحلي الحالي لا ينتقل تلقائياً إلى السحابة؛ مزامنته ميزة منفصلة.
اختبر على نسخة تجريبية قبل تحديث الموقع المنشور.
