"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, KeyRound, CheckCircle2, ArrowLeft, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/validations/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token: token ?? "" },
  });

  const onSubmit = async (data: ResetPasswordInput) => {
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (!res.ok) {
      toast.error(json.error ?? "Failed to reset password. Please try again.");
      return;
    }

    setSuccess(true);
    toast.success("Password updated successfully!");
    setTimeout(() => router.push("/login"), 2500);
  };

  // No token in URL
  if (!token) {
    return (
      <div className="animate-fade-up space-y-6">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Invalid reset link</h2>
            <p className="text-muted-foreground text-sm mt-1">
              This link is missing a reset token. Please request a new one.
            </p>
          </div>
          <Link href="/forgot-password">
            <Button className="btn-brand rounded-xl relative z-10">Request new link</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="animate-fade-up space-y-6">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto animate-pulse-glow">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Password updated!</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Your password has been reset. Redirecting to sign in…
            </p>
          </div>
          <Link href="/login">
            <Button className="btn-brand rounded-xl relative z-10">
              <ArrowLeft className="w-4 h-4 mr-2" /> Go to Sign In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-foreground tracking-tight">Reset password</h1>
        <p className="text-muted-foreground text-sm">Enter your new password below</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
            <KeyRound className="w-7 h-7 text-indigo-500" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Hidden token */}
          <input type="hidden" {...register("token")} />

          {/* New password */}
          <div className="space-y-1.5">
            <Label htmlFor="reset-password" className="text-sm font-medium">New password</Label>
            <div className="relative">
              <Input
                id="reset-password"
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
          </div>

          {/* Confirm password */}
          <div className="space-y-1.5">
            <Label htmlFor="reset-confirm" className="text-sm font-medium">Confirm new password</Label>
            <div className="relative">
              <Input
                id="reset-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Repeat your new password"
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
            id="reset-submit-btn"
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Updating password…</>
            ) : (
              <><KeyRound className="w-4 h-4 mr-2" /> Update Password</>
            )}
          </Button>
        </form>

        <div className="text-center">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
