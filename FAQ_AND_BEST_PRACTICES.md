# ❓ الأسئلة الشائعة وأفضل الممارسات

<div dir="rtl">

إجابات شاملة على الأسئلة الشائعة وأفضل الممارسات في استخدام القالب.

---

## 🤔 الأسئلة الشائعة

### س1: أين أضع المكونات الجديدة؟

**الإجابة**: يعتمد على نطاق الاستخدام:

```
المكون مشترك بين web و admin؟
└─ packages/ui/src/components/MyComponent/

المكون خاص بـ web فقط؟
└─ apps/web/src/components/MyComponent/

المكون خاص بـ admin فقط؟
└─ apps/admin/src/components/MyComponent/
```

### س2: كيف أضيف استدعاء API جديد؟

**الإجابة**:

```tsx
// 1. إنشاء الملف
// packages/api-client/src/features/myfeature.client.ts

import { http } from "../http";
import { MyData } from "@workspace/types";

export const getMyData = async (): Promise<MyData[]> => {
  const { data } = await http.get("/my-data");
  return data;
};

// 2. تصديره من index.ts
export * from "./features/myfeature.client";

// 3. الاستخدام في المكون
import { getMyData } from "@workspace/api-client";
import { useQuery } from "@tanstack/react-query";

const { data } = useQuery({
  queryKey: ["myData"],
  queryFn: getMyData,
});
```

### س3: كيف أستخدم متغيرات البيئة؟

**الإجابة**:

```bash
# أنشئ ملف .env.local في التطبيق
# apps/web/.env.local
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=My App
VITE_DEBUG=true
```

```tsx
// استخدمها في الكود
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;

// في وقت التطوير والإنتاج
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;
```

### س4: كيف أضيف middleware للمصادقة؟

**الإجابة**:

```tsx
// packages/api-client/src/interceptors.ts
import { http } from "./http";

export const setupInterceptors = () => {
  http.interceptors.request.use((config) => {
    // الحصول على التوكن من المتجر
    const token = localStorage.getItem("authToken");
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  });

  http.interceptors.response.use(
    (response) => response,
    (error) => {
      // معالجة أخطاء 401
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );
};

// تشغيلها في app/main.tsx
import { setupInterceptors } from "@workspace/api-client";
setupInterceptors();
```

### س5: كيف أشارك الحالة بين التطبيقات؟

**الإجابة**: استخدم Zustand store:

```tsx
// packages/store/src/auth.store.ts
import { create } from "zustand";

interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  setAuth: (token, user) => set({ token, user }),
  logout: () => set({ token: null, user: null }),
}));

// استخدمها في أي مكان
import { useAuthStore } from "@workspace/store";

function Header() {
  const { user, logout } = useAuthStore();
  return (
    <div>
      {user && <span>مرحبا {user.name}</span>}
      <button onClick={logout}>خروج</button>
    </div>
  );
}
```

### س6: كيف أضيف لغة جديدة؟

**الإجابة**:

```
1. أنشئ مجلد جديد
   packages/locales/src/fr/

2. أنشئ ملفات الترجمة
   app.ts, auth.ts, etc.

3. أضفها إلى index.ts
   export { fr } from "./fr/app";
```

### س7: هل يمكن إضافة تطبيق جديد؟

**الإجابة**: نعم، بسهولة:

```bash
# 1. انسخ مشروع web الموجود
cp -r apps/web apps/mobile

# 2. حدث اسم المشروع في package.json
# "name": "mobile"

# 3. حدث المنفذ في vite.config.ts
server: {
  port: 5175,
}

# 4. شغله
pnpm dev:mobile
```

### س8: كيف أحسّن الأداء؟

**الإجابة**:

```tsx
// 1. استخدم React.memo
export const MyComponent = memo(({ data }) => {
  return <div>{data}</div>;
});

// 2. استخدم staleTime في React Query
useQuery({
  queryKey: ["data"],
  queryFn: fetchData,
  staleTime: 1000 * 60 * 5, // 5 دقائق
});

// 3. استخدم suspense
const MyComponent = lazy(() => import("./MyComponent"));

<Suspense fallback={<Loading />}>
  <MyComponent />
</Suspense>

// 4. تجنب إعادة التصيير غير الضرورية
const memoValue = useMemo(() => expensiveCalculation(), [dep]);
```

### س9: كيف أشغل الاختبارات؟

**الإجابة**: إضافة Jest/Vitest (لم يكن موجود بالقالب):

```bash
# تثبيت
pnpm add -D vitest @testing-library/react

# إنشاء ملف اختبار
# src/components/Button.test.tsx

import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

test("renders button", () => {
  render(<Button>Click</Button>);
  expect(screen.getByText("Click")).toBeInTheDocument();
});

# التشغيل
pnpm test
```

### س10: كيف أنشر إلى الإنتاج؟

**الإجابة**:

```bash
# 1. بناء التطبيق
pnpm build

# النتيجة في: apps/web/dist و apps/admin/dist

# 2. اختبار البناء محلياً
pnpm preview

# 3. نشر الملفات إلى خادم (Netlify, Vercel, إلخ)
# - اختر مجلد dist
# - سجل الأوامر
```

---

## ✅ أفضل الممارسات

### 1️⃣ هيكل المجلدات

