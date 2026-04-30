// pages - auth
import { LoginPage } from "@/pages/Auth/LoginPage";
import { RegisterPage } from "@/pages/Auth/RegisterPage";
import { ForgotPasswordPage } from "@/pages/Auth/ForgotPasswordPage";

// pages - main
import { Home } from "@/pages/Home";
// import { About } from "@/pages/About";
import { Products } from "@/pages/Products";

// layouts
import { MainLayout } from "@/routes/layouts/MainLayout";
import { AuthLayout } from "@/routes/layouts/AuthLayout";

// guards
import { AuthGuard } from "@/routes/guards/AuthGuard";
import { GuestGuard } from "@/routes/guards/GuestGuard";

export const routes = [
  // ── صفحات تتطلب تسجيل دخول ──────────────────────────────────────────────
  {
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/products", element: <Products /> },
          // { path: "/about", element: <About /> },
        ],
      },
    ],
  },

  // ── صفحات المصادقة (للزوار فقط) ──────────────────────────────────────────
  {
    element: <GuestGuard />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/auth/login", element: <LoginPage /> },
          { path: "/auth/register", element: <RegisterPage /> },
          { path: "/auth/forgot-password", element: <ForgotPasswordPage /> },
        ],
      },
    ],
  },
];