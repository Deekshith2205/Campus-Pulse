"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, UserPlus, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", ok: password.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(password) },
    { label: "Lowercase", ok: /[a-z]/.test(password) },
    { label: "Number", ok: /\d/.test(password) },
  ];
  const score = checks.filter((c) => c.ok).length;
  const colors = ["bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-emerald-400"];

  if (!password) return null;
  return (
    <div className="space-y-2 pt-1">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-all duration-300",
              i < score ? colors[score - 1] : "bg-muted"
            )}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {checks.map((c) => (
          <span
            key={c.label}
            className={cn(
              "text-xs flex items-center gap-1 transition-colors",
              c.ok ? "text-emerald-600" : "text-muted-foreground"
            )}
          >
            <span className={cn("w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-bold",
              c.ok ? "bg-emerald-100 text-emerald-600" : "bg-muted text-muted-foreground"
            )}>
              {c.ok ? "✓" : "·"}
            </span>
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const password = watch("password", "");

  const onSubmit = async (data: RegisterInput) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (!res.ok) {
      toast.error(json.error ?? "Registration failed. Please try again.");
      return;
    }

    setSuccess(true);
    toast.success("Account created! Please sign in.");
    setTimeout(() => router.push("/login"), 1500);
  };

  if (success) {
    return (
      <div className="animate-fade-up space-y-6">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Account created!</h2>
            <p className="text-muted-foreground text-sm mt-1">Redirecting you to sign in…</p>
          </div>
          <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full animate-[grow_1.5s_linear_forwards]" style={{ width: "100%", animation: "none", transition: "width 1.5s linear", }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-foreground tracking-tight">Create account</h1>
        <p className="text-muted-foreground text-sm">Join CampusPulse AI as a student</p>
      </div>

      {/* Role notice */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-indigo-700">
        <span className="text-base mt-0.5">🎓</span>
        <span>
          This form creates a <strong>Student</strong> account. Staff &amp; Admin accounts are provisioned by your institution administrator.
        </span>
      </div>

      {/* Form card */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="reg-name" className="text-sm font-medium">Full name</Label>
            <Input
              id="reg-name"
              placeholder="Jane Doe"
              disabled={isSubmitting}
              className={cn("h-11 input-brand", errors.name && "border-red-400")}
              {...register("name")}
            />
            {errors.name && <p className="text-xs text-red-500">⚠ {errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="reg-email" className="text-sm font-medium">University email</Label>
            <Input
              id="reg-email"
              type="email"
              placeholder="you@university.edu"
              autoComplete="email"
              disabled={isSubmitting}
              className={cn("h-11 input-brand", errors.email && "border-red-400")}
              {...register("email")}
            />
            {errors.email && <p className="text-xs text-red-500">⚠ {errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="reg-password" className="text-sm font-medium">Password</Label>
            <div className="relative">
              <Input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                disabled={isSubmitting}
                className={cn("h-11 pr-11 input-brand", errors.password && "border-red-400")}
                {...register("password")}
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" tabIndex={-1}>
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500">⚠ {errors.password.message}</p>}
            <PasswordStrength password={password} />
          </div>

          {/* Confirm password */}
          <div className="space-y-1.5">
            <Label htmlFor="reg-confirm" className="text-sm font-medium">Confirm password</Label>
            <div className="relative">
              <Input
                id="reg-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your password"
                disabled={isSubmitting}
                className={cn("h-11 pr-11 input-brand", errors.confirmPassword && "border-red-400")}
                {...register("confirmPassword")}
              />
              <button type="button" onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" tabIndex={-1}>
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-xs text-red-500">⚠ {errors.confirmPassword.message}</p>}
          </div>

          <Button
            type="submit"
            className="w-full h-11 btn-brand font-semibold text-sm rounded-xl relative z-10"
            disabled={isSubmitting}
            id="register-submit-btn"
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating account…</>
            ) : (
              <><UserPlus className="w-4 h-4 mr-2" /> Create Account</>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 hover:text-indigo-500 font-semibold transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
