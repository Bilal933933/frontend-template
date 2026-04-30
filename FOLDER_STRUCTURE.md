# 📁 شرح بنية المجلدات التفصيلية

<div dir="rtl">

شرح مفصل لكل مجلد وملف في المشروع.

---

## 🏠 الجذر (Root Level)

```
client/
├── 📄 package.json               # حزم الـ dependencies الرئيسية
├── 📄 pnpm-lock.yaml            # قفل الإصدارات (Don't edit)
├── 📄 pnpm-workspace.yaml       # إعدادات workspace
├── 📄 tsconfig.json             # إعدادات TypeScript الرئيسية
├── 📄 turbo.json                # إعدادات Turbo للـ tasks
├── 📄 README.md                 # البدء السريع
├── 📄 USAGE_GUIDE.md            # دليل الاستخدام الشامل
├── 📄 ARCHITECTURE.md           # البنية المعمارية
├── 📄 FAQ_AND_BEST_PRACTICES.md # أسئلة شائعة وممارسات
├── .gitignore                   # ملفات مستبعدة من git
├── .prettierrc                  # إعدادات Prettier
└── eslint.config.js             # إعدادات ESLint
```

### شرح الملفات الرئيسية

#### `package.json`
```json
{
  "name": "client",
  "version": "0.0.1",
  "private": true,
  // المشروع خاص ولن يُنشر على npm
  
  "scripts": {
    "dev": "turbo dev",           // تشغيل التطوير
    "build": "turbo build",       // البناء للإنتاج
    "lint": "turbo lint",         // فحص الأخطاء
    "format": "turbo format",     // تنسيق الأكواد
    "clean": "turbo clean"        // تنظيف الملفات المؤقتة
  },
  
  "devDependencies": {
    "turbo": "^2.9.5",
    "typescript": "5.9.3"
    // أدوات التطوير فقط
  },
  
  "packageManager": "pnpm@9.15.9",
  "engines": {
    "node": ">=20"                // متطلبات النظام
  }
}
```

#### `pnpm-workspace.yaml`
```yaml
packages:
  - 'apps/*'        # مجلد التطبيقات
  - 'packages/*'    # مجلد الحزم المشتركة
```

#### `turbo.json`
يحدد المهام والتبعيات بين المشاريع:
```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"],    // بناء التبعيات أولاً
      "outputs": ["dist/**"]      // الملفات الناتجة
    },
    "dev": {
      "cache": false,             // لا تخزن مؤقتاً
      "persistent": true          // مستمر أثناء التطوير
    }
  }
}
```

---

## 📚 مجلد apps/ (التطبيقات)

```
apps/
├── web/                         # موقع عام
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx           # مدخل التطبيق
│   │   │   └── main.tsx          # نقطة الدخول
│   │   ├── components/
│   │   │   ├── Footer.tsx        # تذييل الصفحة
│   │   │   ├── Header.tsx        # رأس الصفحة
│   │   │   ├── Layout.tsx        # القالب العام
│   │   │   └── theme-provider.tsx # مزود المظهر
│   │   ├── features/
│   │   │   ├── auth/             # ميزة المصادقة
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   └── types.ts
│   │   │   ├── products/         # ميزة المنتجات
│   │   │   └── users/            # ميزة المستخدمين
│   │   ├── pages/
│   │   │   ├── About.tsx         # صفحة عن
│   │   │   ├── Home.tsx          # الصفحة الرئيسية
│   │   │   ├── Products.tsx      # صفحة المنتجات
│   │   │   └── Auth/             # صفحات المصادقة
│   │   ├── routes/
│   │   │   ├── index.tsx         # تعريف المسارات
│   │   │   ├── guards/           # حراس المسارات (Auth)
│   │   │   └── layouts/          # قوالب المسارات
│   │   └── lib/
│   │       ├── router.ts         # إعدادات Router
│   │       └── constants.ts      # ثوابت عامة
│   ├── public/                   # ملفات ثابتة
│   │   └── index.html            # HTML الرئيسي
│   ├── .env.example              # مثال متغيرات البيئة
│   ├── .env.local                # متغيرات محلية (git ignored)
│   ├── index.html                # قالب HTML
│   ├── vite.config.ts            # إعدادات Vite
│   ├── tsconfig.json             # إعدادات TypeScript المحلية
│   ├── eslint.config.js          # إعدادات ESLint المحلية
│   ├── components.json           # إعدادات shadcn/ui
│   └── package.json              # حزم web
│
└── admin/                        # لوحة التحكم
    └── src/ (نفس البنية)
```

