# 🚀 دليل البدء السريع للمطورين

<div dir="rtl">

دليل خطوة بخطوة للبدء بسرعة في المشروع.

---

## ⏱️ 5 دقائق: التثبيت والتشغيل

### الخطوة 1: متطلبات النظام

```bash
# تحقق من إصدار Node.js
node --version    # يجب أن يكون >= 20

# تحقق من pnpm
pnpm --version    # يجب أن يكون >= 9.15
```

**إذا لم تكن لديك**:
```bash
# تثبيت Node.js من https://nodejs.org
# أو باستخدام:
winget install nodejs              # Windows
brew install node                  # macOS
sudo apt install nodejs npm        # Ubuntu

# تثبيت pnpm
npm install -g pnpm@9.15.9
```

### الخطوة 2: استنساخ المشروع

```bash
git clone <repository-url> my-project
cd my-project
```

### الخطوة 3: تثبيت الحزم

```bash
pnpm install
```

**الوقت المتوقع**: 2-3 دقائق 🕐

### الخطوة 4: تشغيل التطبيق

```bash
# تشغيل جميع التطبيقات
pnpm dev
```

**ستظهر رسائل مثل**:
```
- Local:   http://localhost:5173/ (web)
- Local:   http://localhost:5174/ (admin)
```

### الخطوة 5: فتح المتصفح

- **Web**: http://localhost:5173/
- **Admin**: http://localhost:5174/

✅ **تم! تطبيقك جاهز!**

---

## 📚 15 دقيقة: فهم البنية

### أين أجد الملفات؟

```
أين تريد أن تعدل؟

الموقع العام (web):
→ apps/web/src/

لوحة التحكم (admin):
→ apps/admin/src/

مكونات مشتركة:
→ packages/ui/src/

أنواع TypeScript:
→ packages/types/src/

اتصالات الخادم:
→ packages/api-client/src/

إدارة الحالة:
→ packages/store/src/

الترجمات:
→ packages/locales/src/
```

### تحديث بسيط: تغيير الرسالة الرئيسية

**الملف**: `apps/web/src/pages/Home.tsx`

```tsx
export function Home() {
  return (
    <div className="text-center p-10">
      {/* غير هذا النص */}
      <h1 className="text-4xl font-bold">مرحبا بك</h1>
      <p>أهلا وسهلا في موقعك!</p>
    </div>
  )
}
```

💾 **الملف يُحفظ تلقائياً** والمتصفح يُحدّث نفسه!

---

## 🎨 30 دقيقة: إضافة صفحة جديدة

### الخطوة 1: إنشاء الصفحة

**الملف**: `apps/web/src/pages/Services.tsx`

```tsx
export function Services() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">خدماتنا</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg">
          <h2 className="font-bold mb-2">خدمة 1</h2>
          <p>وصف الخدمة الأولى</p>
        </div>
        
        <div className="p-4 border rounded-lg">
          <h2 className="font-bold mb-2">خدمة 2</h2>
          <p>وصف الخدمة الثانية</p>
        </div>
        
        <div className="p-4 border rounded-lg">
          <h2 className="font-bold mb-2">خدمة 3</h2>
          <p>وصف الخدمة الثالثة</p>
        </div>
      </div>
    </div>
  )
}
```

### الخطوة 2: إضافة المسار

**الملف**: `apps/web/src/routes/index.tsx`

```tsx
import { Services } from "../pages/Services"

export const routes = [
  // المسارات الأخرى...
  {
    path: "services",
    element: <Services />
  }
]
```

### الخطوة 3: إضافة الرابط في القائمة

**الملف**: `apps/web/src/components/Header.tsx`

```tsx
export function Header() {
  return (
    <header>
      <nav>
        <Link to="/">الرئيسية</Link>
        <Link to="/about">عن</Link>
        <Link to="/services">خدمات</Link>  {/* أضفنا هذا */}
      </nav>
    </header>
  )
}
```

✅ **تم! صفحة جديدة جاهزة على `/services`**

---

## 🔌 45 دقيقة: استدعاء API

### الخطوة 1: إنشاء نوع

**الملف**: `packages/types/src/index.ts`

```tsx
export interface Product {
  id: string
  title: string
  price: number
  image: string
}
```

### الخطوة 2: إنشاء عميل API

**الملف**: `packages/api-client/src/products.client.ts`

```tsx
import { http } from "./http"
import { Product } from "@workspace/types"

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await http.get("/products")
  return data
}

export const getProduct = async (id: string): Promise<Product> => {
  const { data } = await http.get(`/products/${id}`)
  return data
}

export const createProduct = async (product: Omit<Product, "id">) => {
  const { data } = await http.post("/products", product)
  return data
}
```

### الخطوة 3: تصديره من index.ts

**الملف**: `packages/api-client/src/index.ts`

