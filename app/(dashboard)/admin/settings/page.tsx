import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, Bell, Shield, Palette, Database } from "lucide-react";

export const metadata: Metadata = { title: "Settings" };

const settingSections = [
  {
    icon: Bell,
    title: "Notifications",
    description: "Configure email and in-app notification preferences",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Password policies and session management",
  },
  {
    icon: Palette,
    title: "Appearance",
    description: "Theme, branding, and display preferences",
  },
  {
    icon: Database,
    title: "Data & Exports",
    description: "Export reports and manage data retention",
  },
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Settings"
        description="Configure system-wide settings for CampusPulse AI"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingSections.map((section) => (
          <Card
            key={section.title}
            className="border-dashed border-2 cursor-not-allowed opacity-60"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <section.icon className="w-4 h-4 text-indigo-500" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{section.description}</p>
              <div className="mt-3 flex items-center gap-1.5">
                <Construction className="w-3 h-3 text-amber-500" />
                <span className="text-xs text-amber-600 font-medium">Coming in Phase 2</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
