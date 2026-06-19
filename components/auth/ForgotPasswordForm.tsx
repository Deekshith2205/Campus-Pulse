"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Loader2, Mail, ArrowLeft, CheckCircle2, Copy, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (data: ForgotPasswordInput) => {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (!res.ok) {
      toast.error(json.error ?? "Something went wrong. Please try again.");
      return;
    }

    // Dev mode: backend returns the reset URL directly
    if (json.data?.resetUrl) {
      setDevResetUrl(json.data.resetUrl);
    }
    setSent(true);
  };

  const copyLink = () => {
    if (devResetUrl) {
      navigator.clipboard.writeText(devResetUrl);
      toast.success("Link copied to clipboard!");
    }
  };

  if (sent) {
    return (
      <div className="animate-fade-up space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-foreground tracking-tight">Check your inbox</h1>
          <p className="text-muted-foreground text-sm">We&apos;ve sent instructions to your email</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Email sent!</p>
              <p className="text-muted-foreground text-xs mt-1">
                If <span className="font-medium text-foreground">{getValues("email")}</span> has an account, you&apos;ll receive a reset link within a few minutes.
              </p>
            </div>
          </div>

          {/* Dev mode reset link */}
          {devResetUrl && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-amber-700">
                <span className="text-sm font-semibold">🛠 Dev Mode — Reset Link</span>
              </div>
              <p className="text-xs text-amber-600 leading-relaxed break-all font-mono bg-amber-100 rounded-lg p-2">
                {devResetUrl}
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-xs h-8 border-amber-300 text-amber-700 hover:bg-amber-100" onClick={copyLink}>
                  <Copy className="w-3 h-3 mr-1.5" /> Copy Link
                </Button>
                <a href={devResetUrl} target="_blank" rel="noreferrer">
                  <Button size="sm" className="text-xs h-8 bg-amber-500 hover:bg-amber-600 text-white">
                    <ExternalLink className="w-3 h-3 mr-1.5" /> Open Link
                  </Button>
                </a>
              </div>
            </div>
          )}

          <div className="bg-muted/50 rounded-xl p-4 space-y-2 text-xs text-muted-foreground">
            <p className="font-medium text-foreground">Didn&apos;t receive it?</p>
            <ul className="space-y-1 list-disc list-inside">
              <li>Check your spam or junk folder</li>
              <li>The link expires in <strong>1 hour</strong></li>
              <li>Make sure you entered the correct email</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => { setSent(false); setDevResetUrl(null); }}
            className="text-indigo-600 hover:text-indigo-500 text-sm font-medium transition-colors"
          >
            Try a different email
          </button>
        </div>

        <div className="text-center">
          <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-foreground tracking-tight">Forgot password?</h1>
        <p className="text-muted-foreground text-sm">Enter your email and we&apos;ll send a reset link</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
            <Mail className="w-7 h-7 text-indigo-500" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="forgot-email" className="text-sm font-medium">Email address</Label>
            <Input
              id="forgot-email"
              type="email"
              placeholder="you@university.edu"
              autoComplete="email"
              disabled={isSubmitting}
              className={cn("h-11 input-brand", errors.email && "border-red-400")}
              {...register("email")}
            />
            {errors.email && <p className="text-xs text-red-500">⚠ {errors.email.message}</p>}
          </div>

          <Button
            type="submit"
            className="w-full h-11 btn-brand font-semibold text-sm rounded-xl relative z-10"
            disabled={isSubmitting}
            id="forgot-submit-btn"
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending link…</>
            ) : (
              <><Mail className="w-4 h-4 mr-2" /> Send Reset Link</>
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
