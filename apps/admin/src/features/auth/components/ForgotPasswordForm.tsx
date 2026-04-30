import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import {
  Button,
  Input,
  Label,
  Field,
  FieldError,
} from "@workspace/ui/index";
import { useRegister } from "../hooks/useRegister";
import { registerSchema, type RegisterSchema } from "../schemas/register.schema";

// ─── Component ────────────────────────────────────────────────────────────────

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { mutate: register, isPending } = useRegister();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = ({ confirmPassword: _, ...data }: RegisterSchema) => {
    register(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* الاسم الأول واسم العائلة */}
      <div className="grid grid-cols-2 gap-4">
        <Field data-invalid={!!errors.firstName}>
          <Label htmlFor="firstName">الاسم الأول</Label>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="firstName"
                type="text"
                placeholder="بلال"
                autoComplete="given-name"
                aria-invalid={!!errors.firstName}
                disabled={isPending}
              />
            )}
          />
          {errors.firstName && (
            <FieldError errors={[errors.firstName]} />
          )}
        </Field>

        <Field data-invalid={!!errors.lastName}>
          <Label htmlFor="lastName">اسم العائلة</Label>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="lastName"
                type="text"
                placeholder="سامي"
                autoComplete="family-name"
                aria-invalid={!!errors.lastName}
                disabled={isPending}
              />
            )}
          />
          {errors.lastName && (
            <FieldError errors={[errors.lastName]} />
          )}
        </Field>
      </div>

      {/* البريد الإلكتروني */}
      <Field data-invalid={!!errors.email}>
        <Label htmlFor="email">البريد الإلكتروني</Label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              id="email"
              type="email"
              placeholder="example@email.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              disabled={isPending}
            />
          )}
        />
        {errors.email && (
          <FieldError errors={[errors.email]} />
        )}
      </Field>

      {/* كلمة المرور */}
      <Field data-invalid={!!errors.password}>
        <Label htmlFor="password">كلمة المرور</Label>
        <div className="relative">
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                disabled={isPending}
                className="ps-10"
              />
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 start-0 flex items-center px-3 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && (
          <FieldError errors={[errors.password]} />
        )}
      </Field>

      {/* تأكيد كلمة المرور */}
      <Field data-invalid={!!errors.confirmPassword}>
        <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
        <div className="relative">
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="new-password"
                aria-invalid={!!errors.confirmPassword}
                disabled={isPending}
                className="ps-10"
              />
            )}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute inset-y-0 start-0 flex items-center px-3 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showConfirmPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          >
            {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <FieldError errors={[errors.confirmPassword]} />
        )}
      </Field>

      {/* زر إنشاء الحساب */}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "جارٍ إنشاء الحساب..." : "إنشاء حساب"}
      </Button>

      {/* رابط تسجيل الدخول */}
      <p className="text-center text-sm text-muted-foreground">
        لديك حساب بالفعل؟{" "}
        <Link to="/auth/login" className="text-primary hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </form>
  );
}