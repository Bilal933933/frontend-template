# 📚 دليل الاستخدام - shadcn/ui Monorepo Template

<div dir="rtl">

دليل شامل لاستخدام قالب Monorepo الحديث المبني على Turbo و Pnpm و shadcn/ui.

---

## 📋 جدول المحتويات

- [نظرة عامة](#نظرة-عامة)
- [المتطلبات](#المتطلبات)
- [البدء السريع](#البدء-السريع)
- [بنية المشروع](#بنية-المشروع)
- [الأوامر المتاحة](#الأوامر-المتاحة)
- [إضافة مكونات جديدة](#إضافة-مكونات-جديدة)
- [استخدام الحزم المشتركة](#استخدام-الحزم-المشتركة)
- [الإعدادات والتخصيص](#الإعدادات-والتخصيص)
- [نصائح وأفضل الممارسات](#نصائح-وأفضل-الممارسات)

---

## نظرة عامة

هذا قالب يوفر:

✅ **Monorepo حديث** - إدارة متعددة التطبيقات بكفاءة
✅ **shadcn/ui** - مكونات UI قابلة للتخصيص
✅ **Turbo** - بناء وتطوير سريع
✅ **Zustand** - إدارة الحالة البسيطة
✅ **React Query** - إدارة البيانات من الخادم
✅ **TypeScript** - أمان النوع الكامل
✅ **Tailwind CSS** - تصميم استجابي

### التطبيقات المضمنة

- **web**: موقع عام للمستخدمين النهائيين
- **admin**: لوحة تحكم إدارية

### الحزم المشتركة

- **@workspace/api-client**: عميل HTTP مركزي
- **@workspace/store**: إدارة الحالة العامة
- **@workspace/types**: أنواع TypeScript المشتركة
- **@workspace/locales**: ترجمات متعددة اللغات
- **@workspace/ui**: مكتبة المكونات المشتركة

---

## المتطلبات

```bash
Node.js >= 20.x
pnpm >= 9.15.0
```

### التثبيت

```bash
# Windows
winget install nodejs

# أو من https://nodejs.org

# تثبيت pnpm
npm install -g pnpm@9.15.9
```

---

## البدء السريع

### 1️⃣ استنساخ المشروع

```bash
git clone <repository-url> my-project
cd my-project
```

### 2️⃣ تثبيت الحزم

```bash
pnpm install
```

### 3️⃣ تشغيل التطبيق

```bash
# تشغيل جميع التطبيقات
pnpm dev

# أو تطبيق معين
pnpm dev:web
pnpm dev:admin
```

### 4️⃣ فتح في المتصفح

```
- Web: http://localhost:5173
- Admin: http://localhost:5174
```

---

## بنية المشروع

```
📦 client
├── 📂 apps/
│   ├── 📁 web/                    # موقع عام
│   │   ├── src/
│   │   │   ├── 📂 app/            # مدخل التطبيق
│   │   │   ├── 📂 components/     # مكونات محلية
│   │   │   ├── 📂 features/       # ميزات التطبيق
│   │   │   ├── 📂 pages/          # الصفحات
│   │   │   ├── 📂 routes/         # التوجيه
│   │   │   └── 📂 lib/            # برامج مساعدة
│   │   └── vite.config.ts
│   │
│   └── 📁 admin/                  # لوحة التحكم
│       └── src/ (نفس البنية)
│
├── 📂 packages/
│   ├── 📁 ui/                     # مكونات shadcn/ui
│   │   └── src/
│   │       ├── 📂 components/
│   │       ├── 📂 hooks/
│   │       ├── 📂 lib/
│   │       └── 📂 styles/
│   │
│   ├── 📁 api-client/             # عميل HTTP
│   │   └── src/
│   │       ├── http.ts
│   │       ├── interceptors.ts
│   │       ├── queryClient.ts
│   │       └── 📂 admin/
│   │
│   ├── 📁 store/                  # Zustand Store
│   │   └── src/
│   │       ├── auth.store.ts
│   │       └── useAppStore.ts
│   │
│   ├── 📁 types/                  # أنواع مشتركة
│   │   └── src/
│   │       ├── api.ts
│   │       ├── auth.types.ts
│   │       └── level.types.ts
│   │
│   └── 📁 locales/                # ترجمات
│       └── src/
│           ├── 📂 en/
│           ├── 📂 ar/
│           └── index.ts
│
├── turbo.json                     # إعدادات Turbo
├── pnpm-workspace.yaml            # إعدادات Workspace
├── tsconfig.json                  # إعدادات TypeScript
├── package.json
└── README.md
```

---

## الأوامر المتاحة

### التطوير

```bash
# تشغيل جميع التطبيقات
pnpm dev

# تشغيل بالتوازي
pnpm dev:all

# تطبيقات محددة
pnpm dev:web
pnpm dev:admin
```

### البناء

```bash
# بناء جميع التطبيقات
pnpm build

# بناء تطبيق محدد
pnpm build:web
pnpm build:admin

# النتيجة في: apps/*/dist/
```

### الفحص والتصحيح

```bash
# فحص الأخطاء
pnpm lint

# تنسيق الأكواد
pnpm format

# فحص النوع
pnpm typecheck
```

### التنظيف

```bash
# حذف جميع الملفات المؤقتة
pnpm clean

# يحذف:
# - مجلدات dist و build
# - node_modules
# - ملفات .turbo
```

---

## إضافة مكونات جديدة

### استخدام shadcn CLI

```bash
# إضافة مكون جديد
pnpm dlx shadcn-ui@latest add button -c apps/web

# سيتم وضع المكون في: packages/ui/src/components/button/
```

### المكونات المتوفرة

بعض المكونات الشهيرة:
- `button` - زر
- `input` - حقل إدخال
- `card` - بطاقة
- `dialog` - نافذة حوار
- `dropdown-menu` - قائمة منسدلة
- `form` - نموذج
- `table` - جدول
- `pagination` - ترقيم الصفحات

### استخدام المكون

```tsx
import { Button } from "@workspace/ui/components/button";

export function MyComponent() {
  return <Button>اضغط هنا</Button>;
}
```

---

## استخدام الحزم المشتركة

### 1️⃣ استخدام عميل API

**ملف**: `packages/api-client/src/index.ts`

```tsx
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@workspace/api-client/admin";

export function UsersList() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isLoading) return <div>جاري التحميل...</div>;

  return (
    <div>
      {data?.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### 2️⃣ استخدام المتجر (Zustand)

**ملف**: `packages/store/src/auth.store.ts`

```tsx
import { useAppStore } from "@workspace/store";

export function Header() {
  const { user, logout } = useAppStore();

  return (
    <header>
      <span>مرحبا {user?.name}</span>
      <button onClick={logout}>تسجيل الخروج</button>
    </header>
  );
}
```

### 3️⃣ استخدام الأنواع

**ملف**: `packages/types/src/api.ts`

```tsx
import { User, Product } from "@workspace/types";

const user: User = {
  id: 1,
  name: "أحمد",
};

const product: Product = {
  id: 1,
  title: "منتج",
  price: 100,
};
```

### 4️⃣ استخدام الترجمات

**ملف**: `packages/locales/src/index.ts`

```tsx
import { t } from "@workspace/locales";

export function Welcome() {
  return <h1>{t("welcome")}</h1>;
}
```

---

## الإعدادات والتخصيص

### تغيير أسماء الحزم

تحديث ملف `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

وملف `package.json` في كل حزمة:

```json
{
  "name": "@mycompany/package-name"
}
```

### إضافة متغيرات البيئة

إنشاء ملف `.env.local` في كل تطبيق:

```bash
# apps/web/.env.local
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=My Web App

# apps/admin/.env.local
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Admin Panel
```

استخدامها:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
```

### تخصيص Tailwind CSS

تعديل `tailwind.config.ts` في `packages/ui/`:

```ts
import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      colors: {
        primary: "#your-color",
      },
    },
  },
} satisfies Config;
```

---

## نصائح وأفضل الممارسات

### ✅ افعل

```tsx
// 1. استخدم الأنواع المشتركة
import { User } from "@workspace/types";

// 2. استخدم المكونات المشتركة
import { Button } from "@workspace/ui/components/button";

// 3. استخدم عميل API المركزي
import { getUsers } from "@workspace/api-client";

// 4. منظم الملفات بشكل منطقي
// src/features/auth/
// src/pages/
// src/components/
```

### ❌ لا تفعل

```tsx
// 1. لا تنسخ المكونات بين التطبيقات
// ضعها في packages/ui/

// 2. لا تنشئ استدعاءات API مباشرة في المكونات
// استخدم عميل API المركزي

// 3. لا تخزن الحالة في State المحلي إذا كانت مشتركة
// استخدم Zustand store

// 4. لا تتجاهل TypeScript
import { any } from "lodash";  // ❌ تجنب
const result: any = data;       // ❌ تجنب
```

### 📦 نمط الاستيراد

```tsx
// ❌ خطأ
import Button from "../../../packages/ui/src/components/button";

// ✅ صحيح
import { Button } from "@workspace/ui/components/button";
```

### 🔄 تدفق العمل الموصى به

```
1. أنشئ النوع في packages/types/
2. أنشئ عميل API في packages/api-client/
3. أنشئ المكون في packages/ui/ إن كان مشترك
4. استخدمه في التطبيق (web أو admin)
```

### 🚀 الأداء

```tsx
// استخدم React Query للتخزين المؤقت
const { data } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
  staleTime: 1000 * 60 * 5, // 5 دقائق
});

// استخدم Zustand للحالة المحلية
const { count, increment } = useAppStore();

// تجنب إعادة التصيير غير الضرورية
import { memo } from "react";
export const MyComponent = memo(Component);
```

---

## استكشاف الأخطاء

### المشكلة: استيراد غير صحيح
```
حل: تأكد من استخدام @ alias، مثل @workspace/ui
```

### المشكلة: الحزم غير مثبتة
```bash
حل: قم بتشغيل: pnpm install
```

### المشكلة: عدم عمل Hot Reload
```bash
حل: أعد تشغيل خادم التطوير: pnpm dev
```

### المشكلة: أخطاء TypeScript
```bash
حل: قم بتشغيل: pnpm typecheck
```

---

## الموارد الإضافية

- [Turbo Documentation](https://turbo.build/repo/docs)
- [Pnpm Documentation](https://pnpm.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Query](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)
- [Tailwind CSS](https://tailwindcss.com/)

---

## الترخيص

هذا القالب مفتوح المصدر ومتاح للاستخدام الحر.

---

## الدعم والمساهمة

للإبلاغ عن مشاكل أو المساهمة:
- أنشئ issue في المستودع
- أرسل pull request

---

**تم التحديث**: مايو 2026

</div>
