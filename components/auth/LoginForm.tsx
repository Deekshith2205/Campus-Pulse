"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, LogIn, Shield, Users, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { loginSchema, type LoginInput } from "@/lib/validations/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@campuspulse.edu", password: "Admin@123", icon: Shield, color: "text-rose-500", bg: "bg-rose-50 hover:bg-rose-100 border-rose-200" },
  { role: "Staff", email: "staff.facilities@campuspulse.edu", password: "Staff@123", icon: Users, color: "text-amber-500", bg: "bg-amber-50 hover:bg-amber-100 border-amber-200" },
  { role: "Student", email: "student1@campuspulse.edu", password: "Student@123", icon: GraduationCap, color: "text-indigo-500", bg: "bg-indigo-50 hover:bg-indigo-100 border-indigo-200" },
];

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      toast.error("Invalid email or password. Please try again.");
      return;
    }

    toast.success("Welcome back! 👋");
    router.push(callbackUrl);
    router.refresh();
  };

  const fillDemo = (email: string, password: string) => {
    setValue("email", email);
    setValue("password", password);
    toast.info("Demo credentials filled in. Click Sign In.");
  };

  return (
    <div className="animate-fade-up space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-foreground tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground text-sm">Sign in to your CampusPulse AI account</p>
      </div>

      {/* Form card */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="login-email" className="text-sm font-medium">Email address</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="you@university.edu"
              autoComplete="email"
              disabled={isSubmitting}
              className={cn(
                "h-11 input-brand transition-all",
                errors.email && "border-red-400 focus-visible:ring-red-400/20"
              )}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <span>⚠</span> {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password" className="text-sm font-medium">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs text-indigo-600 hover:text-indigo-500 font-medium transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={isSubmitting}
                className={cn(
                  "h-11 pr-11 input-brand transition-all",
                  errors.password && "border-red-400 focus-visible:ring-red-400/20"
                )}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <span>⚠</span> {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-11 btn-brand font-semibold text-sm rounded-xl relative z-10"
            disabled={isSubmitting}
            id="login-submit-btn"
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Signing in…</>
            ) : (
              <><LogIn className="w-4 h-4 mr-2" /> Sign In</>
            )}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-card px-3 text-muted-foreground">or sign up</span>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-indigo-600 hover:text-indigo-500 font-semibold transition-colors">
            Create account
          </Link>
        </p>
      </div>

      {/* Demo credentials */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground text-center font-medium uppercase tracking-wider">
          Quick demo — click to fill credentials
        </p>
        <div className="grid grid-cols-3 gap-2">
          {DEMO_ACCOUNTS.map(({ role, email, password, icon: Icon, color, bg }) => (
            <button
              key={role}
              type="button"
              onClick={() => fillDemo(email, password)}
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer",
                bg
              )}
            >
              <Icon className={cn("w-5 h-5", color)} />
              <span className="text-foreground/80">{role}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
