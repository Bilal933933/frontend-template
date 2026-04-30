import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@workspace/ui/index";
import { RegisterForm } from "../../features/auth/components/RegisterForm";

// ─── Page ─────────────────────────────────────────────────────────────────────

export function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">

        {/* الشعار */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">البيان</h1>
          <p className="text-muted-foreground text-sm mt-1">منصة التعلم العربية</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>إنشاء حساب جديد</CardTitle>
            <CardDescription>
              انضم إلى البيان وابدأ رحلتك التعليمية اليوم
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