```tsx
export * from "./products.client"
```

### الخطوة 4: استخدامه في صفحة

**الملف**: `apps/web/src/pages/Products.tsx`

```tsx
import { useQuery } from "@tanstack/react-query"
import { getProducts } from "@workspace/api-client"
import { Product } from "@workspace/types"

export function Products() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  })

  if (isLoading) return <div>جاري التحميل...</div>
  if (error) return <div>حدث خطأ: {error.message}</div>

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">المنتجات</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products?.map((product: Product) => (
          <div key={product.id} className="border rounded-lg p-4">
            <img src={product.image} alt={product.title} className="w-full h-48 object-cover rounded" />
            <h2 className="font-bold mt-2">{product.title}</h2>
            <p className="text-lg font-semibold text-green-600">{product.price} ر.س</p>
          </div>
        ))}
      </div>
    </div>
  )
}
```

✅ **تم! الآن تجلب البيانات من API!**

---

## 🏪 60 دقيقة: حفظ الحالة

### الخطوة 1: إنشاء متجر

**الملف**: `packages/store/src/products.store.ts`

```tsx
import { create } from "zustand"
import { Product } from "@workspace/types"

interface ProductStore {
  // المتغيرات
  favorites: Product[]
  
  // الدوال
  addFavorite: (product: Product) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

export const useProductStore = create<ProductStore>((set, get) => ({
  favorites: [],
  
  addFavorite: (product) => set((state) => ({
    favorites: [...state.favorites, product]
  })),
  
  removeFavorite: (id) => set((state) => ({
    favorites: state.favorites.filter(p => p.id !== id)
  })),
  
  isFavorite: (id) => get().favorites.some(p => p.id === id)
}))
```

### الخطوة 2: استخدامه في مكون

```tsx
import { useProductStore } from "@workspace/store"

function ProductCard({ product }) {
  const { isFavorite, addFavorite, removeFavorite } = useProductStore()
  const liked = isFavorite(product.id)

  const toggleFavorite = () => {
    if (liked) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  return (
    <div className="border rounded-lg p-4">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.price}</p>
      
      <button
        onClick={toggleFavorite}
        className={liked ? "text-red-500" : "text-gray-400"}
      >
        ❤️ {liked ? "أزل المفضلة" : "أضف للمفضلة"}
      </button>
    </div>
  )
}
```

✅ **تم! يمكنك الآن حفظ المفضلات!**

---

## 🛠️ الأوامر الأساسية

```bash
# التطوير
pnpm dev              # تشغيل الكل
pnpm dev:web          # web فقط
pnpm dev:admin        # admin فقط

# البناء
pnpm build            # بناء الكل
pnpm build:web        # web فقط

# التحقق والتنسيق
pnpm lint             # فحص الأخطاء
pnpm format           # تنسيق الأكواد
pnpm typecheck        # فحص النوع

# التنظيف
pnpm clean            # حذف ملفات مؤقتة
```

---

## 📖 المراجع

عندما تحتاج لمزيد من المعلومات، اقرأ:

1. **[USAGE_GUIDE.md](./USAGE_GUIDE.md)** - دليل الاستخدام الشامل
2. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - فهم البنية المعمارية
3. **[FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md)** - شرح المجلدات
4. **[FAQ_AND_BEST_PRACTICES.md](./FAQ_AND_BEST_PRACTICES.md)** - أسئلة وممارسات

---

## ❓ استكشاف الأخطاء الشائعة

### المشكلة: `pnpm: command not found`
```bash
✅ الحل:
npm install -g pnpm@9.15.9
```

### المشكلة: `Module not found`
```bash
✅ الحل:
pnpm install
# ثم إعادة تشغيل المحرر
```

### المشكلة: Port مشغول
```bash
✅ الحل:
# غير المنفذ في vite.config.ts
server: {
  port: 5175  // غير هنا
}
```

### المشكلة: Hot Reload لا يعمل
```bash
✅ الحل:
# أعد تشغيل الخادم
# اضغط Ctrl+C
pnpm dev
```

---

## 🎓 الخطوات التالية

بعد إتقانك للأساسيات:

1. ✅ تعلم **React Router** للتوجيه المتقدم
2. ✅ تعلم **React Query** لإدارة البيانات
3. ✅ تعلم **Zustand** لإدارة الحالة
4. ✅ تعلم **Tailwind CSS** للتصميم
5. ✅ اقرأ **أفضل الممارسات** في FAQ

---

## 🚀 نصيحة ذهبية

**اقضِ وقتاً في فهم البنية المعمارية أولاً**
لن تندم على هذا الوقت! سيوفر عليك ساعات من الارتباك لاحقاً.

---

**نتمنى لك رحلة تطوير رائعة! 🎉**

آخر تحديث: مايو 2026

</div>
