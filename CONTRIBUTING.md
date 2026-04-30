# 🤝 المساهمة والدعم

<div dir="rtl">

إرشادات المساهمة والإبلاغ عن المشاكل والدعم الفني.

---

## 📝 معلومات المشروع

**القالب**: shadcn/ui Monorepo Template  
**الإصدار**: 0.0.1  
**آخر تحديث**: مايو 2026  
**الحالة**: نشط وقيد التطوير  

---

## 🐛 الإبلاغ عن الأخطاء

### قبل الإبلاغ

✅ تحقق من:
1. هل المشكلة موثقة في [FAQ](./FAQ_AND_BEST_PRACTICES.md)؟
2. هل جربت تشغيل `pnpm clean` ثم `pnpm install`؟
3. هل أنت تستخدم Node.js >= 20؟

### كيفية الإبلاغ

```
عنوان واضح:
❌ "لا يعمل"
✅ "خطأ عند استيراد Button من @workspace/ui"

الوصف:
- ماذا جربت؟
- ما النتيجة المتوقعة؟
- ما النتيجة الفعلية؟

معلومات النظام:
- Node.js version: (node --version)
- pnpm version: (pnpm --version)
- نظام التشغيل: Windows/macOS/Linux

رسالة الخطأ الكاملة:
(paste the error message)
```

### مثال لإبلاغ جيد

```
العنوان: خطأ TypeScript عند استخدام useQuery في web app

الوصف:
عند محاولة استيراد useQuery من react-query، أحصل على خطأ type.

الخطوات:
1. إنشاء مكون جديد في apps/web/src/components/Test.tsx
2. استيراد: import { useQuery } from "@tanstack/react-query"
3. محاولة استخدام useQuery({...})

النتيجة المتوقعة:
يجب أن يعمل بدون أخطاء

الخطأ:
Could not find declaration file for module '@tanstack/react-query'

معلومات:
- Node: v20.11.0
- pnpm: 9.15.9
- OS: Windows 11
```

---

## 💡 اقتراح ميزات جديدة

### قالب الاقتراح

```
العنوان: اقتراح - إضافة [الميزة]

الوصف:
وصف الميزة المقترحة بالتفصيل

الفائدة:
كيف ستحسن هذه الميزة المشروع؟

البدائل:
هل هناك طرق أخرى لتحقيق هذا؟

مثال:
أمثلة لاستخدام الميزة الجديدة
```

### مثال

```
العنوان: اقتراح - إضافة دعم i18n متقدم

الوصف:
إضافة مكتبة react-i18next لتوفير ترجمات ديناميكية وتبديل اللغة التلقائي

الفائدة:
- تبديل لغة بسهولة
- ترجمات ديناميكية
- تخزين تفضيل اللغة

البدائل:
- الحل الحالي (ملفات ثابتة)
- استخدام مكتبة أخرى

مثال:
<LanguageSwitcher />
```

---

## 🔧 خطوات المساهمة

### 1. Fork المستودع

```bash
# على GitHub
# اضغط زر Fork
```

### 2. استنسخ المشروع محلياً

```bash
git clone https://github.com/YOUR_USERNAME/client.git
cd client
pnpm install
```

### 3. أنشئ فرعاً جديداً

```bash
# للميزات الجديدة
git checkout -b feature/amazing-feature

# للإصلاحات
git checkout -b fix/bug-description

# للتوثيق
git checkout -b docs/documentation-update
```

### 4. اعمل على التغييرات

```bash
# تأكد من أن الأكواد تعمل
pnpm dev

# فحص الأخطاء
pnpm lint

# تنسيق الأكواد
pnpm format

# فحص النوع
pnpm typecheck
```

### 5. Commit التغييرات

```bash
# رسائل واضحة ومفيدة
git add .

# ✅ افعل
git commit -m "feat: إضافة مكون جديد UserProfile"
git commit -m "fix: إصلاح خطأ في معالج المصادقة"
git commit -m "docs: تحديث USAGE_GUIDE.md"

# ❌ لا تفعل
git commit -m "update"
git commit -m "fix stuff"
git commit -m "asdf"
```

### 6. Push الفرع

```bash
git push origin feature/amazing-feature
```

### 7. فتح Pull Request

- اذهب إلى المستودع الأصلي
- اضغط "Compare & pull request"
- أكمل النموذج

---

