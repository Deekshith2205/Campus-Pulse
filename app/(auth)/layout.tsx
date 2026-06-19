import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: "Sign In",
    template: `%s | ${siteConfig.name}`,
  },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* ── Left: Branding panel ─────────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-[#1e1b4b] to-violet-950 p-12 relative overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 auth-mesh" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/grid.svg')] opacity-[0.06]" />
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl animate-float delay-300" />
        <div className="absolute top-2/3 left-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-float delay-200" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3 animate-fade-up">
          <div className="w-11 h-11 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
            <span className="text-white font-black text-lg tracking-tight">CP</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">CampusPulse AI</span>
        </div>

        {/* Hero text */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4 animate-fade-up delay-100">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-indigo-200 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              AI-Powered Platform
            </div>
            <h1 className="text-4xl xl:text-5xl font-black text-white leading-[1.1] tracking-tight">
              Smarter campus<br />
              <span className="gradient-text">issue management</span>
            </h1>
            <p className="text-indigo-200/80 text-lg leading-relaxed max-w-sm">
              Report, track, and resolve campus issues efficiently. Real-time updates with intelligent AI prioritization.
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3 animate-fade-up delay-200">
            {[
              { label: "Issues Resolved", value: "2.4k+", icon: "✓" },
              { label: "Avg. Response", value: "4 hrs", icon: "⚡" },
              { label: "Satisfaction", value: "98%", icon: "★" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4 group hover:bg-white/15 transition-all duration-300">
                <div className="text-xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-indigo-300/70 text-xs leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 animate-fade-up delay-300">
            {["Role-based Access", "Real-time Updates", "AI Prioritization", "Audit Logs"].map((f) => (
              <span key={f} className="glass rounded-full px-3 py-1 text-indigo-200 text-xs font-medium">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-indigo-400/60 text-xs animate-fade-up delay-400">
          © {new Date().getFullYear()} CampusPulse AI. All rights reserved.
        </div>
      </div>

      {/* ── Right: Auth form ──────────────────────────────────────────────────── */}
      <div className="flex items-center justify-center p-6 bg-background min-h-screen">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 justify-center mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-white font-black text-lg">CP</span>
            </div>
            <span className="font-bold text-xl text-foreground">{siteConfig.name}</span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