### شرح مجلدات web/src/

#### ✅ `/app`
- **App.tsx**: المكون الرئيسي
- **main.tsx**: نقطة الدخول (ReactDOM.render)

**مثال**:
```tsx
// main.tsx
import React from "react"
import ReactDOM from "react-dom/client"
import App from "./app/App"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// App.tsx
import { Router } from "./routes"
import { AuthProvider } from "./features/auth"
import { ThemeProvider } from "./components/theme-provider"

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </ThemeProvider>
  )
}
```

#### ✅ `/components`
مكونات محلية عامة (Header, Footer, Layout):
```tsx
// Header.tsx
export function Header() {
  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto flex items-center justify-between">
        <h1>Logo</h1>
        <NavMenu />
      </nav>
    </header>
  )
}

// Layout.tsx
export function Layout({ children }) {
  return (
    <div>
      <Header />
      <main className="container mx-auto">{children}</main>
      <Footer />
    </div>
  )
}
```

#### ✅ `/features`
كل ميزة في مجلد منفصل:
```
features/
├── auth/
│   ├── components/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── hooks/
│   │   └── useAuth.ts
│   ├── types.ts
│   └── index.ts          # export من هنا
│
├── products/
│   ├── components/
│   ├── hooks/
│   └── types.ts
│
└── users/
    ├── components/
    ├── hooks/
    └── types.ts
```

#### ✅ `/pages`
صفحات التطبيق الرئيسية:
```tsx
// Home.tsx
import { Hero } from "../components/Hero"
import { FeaturedProducts } from "../features/products"

export function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
    </div>
  )
}

// About.tsx
export function About() {
  return (
    <div>
      <h1>من نحن</h1>
      {/* content */}
    </div>
  )
}
```

#### ✅ `/routes`
إدارة التوجيه:
```tsx
// routes/index.tsx
import { createBrowserRouter } from "react-router-dom"
import { Home, About, Products } from "../pages"
import { ProtectedRoute } from "./guards"
import { AdminLayout } from "./layouts"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "products", element: <Products /> },
    ]
  },
  {
    path: "/admin",
    element: <ProtectedRoute><AdminLayout /></ProtectedRoute>,
    children: [
      // صفحات إدارية
    ]
  }
])
```

#### ✅ `/lib`
برامج مساعدة وأدوات:
```tsx
// lib/router.ts
export const routeConfig = {
  HOME: "/",
  ABOUT: "/about",
  PRODUCTS: "/products",
  ADMIN: "/admin"
}

// lib/constants.ts
export const API_TIMEOUT = 30000
export const MAX_FILE_SIZE = 5 * 1024 * 1024
```

---

## 📦 مجلد packages/ (الحزم المشتركة)

```
packages/
├── ui/                          # مكتبة المكونات
├── api-client/                  # عميل HTTP
├── store/                       # إدارة الحالة
├── types/                       # الأنواع
└── locales/                     # الترجمات
```

### 1️⃣ `packages/ui/`

```
ui/
├── src/
│   ├── components/              # مكونات shadcn/ui
│   │   ├── button/
│   │   │   ├── button.tsx       # المكون
│   │   │   └── index.ts         # التصدير
│   │   ├── input/
│   │   ├── card/
│   │   ├── form/
│   │   ├── dialog/
│   │   └── ... (مكونات أخرى)
│   ├── hooks/                   # React hooks مخصصة
│   │   ├── useMediaQuery.ts
│   │   ├── useLocalStorage.ts
│   │   └── index.ts
│   ├── lib/
│   │   ├── cn.ts                # دمج الفئات
│   │   └── utils.ts
│   └── styles/
│       ├── globals.css          # أنماط عامة
│       ├── colors.css
│       └── animations.css
├── components.json              # إعدادات shadcn
├── tailwind.config.ts           # إعدادات Tailwind
├── tsconfig.json
└── package.json
```

**مثال استخدام**:
```tsx
// في أي تطبيق
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/cn"

export function MyComponent() {
  return (
    <Button className={cn("text-lg", "font-bold")}>
      اضغط
    </Button>
  )
}
```

### 2️⃣ `packages/api-client/`

```
api-client/
├── src/
│   ├── index.ts                 # نقطة الدخول الرئيسية
│   ├── http.ts                  # إعدادات Axios
│   ├── interceptors.ts          # معالجات الطلبات
│   ├── queryClient.ts           # إعدادات React Query
│   ├── admin/
│   │   ├── levels.client.ts
│   │   ├── users.client.ts
│   │   └── products.client.ts
│   ├── auth/
│   │   └── auth.client.ts
│   └── utils/
│       └── getErrorMessage.ts
├── tsconfig.json
└── package.json
```

