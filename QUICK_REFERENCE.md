# ⚡ المرجعية السريعة - Quick Reference

<div dir="rtl">

ملخص سريع لأكثر الأشياء التي تحتاجها يومياً.

---

## 🔧 الأوامر السريعة

### التطوير

```bash
pnpm dev              # تشغيل الكل
pnpm dev:web          # web فقط
pnpm dev:admin        # admin فقط
```

### البناء والتحقق

```bash
pnpm build            # بناء الكل
pnpm lint             # فحص الأخطاء
pnpm format           # تنسيق
pnpm typecheck        # فحص النوع
pnpm clean            # تنظيف
```

---

## 📦 الاستيرادات الشائعة

### المكونات

```tsx
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Card } from "@workspace/ui/components/card"
```

### الأنواع

```tsx
import { User, Product } from "@workspace/types"
```

### الـ API

```tsx
import { getUsers, createUser } from "@workspace/api-client"
```

### المتجر

```tsx
import { useAuthStore, useAppStore } from "@workspace/store"
```

### الترجمات

```tsx
import { ar, en } from "@workspace/locales"
```

---

## 💾 أنماط شائعة

### جلب البيانات

```tsx
import { useQuery } from "@tanstack/react-query"
import { getUsers } from "@workspace/api-client"

const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
})
```

### إدارة الحالة

```tsx
import { useAuthStore } from "@workspace/store"

const { user, logout } = useAuthStore()
```

### النموذج

```tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

const { register, handleSubmit } = useForm({
  resolver: zodResolver(userSchema),
})
```

### التوجيه

```tsx
import { useNavigate } from "react-router-dom"

const navigate = useNavigate()
navigate("/dashboard")
```

---

## 🎨 Tailwind CSS الشائع

```tsx
// التخطيط
className="flex gap-4"
className="grid grid-cols-3 gap-4"
className="container mx-auto"

// النصوص
className="text-lg font-bold text-center"
className="text-red-500"
className="uppercase tracking-wide"

// الألوان
className="bg-blue-500"
className="text-gray-700"
className="border border-gray-300"

// الحشو والهامش
className="p-4 m-2"
className="px-4 py-2"

// التصميم المستجيب
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
className="hidden md:block"
className="text-sm md:text-base lg:text-lg"
```

---

## 📁 أين أضع؟

```
المكون مشترك؟
└─ packages/ui/src/components/

نوع مشترك؟
└─ packages/types/src/

استدعاء API؟
└─ packages/api-client/src/

حالة مشتركة؟
└─ packages/store/src/

ترجمة؟
└─ packages/locales/src/

صفحة في web؟
└─ apps/web/src/pages/

ميزة محلية؟
└─ apps/web/src/features/
```

---

## 🔍 البحث السريع

```bash
# ابحث عن ملف
find . -name "*.tsx" -path "*Button*"

# ابحث عن نص
grep -r "getUsers" --include="*.ts"

# ابحث في مشروع محدد
find apps/web/src -name "*.tsx"
```

---

## ⚙️ الإعدادات الشائعة

### متغيرات البيئة

```
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=My App
VITE_DEBUG=true
```

### المنافذ

```
Web:   http://localhost:5173
Admin: http://localhost:5174
```

---

## 🆘 مشاكل شائعة

| المشكلة | الحل |
|--------|------|
| Port مشغول | غير المنفذ في vite.config.ts |
| Module not found | `pnpm install` |
| Hot reload لا يعمل | أعد تشغيل الخادم |
| أخطاء TypeScript | `pnpm typecheck` |
| تنسيق سيء | `pnpm format` |

---

## 📋 التسلسل الهرمي الموصى به

```
1. تعريف النوع
   └─ packages/types/src/

2. إنشاء عميل API
   └─ packages/api-client/src/

3. إنشاء مكون
   └─ packages/ui/src/ (إذا مشترك)
   └─ apps/web/src/components/ (إذا محلي)

4. إضافة متجر إذا لزم
   └─ packages/store/src/

5. دمج في الصفحة
   └─ apps/web/src/pages/
```

---

## 🎯 سير العمل اليومي

### صباح اليوم

```bash
# 1. تحديث الفرع
git pull

# 2. تثبيت أي حزم جديدة
pnpm install

# 3. تشغيل المشروع
pnpm dev
```

### قبل الانتهاء

```bash
# 1. فحص الأخطاء
pnpm lint

# 2. تنسيق
pnpm format

# 3. فحص النوع
pnpm typecheck

# 4. Commit
git add .
git commit -m "وصف التغييرات"
git push
```

---

## 🎨 مثال سريع: ميزة جديدة

```tsx
// 1️⃣ النوع
// packages/types/src/blog.types.ts
export interface BlogPost {
  id: string
  title: string
  content: string
}

// 2️⃣ الـ API
// packages/api-client/src/blog.client.ts
export const getPosts = async () => {
  const { data } = await http.get("/posts")
  return data
}

// 3️⃣ الصفحة
// apps/web/src/pages/Blog.tsx
import { useQuery } from "@tanstack/react-query"
import { getPosts } from "@workspace/api-client"
import { BlogPost } from "@workspace/types"

export function Blog() {
  const { data: posts } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  })

  return (
    <div className="container mx-auto">
      {posts?.map((post: BlogPost) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </article>
      ))}
    </div>
  )
}

// 4️⃣ إضافة المسار
// apps/web/src/routes/index.tsx
import { Blog } from "../pages/Blog"

export const routes = [
  { path: "blog", element: <Blog /> }
]
```

---

## 🔗 الروابط السريعة

📖 [USAGE_GUIDE.md](./USAGE_GUIDE.md)  
🏛️ [ARCHITECTURE.md](./ARCHITECTURE.md)  
📁 [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md)  
❓ [FAQ_AND_BEST_PRACTICES.md](./FAQ_AND_BEST_PRACTICES.md)  
🚀 [GETTING_STARTED.md](./GETTING_STARTED.md)  

---

## 📞 ساعات الذروة

```
أكثر الأشياء استخداماً:

1️⃣ استدعاء API              30%
2️⃣ إنشاء مكونات            25%
3️⃣ إدارة الحالة            20%
4️⃣ التوجيه والملاحة       15%
5️⃣ أمور أخرى              10%
```

---

## 🎓 الخطوة التالية؟

- [ ] قرأت هذه المرجعية؟
- [ ] جربت أول مثال؟
- [ ] اقرأ [USAGE_GUIDE.md](./USAGE_GUIDE.md) للمزيد

---

**آخر تحديث**: مايو 2026

</div>