## 📋 معايير كود التوثيق

### معايير Commit

```
Format:
<type>(<scope>): <subject>

type: feat, fix, docs, style, refactor, test, chore
scope: auth, products, ui, api-client, etc.
subject: وصف مختصر بالإنجليزية أو العربية

أمثلة:
feat(auth): إضافة تسجيل دخول ببصمة الإصبع
fix(products): إصلاح خطأ في تحميل المنتجات
docs(README): تحديث تعليمات التثبيت
```

### معايير الكود

```tsx
✅ افعل:
// تعليق واضح
export const fetchUsers = async () => {
  const response = await http.get("/users");
  return response.data;
};

❌ لا تفعل:
// أي شيء بدون معنى
const x = async () => {
  const y = await http.get("/users");
  return y.data;
};
```

### معايير TypeScript

```tsx
✅ افعل:
interface User {
  id: string;
  name: string;
  email: string;
}

export const getUser = async (id: string): Promise<User> => {
  const { data } = await http.get(`/users/${id}`);
  return data;
};

❌ لا تفعل:
const getUser = async (id: any) => {
  return await http.get(`/users/${id}`);
};
```

---

## 🎯 أولويات المساهمة

### أولويات عالية

1. **إصلاحات الأخطاء** 🔴
2. **تحسينات الأداء** ⚡
3. **ميزات أساسية** ✨
4. **توثيق شامل** 📖

### أولويات متوسطة

1. ميزات ثانوية
2. تحسينات UX
3. تنظيف الأكواد

### أولويات منخفضة

1. تعليقات إضافية
2. تنسيق صغير

---

## 📚 نصائح للمساهمين

### قبل البدء

- [ ] اقرأ [ARCHITECTURE.md](./ARCHITECTURE.md)
- [ ] افهم البنية المعمارية
- [ ] تعرف على قواعد الكود

### أثناء العمل

- [ ] كتابة أكواد نظيفة
- [ ] إضافة تعليقات واضحة
- [ ] اتباع معايير الأسماء
- [ ] اختبار التغييرات

### قبل الـ Commit

- [ ] `pnpm typecheck` ✅
- [ ] `pnpm lint` ✅
- [ ] `pnpm format` ✅
- [ ] `pnpm build` ✅

---

## 🚀 عملية المراجعة

### مراحل المراجعة

```
1️⃣ الفحص الأولي
   ├─ الاستيفاء على المتطلبات
   └─ الفحص التلقائي

2️⃣ مراجعة الكود
   ├─ جودة الكود
   ├─ اتباع المعايير
   └─ الأداء

3️⃣ الاختبار
   ├─ الاختبارات المحلية
   └─ الاختبارات الآلية

4️⃣ الموافقة والدمج
   ├─ موافقة المراجعين
   └─ دمج في main
```

### ملاحظات المراجعين

📝 **ملاحظات قد تحصل عليها**:
- تحسينات في الأداء
- معايير كود
- توثيق إضافي
- اختبارات

✨ **لا تقلق** - الملاحظات دائماً بناءة!

---

## 🎓 موارد مفيدة

### للمبتدئين

- [GitHub Learning Lab](https://lab.github.com/)
- [How to make a Git commit](https://github.com/git-tips/tips)

### للمطورين

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Workflow](https://www.atlassian.com/git/tutorials/comparing-workflows)

---

## 💬 تواصل

### طرق التواصل

- **Issues**: للإبلاغ عن الأخطاء والاقتراحات
- **Discussions**: للنقاشات العامة
- **Pull Requests**: للمساهمات

### ساعات الدعم

- الرد على الـ Issues: خلال 24 ساعة
- مراجعة PRs: خلال 2-3 أيام

---

## ✅ قائمة التحقق قبل الـ PR

- [ ] اتبعت معايير الأسماء
- [ ] أضفت تعليقات حيث لزم
- [ ] اختبرت التغييرات محلياً
- [ ] قدمت أمثلة إذا لزم
- [ ] حدثت التوثيق
- [ ] نفذت `pnpm lint && pnpm format`
- [ ] تأكدت من عدم وجود أخطاء TypeScript

---

## 🏆 شكر لك!

شكراً لمساهمتك في تحسين هذا المشروع! 

كل إضافة، حتى الصغيرة، تساعد في جعل المشروع أفضل.

---

**آخر تحديث**: مايو 2026

</div>
