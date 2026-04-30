# 🏛️ البنية المعمارية - Architecture

<div dir="rtl">

توثيق شامل لبنية المشروع المعمارية والتنظيم الداخلي.

---

## 📊 رسم البنية العامة

```
┌─────────────────────────────────────────────────────────┐
│              🌐 APPLICATIONS (التطبيقات)              │
├──────────────────────┬──────────────────────────────────┤
│     WEB APP          │        ADMIN PANEL              │
│  (موقع عام)          │      (لوحة تحكم)               │
│  Port: 5173          │      Port: 5174                │
└──────────────────────┴──────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────────────────────┐
│         🎁 SHARED PACKAGES (الحزم المشتركة)           │
├─────────────┬──────────┬──────────┬────────┬───────────┤
│   @ws/ui    │ @ws/api  │ @ws/     │ @ws/  │ @ws/     │
│             │ -client  │ store    │ types │ locales  │
└─────────────┴──────────┴──────────┴────────┴───────────┘
                    ▼
┌─────────────────────────────────────────────────────────┐
│     🔧 BUILD TOOLS & INFRASTRUCTURE                    │
│  Turbo  |  Pnpm  |  Vite  |  TypeScript                │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 الطبقات المعمارية

### Tier 1: التطبيقات (Applications)

**الموقع**: `apps/web/` و `apps/admin/`

**المسؤوليات**:
- واجهات المستخدم النهائية
- التوجيه والملاحة
- سير العمل الخاص بالتطبيق
- صفحات مخصصة

**الملفات الرئيسية**:
```
app/
├── App.tsx              # مدخل التطبيق الرئيسي
├── main.tsx             # نقطة الدخول
└── bootstrap/           # التهيئة الأولية

components/
├── Header.tsx           # رأس الصفحة
├── Footer.tsx           # تذييل الصفحة
├── Layout.tsx           # القالب الأساسي
└── theme-provider.tsx   # مزود المظهر

pages/
├── Home.tsx             # الصفحة الرئيسية
├── About.tsx            # صفحة من نحن
└── Dashboard.tsx        # لوحة التحكم

routes/
├── index.tsx            # تعريف المسارات
├── guards/              # حراس المسارات (Auth)
└── layouts/             # قوالب المسارات

features/
├── auth/                # ميزة المصادقة
├── users/               # ميزة المستخدمين
└── products/            # ميزة المنتجات

lib/
├── router.ts            # إعدادات التوجيه
└── utils.ts             # برامج مساعدة
```

### Tier 2: الحزم المشتركة (Shared Packages)

#### 📚 @workspace/ui - مكتبة المكونات

**المسؤول**: واجهات المستخدم
**الموقع**: `packages/ui/`

```
src/
├── components/          # المكونات الأساسية
│   ├── button/
│   ├── input/
│   ├── card/
│   ├── form/
│   ├── dialog/
│   └── table/
├── hooks/               # React hooks مخصصة
│   ├── useMediaQuery
│   └── useLocalStorage
├── lib/                 # برامج مساعدة
│   ├── cn.ts            # دمج الفئات
│   └── utils.ts         # أدوات عامة
└── styles/              # الأنماط العامة
    ├── globals.css
    ├── colors.css
    └── animations.css
```

**المزايا**:
- كود موحد عبر التطبيقات
- قابل للتخصيص بسهولة
- مختبر ومستقر

#### 🌐 @workspace/api-client - عميل HTTP

**المسؤول**: اتصالات الخادم
**الموقع**: `packages/api-client/`

```
src/
├── index.ts             # نقطة الدخول الرئيسية
├── http.ts              # مثيل Axios
├── interceptors.ts      # معالجات الطلبات
├── queryClient.ts       # إعدادات React Query
└── admin/
    ├── levels.client.ts
    ├── users.client.ts
    └── products.client.ts
```

**أمثلة الاستخدام**:
```tsx
// تعريف الخدمة
export const getUsers = async () => {
  const { data } = await http.get("/users");
  return data;
};

// الاستخدام
const { data } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
});
```

#### 🏪 @workspace/store - إدارة الحالة

**المسؤول**: الحالة العامة للتطبيق
**الموقع**: `packages/store/`
**الأداة**: Zustand

```
src/
├── index.ts             # نقطة الدخول
├── auth.store.ts        # متجر المصادقة
├── useAppStore.ts       # الخطاف الرئيسي
└── types.ts             # أنواع المتجر
```

**هيكل المتجر**:
```tsx
interface AppState {
  // المتغيرات
  user: User | null;
  isAuthenticated: boolean;
  