**ملف http.ts**:
```tsx
import axios from "axios"

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  timeout: 30000,
})
```

**ملف interceptors.ts**:
```tsx
export const setupInterceptors = () => {
  http.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
}
```

**مثال عميل**:
```tsx
// admin/users.client.ts
import { http } from "../http"
import { User } from "@workspace/types"

export const getUsers = async () => {
  const { data } = await http.get<User[]>("/users")
  return data
}

export const createUser = async (user: Omit<User, "id">) => {
  const { data } = await http.post<User>("/users", user)
  return data
}
```

### 3️⃣ `packages/store/`

```
store/
├── src/
│   ├── index.ts                 # نقطة الدخول
│   ├── auth.store.ts            # متجر المصادقة
│   ├── useAppStore.ts           # متجر عام
│   └── types.ts                 # أنواع المتجر
├── tsconfig.json
└── package.json
```

**مثال متجر**:
```tsx
// auth.store.ts
import { create } from "zustand"
import { User } from "@workspace/types"

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  
  setAuth: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  
  setAuth: (user, token) => set({
    user,
    token,
    isAuthenticated: true,
  }),
  
  logout: () => set({
    user: null,
    token: null,
    isAuthenticated: false,
  }),
}))

// الاستخدام
function Header() {
  const { user, logout } = useAuthStore()
  
  return (
    <header>
      {user && <span>مرحبا {user.name}</span>}
      <button onClick={logout}>خروج</button>
    </header>
  )
}
```

### 4️⃣ `packages/types/`

```
types/
├── src/
│   ├── index.ts                 # نقطة الدخول
│   ├── api.ts                   # أنواع API
│   ├── auth.types.ts            # أنواع المصادقة
│   ├── user.ts                  # نوع المستخدم
│   ├── product.types.ts         # نوع المنتج
│   └── level.types.ts           # نوع المستوى
├── tsconfig.json
└── package.json
```

**مثال أنواع**:
```tsx
// api.ts
export interface ApiResponse<T> {
  data: T
  message: string
  status: "success" | "error"
}

// user.ts
export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "guest"
  createdAt: Date
}

// product.types.ts
export interface Product {
  id: string
  title: string
  description: string
  price: number
  image: string
}
```

### 5️⃣ `packages/locales/`

```
locales/
├── src/
│   ├── index.ts                 # نقطة الدخول
│   ├── en/
│   │   ├── app.ts               # ترجمة عامة
│   │   ├── auth.ts              # ترجمة المصادقة
│   │   └── errors.ts            # رسائل الأخطاء
│   ├── ar/
│   │   ├── app.ts
│   │   ├── auth.ts
│   │   └── errors.ts
│   └── admin/                   # ترجمات إضافية
│       ├── en/
│       └── ar/
├── tsconfig.json
└── package.json
```

**مثال ترجمة**:
```tsx
// ar/app.ts
export const ar = {
  welcome: "مرحبا",
  login: "تسجيل الدخول",
  logout: "تسجيل الخروج",
  loading: "جاري التحميل...",
  error: "حدث خطأ",
}

// en/app.ts
export const en = {
  welcome: "Welcome",
  login: "Login",
  logout: "Logout",
  loading: "Loading...",
  error: "An error occurred",
}

// index.ts
export * from "./ar/app"
export * from "./en/app"
```

---

## 📊 ملخص الأدوار

| المجلد | الدور | الملكية |
|-------|------|--------|
| `apps/web` | موقع عام | عام |
| `apps/admin` | لوحة تحكم | إدارية |
| `packages/ui` | مكونات مشتركة | مشترك |
| `packages/api-client` | اتصالات خادم | مشترك |
| `packages/store` | حالة عامة | مشترك |
| `packages/types` | أنواع مشتركة | مشترك |
| `packages/locales` | ترجمات | مشترك |

---

## 🔄 تدفق الملفات

```
📝 الكود تكتبه هنا ↓

apps/web/src/pages/Users.tsx
    ↓
استيراد من الحزم المشتركة
    ↓
@workspace/ui/components/Button
@workspace/api-client/admin/users.client
@workspace/types/user
@workspace/store/useAppStore
@workspace/locales/ar/app
    ↓
يتم دمج الحزم في عملية البناء
    ↓
🎁 النتيجة النهائية: dist/
```

---

**آخر تحديث**: مايو 2026

</div>
