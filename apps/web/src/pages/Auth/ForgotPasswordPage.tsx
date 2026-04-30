import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@workspace/ui/index";
import { ForgotPasswordForm } from "../../features/auth/components/ForgotPasswordForm";
import { locales } from "@workspace/locales/index";
import { useAppStore } from "@workspace/store/useAppStore";

// ─── Page ─────────────────────────────────────────────────────────────────────

export function ForgotPasswordPage() {
  const { language } = useAppStore();
  const t = locales[language].auth;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">

        {/* الشعار */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">{t.login.appName}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t.register.subtitle}</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>{t.forgotPassword.title}</CardTitle>
            <CardDescription>
              {t.forgotPassword.subtitle}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ForgotPasswordForm />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
