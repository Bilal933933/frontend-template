import { LoginPage } from "@/pages/Auth/LoginPage";

// pages - main
import { Home } from "@/pages/Home";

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
        ],
        handle: { breadcrumb: "الرئيسية" },
      },
    ],
  },

  // ── صفحات المصادقة (للزوار فقط) ──────────────────────────────────────────
  {
    element: <GuestGuard />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: "/auth/login", element: <LoginPage /> }],
        handle: { breadcrumb: "تسجيل الدخول" },
      },
    ],
  },
];