```
✅ افعل
apps/web/src/
├── features/          # المميزات
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types.ts
│   └── products/
├── pages/             # الصفحات
└── lib/               # الأدوات

❌ لا تفعل
apps/web/src/
├── components/        # مخلوط بدون تنظيم
├── auth/
├── products/
└── pages/
```

### 2️⃣ تسمية الملفات

```
✅ افعل
- UserCard.tsx         # مكون → PascalCase
- useUsers.ts          # hook → camelCase
- user.types.ts        # نوع → lowercase
- user.store.ts        # متجر → lowercase

❌ لا تفعل
- user-card.tsx        # المكون يجب PascalCase
- use_users.ts         # snake_case في JS
- User.types.ts        # النوع يجب lowercase
- UserStore.ts         # المتجر يجب lowercase
```

### 3️⃣ استيراد الملفات

```
✅ افعل
import { Button } from "@workspace/ui/components/button";
import { User } from "@workspace/types";
import { useAuthStore } from "@workspace/store";
import { getUsers } from "@workspace/api-client";

❌ لا تفعل
import { Button } from "../../../packages/ui/src/components/button";
import Button from "@workspace/ui";  // غير محدد
import * as store from "@workspace/store";  // لا تستخدم *
```

### 4️⃣ إدارة الحالة

```tsx
✅ افعل
// للحالة العامة
const { user } = useAppStore();

// للبيانات من الخادم
const { data: users } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
});

// للحالة المحلية فقط
const [isOpen, setIsOpen] = useState(false);

❌ لا تفعل
// لا تحفظ بيانات الخادم في Zustand
const store = create(() => ({
  users: [],  // ❌ استخدم React Query بدلاً من ذلك
}));

// لا تستخدم localStorage مباشرة
const token = localStorage.getItem("token");  // ❌
// استخدم متجر يتعامل معه
```

### 5️⃣ معالجة الأخطاء

```tsx
✅ افعل
const { data, error, isLoading } = useQuery({
  queryKey: ["users"],
  queryFn: getUsers,
});

if (isLoading) return <Loading />;
if (error) return <Error message={error.message} />;

return <UserList users={data} />;

❌ لا تفعل
try {
  const data = await getUsers();  // ❌ لا تستخدم async/await مع useQuery
} catch (e) {
  // معالجة يدوية
}
```

### 6️⃣ التصميم المستجيب

```tsx
✅ افعل
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* استخدم Tailwind responsive classes */}
</div>

❌ لا تفعل
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
  {/* لا تستخدم inline styles للتصميم المستجيب */}
</div>
```

### 7️⃣ الأنواع والـ Generics

```tsx
✅ افعل
// حدد الأنواع بوضوح
const { data: users } = useQuery<User[]>({
  queryKey: ["users"],
  queryFn: getUsers,
});

// استخدم interfaces لـ Objects
interface UserFormData {
  name: string;
  email: string;
}

❌ لا تفعل
const data: any = ...;  // لا تستخدم any
const obj: {} = ...;    // {} ليست محددة
```

### 8️⃣ التعليقات والتوثيق

```tsx
✅ افعل
/**
 * ينوب عن جلب المستخدمين من الخادم
 * @returns قائمة المستخدمين
 */
export const getUsers = async (): Promise<User[]> => {
  // التنفيذ
};

❌ لا تفعل
// احصل على المستخدمين  ← تعليق غير مفيد
const getUsers = () => { ... };
```

### 9️⃣ متغيرات البيئة

```
✅ افعل
# .env.local (مثال)
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=My App

# لا تلتزمه إلى git

❌ لا تفعل
# لا تضع كلمات المرور مباشرة
VITE_SECRET_KEY=your-secret-key  ← ❌

# لا تلتزم البيانات الحساسة
git add .env.local  ← ❌
```

### 🔟 الأداء والتحسينات

```tsx
✅ افعل
// تحميل ديناميكي
const Admin = lazy(() => import("./pages/Admin"));

// إعادة استخدام الاستعلامات
const queryClient = new QueryClient();
<QueryClientProvider client={queryClient}>
  {/* تطبيقك */}
</QueryClientProvider>

// تخزين مؤقت للبيانات
staleTime: 1000 * 60 * 5,  // لا تعيد الجلب لمدة 5 دقائق

❌ لا تفعل
// جلب البيانات في كل مرة
const { refetch: refetchEveryTime } = useQuery(...);

// إنشاء مثيل queryClient جديد في كل render
const queryClient = new QueryClient();  ← ❌
```

---

## 🚀 نصائح الإنتاج

### قبل النشر

```bash
✅ تحقق من:
- pnpm typecheck    # لا أخطاء TypeScript
- pnpm lint         # لا مشاكل بالأكواد
- pnpm build        # بناء ناجح
- اختبر محلياً: pnpm preview
```

### متغيرات الإنتاج

```bash
# .env.production
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=Production App
# لا تضع أسرار هنا - استخدم المتغيرات على الخادم
```

### تحسينات إضافية

```tsx
// استخدم Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}

// استخدم Lazy Loading
const Images = lazy(() => import("./Images"));
```

---

## 🔗 موارد مفيدة

- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Query Docs](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)

---

**آخر تحديث**: مايو 2026

</div>