  // الدوال
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

#### 🏷️ @workspace/types - الأنواع

**المسؤول**: تعريف الأنواع المشتركة
**الموقع**: `packages/types/`

```
src/
├── index.ts             # نقطة الدخول
├── api.ts               # أنواع API
├── auth.types.ts        # أنواع المصادقة
├── user.ts              # نوع المستخدم
├── product.types.ts     # نوع المنتج
└── level.types.ts       # نوع المستوى
```

**الهيكل الموصى به**:
```tsx
// api.ts
export interface ApiResponse<T> {
  data: T;
  message: string;
  status: "success" | "error";
}

// user.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export type UserRole = "admin" | "user" | "guest";
```

#### 🌍 @workspace/locales - الترجمات

**المسؤول**: دعم اللغات
**الموقع**: `packages/locales/`

```
src/
├── index.ts             # دالة t() الرئيسية
├── ar/                  # ملفات العربية
│   ├── app.ts
│   ├── auth.ts
│   └── errors.ts
└── en/                  # ملفات الإنجليزية
    ├── app.ts
    ├── auth.ts
    └── errors.ts
```

**نمط الاستخدام**:
```tsx
// src/ar/app.ts
export const ar = {
  welcome: "مرحبا",
  login: "تسجيل الدخول",
  logout: "تسجيل الخروج",
};

// في المكون
const { t } = useLocales();
return <h1>{t("welcome")}</h1>;
```

---

## 🔄 تدفق البيانات

```
┌─────────────────────────────────────────────────────────┐
│                   React Component                       │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────┐
    │   Call API Function        │
    │  (from @workspace/api-     │
    │   client)                  │
    └────────────────┬───────────┘
                     │
                     ▼
    ┌────────────────────────────┐
    │   HTTP Interceptor         │
    │   (Add Auth Token, etc)    │
    └────────────────┬───────────┘
                     │
                     ▼
    ┌────────────────────────────┐
    │   Axios Request            │
    │   (to Backend API)         │
    └────────────────┬───────────┘
                     │
                     ▼
    ┌────────────────────────────┐
    │   React Query Cache        │
    │   (store & manage data)    │
    └────────────────┬───────────┘
                     │
                     ▼
    ┌────────────────────────────┐
    │   Update Component State   │
    │   (Zustand store if needed)│
    └────────────────┬───────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│            Re-render Component                          │
└─────────────────────────────────────────────────────────┘
```

---

## 📋 التبعيات (Dependencies)

### التطبيقات (apps/)

```json
{
  "react": "^19.2.5",
  "react-router-dom": "^7.14.0",
  "@tanstack/react-query": "^5.90.21",
  "@hookform/resolvers": "^5.2.2",
  "zod": "^3.25.76",
  "sonner": "^2.0.7",
  "tailwindcss": "^4.2.2"
}
```

### الحزم المشتركة (packages/)

```json
{
  "@workspace/ui": "workspace:*",
  "@workspace/api-client": "workspace:*",
  "@workspace/store": "workspace:*",
  "@workspace/types": "workspace:*",
  "@workspace/locales": "workspace:*"
}
```

---

## 🛠️ سير العمل (Workflow)

### إنشاء ميزة جديدة

```
1. تعريف النوع
   └─ packages/types/src/myfeature.types.ts

2. إنشاء عميل API
   └─ packages/api-client/src/features/myfeature.client.ts

3. إنشاء مكونات UI
   └─ packages/ui/src/components/MyFeature/

4. إنشاء متجر إذا لزم
   └─ packages/store/src/myfeature.store.ts

5. دمج في التطبيق
   └─ apps/web/src/features/myfeature/
   └─ apps/web/src/pages/MyFeaturePage.tsx
```

### مثال عملي: ميزة المستخدمين

**الخطوة 1**: تعريف النوع
```tsx
// packages/types/src/user.ts
export interface User {
  id: string;
  name: string;
  email: string;
}
```

**الخطوة 2**: عميل API
```tsx
// packages/api-client/src/admin/users.client.ts
export const getUsers = async () => {
  const { data } = await http.get<User[]>("/users");
  return data;
};
```

**الخطوة 3**: المكون
```tsx
// packages/ui/src/components/UserTable.tsx
export function UserTable({ users }: { users: User[] }) {
  return (
    <table>
      {users.map(user => (
        <tr key={user.id}>{user.name}</tr>
      ))}
    </table>
  );
}
```

**الخطوة 4**: الصفحة
```tsx
// apps/web/src/pages/UsersPage.tsx
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@workspace/api-client";
import { UserTable } from "@workspace/ui/components/UserTable";

export function UsersPage() {
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  return <UserTable users={users} />;
}
```

---

## 🎁 مزايا هذه البنية

✅ **قابلية إعادة الاستخدام** - كود موحد بين التطبيقات
✅ **الصيانة** - سهولة البحث عن الأكواد ذات الصلة
✅ **التوسعة** - إضافة تطبيقات جديدة بسهولة
✅ **الاختبار** - حزم منفصلة يمكن اختبارها بشكل مستقل
✅ **الأداء** - Turbo يسمح بـ incremental builds
✅ **أمان النوع** - TypeScript في كل مكان
✅ **الترجمات** - دعم متعدد اللغات من البداية

---

## 📚 الملفات التالية

- [USAGE_GUIDE.md](./USAGE_GUIDE.md) - دليل الاستخدام
- [README.md](./README.md) - البدء السريع

</div>
