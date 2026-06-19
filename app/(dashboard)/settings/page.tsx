"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  User, Bell, Shield, Brain, Palette, Accessibility, 
  FileText, Settings2, HelpCircle, Save, RotateCcw, 
  ChevronRight, Camera, AlertTriangle, CheckCircle2, 
  Sun, Moon, Monitor, Sparkles, Lock, Smartphone,
  Download, Trash2, Activity, Star
} from "lucide-react";
import { toast } from "sonner";

// ── Types & Data ───────────────────────────────────────────────────────────────
type SettingsSection = "profile" | "notifications" | "privacy" | "ai" | "appearance" | "accessibility" | "complaints" | "account" | "support";

const NAV_ITEMS: { id: SettingsSection; label: string; icon: any; badge?: string }[] = [
  { id: "profile", label: "Profile Settings", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell, badge: "3" },
  { id: "privacy", label: "Privacy & Security", icon: Shield },
  { id: "ai", label: "AI Preferences", icon: Brain },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "accessibility", label: "Accessibility", icon: Accessibility },
  { id: "complaints", label: "Complaint Preferences", icon: FileText },
  { id: "account", label: "Account Management", icon: Settings2 },
  { id: "support", label: "Support", icon: HelpCircle },
];

// ── Toggle Row Component ───────────────────────────────────────────────────────
function ToggleRow({ label, description, defaultChecked = false }: { label: string; description?: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-4 border-b border-border/50 last:border-0 group hover:bg-muted/20 -mx-4 px-4 rounded-lg transition-colors">
      <div className="flex-1 pr-4">
        <p className="text-sm font-semibold">{label}</p>
        {description && <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{description}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={setChecked} className="data-[state=checked]:bg-brand-500 shrink-0" />
    </div>
  );
}

// ── Section Components ─────────────────────────────────────────────────────────
function ProfileSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Profile Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your personal information and how it appears on CampusPulse.</p>
      </div>

      {/* Avatar */}
      <Card className="glass border-border/50">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative group cursor-pointer">
            <div className="w-24 h-24 rounded-full border-4 border-brand-500/20 bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center shadow-inner">
              <User className="w-10 h-10 text-brand-400" />
            </div>
            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg">Alex Johnson</h3>
            <p className="text-sm text-muted-foreground">student@university.edu</p>
            <div className="flex gap-2 mt-3">
              <Button size="sm" className="h-8 btn-brand">Change Picture</Button>
              <Button size="sm" variant="outline" className="h-8">Remove</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Personal Information</CardTitle></CardHeader>
        <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            { label: "Full Name", value: "Alex Johnson", type: "text" },
            { label: "Student ID", value: "STU-2024-8821", type: "text" },
            { label: "Email Address", value: "alex.j@university.edu", type: "email" },
            { label: "Phone Number", value: "+1 (555) 123-4567", type: "tel" },
            { label: "Department", value: "Computer Science", type: "text" },
            { label: "Year of Study", value: "2nd Year", type: "text" },
            { label: "Hostel Block", value: "Block A - Room 301", type: "text" },
          ].map((field) => (
            <div key={field.label} className="space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{field.label}</Label>
              <Input defaultValue={field.value} type={field.type} className="bg-background/50 border-border/50 h-10" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Notification Preferences</h2>
        <p className="text-sm text-muted-foreground">Control how and when CampusPulse notifies you.</p>
      </div>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Complaint Notifications</CardTitle></CardHeader>
        <CardContent className="p-6">
          <ToggleRow label="Complaint Updates" description="Get notified when your complaint status changes." defaultChecked />
          <ToggleRow label="Escalation Alerts" description="Critical alerts for escalated complaints." defaultChecked />
          <ToggleRow label="AI Recommendations" description="Personalized suggestions from the AI assistant." defaultChecked />
          <ToggleRow label="Campus Announcements" description="Important notices from campus administration." />
        </CardContent>
      </Card>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Delivery Channels</CardTitle></CardHeader>
        <CardContent className="p-6">
          <ToggleRow label="In-App Notifications" defaultChecked />
          <ToggleRow label="Email Notifications" defaultChecked />
          <ToggleRow label="Push Notifications" />
          <ToggleRow label="SMS Alerts" description="Standard message rates may apply." />
        </CardContent>
      </Card>
    </div>
  );
}

function PrivacySection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Privacy & Security</h2>
        <p className="text-sm text-muted-foreground">Keep your account secure and control your data privacy.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { title: "Change Password", desc: "Last changed 45 days ago.", icon: Lock, color: "text-blue-500", bg: "bg-blue-500/10" },
          { title: "Two-Factor Auth", desc: "Not enabled. Enable for added security.", icon: Smartphone, color: "text-orange-500", bg: "bg-orange-500/10", badge: "Off" },
          { title: "Session Management", desc: "2 active sessions on your account.", icon: Activity, color: "text-brand-500", bg: "bg-brand-500/10" },
          { title: "Login History", desc: "View all recent sign-in activity.", icon: Shield, color: "text-purple-500", bg: "bg-purple-500/10" },
        ].map((card, i) => (
          <Card key={i} className="glass border-border/50 hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center shrink-0`}>
                <card.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm group-hover:text-brand-600 transition-colors">{card.title}</p>
                  {card.badge && <Badge variant="outline" className="text-[10px] text-orange-500 border-orange-200 bg-orange-50">{card.badge}</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{card.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Privacy Controls</CardTitle></CardHeader>
        <CardContent className="p-6">
          <ToggleRow label="Show Profile to Community" description="Allow other students to see your contribution score." defaultChecked />
          <ToggleRow label="Community Contributions" description="Show your upvotes and comments publicly." defaultChecked />
          <ToggleRow label="Anonymous Complaint Mode" description="Submit complaints without attaching your identity." />
          <ToggleRow label="Data Sharing for Analytics" description="Help improve CampusPulse AI with anonymized data." />
        </CardContent>
      </Card>
    </div>
  );
}

function AISection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">AI Preferences</h2>
        <p className="text-sm text-muted-foreground">Customize how the CampusPulse AI assistant behaves for you.</p>
      </div>
      <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-brand-700 dark:text-brand-400">CampusPulse AI is Active</h4>
            <p className="text-xs text-muted-foreground mt-0.5">Your AI model is trained to your campus profile and complaint history.</p>
          </div>
          <Badge className="ml-auto bg-brand-500 shrink-0">v4.2</Badge>
        </CardContent>
      </Card>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">AI Features</CardTitle></CardHeader>
        <CardContent className="p-6">
          <ToggleRow label="AI Complaint Assistant" description="Get AI suggestions while drafting complaints." defaultChecked />
          <ToggleRow label="Smart Recommendations" description="Receive personalized resource and action recommendations." defaultChecked />
          <ToggleRow label="Predictive Analysis" description="View AI-powered risk predictions for your area." defaultChecked />
          <ToggleRow label="Duplicate Detection" description="AI will warn you before submitting a duplicate complaint." defaultChecked />
          <ToggleRow label="Voice Assistant" description="Use voice input when submitting complaints." />
        </CardContent>
      </Card>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">AI Personalization</CardTitle></CardHeader>
        <CardContent className="p-6 space-y-5">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Response Language</Label>
            <Select defaultValue="en"><SelectTrigger className="bg-background/50 h-10 border-border/50"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Spanish</SelectItem><SelectItem value="fr">French</SelectItem></SelectContent></Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Personalization Level</Label>
            <Select defaultValue="balanced"><SelectTrigger className="bg-background/50 h-10 border-border/50"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="minimal">Minimal</SelectItem><SelectItem value="balanced">Balanced</SelectItem><SelectItem value="high">Highly Personalized</SelectItem></SelectContent></Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AppearanceSection() {
  const [theme, setTheme] = useState("system");
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Appearance</h2>
        <p className="text-sm text-muted-foreground">Customize the visual experience of CampusPulse.</p>
      </div>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Theme</CardTitle></CardHeader>
        <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { id: "light", label: "Light", icon: Sun, preview: "bg-white border-2 border-slate-200" },
            { id: "dark", label: "Dark", icon: Moon, preview: "bg-slate-900 border-2 border-slate-700" },
            { id: "system", label: "System", icon: Monitor, preview: "bg-gradient-to-r from-white to-slate-900 border-2 border-slate-300" },
          ].map(({ id, label, icon: Icon, preview }) => (
            <button key={id} onClick={() => setTheme(id)} className={`relative rounded-2xl overflow-hidden border-2 transition-all ${theme === id ? 'border-brand-500 shadow-lg shadow-brand-500/20' : 'border-border/50 hover:border-brand-500/30'}`}>
              <div className={`h-24 w-full ${preview}`} />
              <div className="p-3 flex items-center gap-2 bg-background">
                <Icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-semibold">{label}</span>
                {theme === id && <CheckCircle2 className="w-4 h-4 text-brand-500 ml-auto" />}
              </div>
            </button>
          ))}
        </CardContent>
      </Card>
      <Card className="glass border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Interface Options</CardTitle></CardHeader>
        <CardContent className="p-6">
          <ToggleRow label="Smooth Animations" description="Enable fluid page transitions and micro-interactions." defaultChecked />
          <ToggleRow label="Compact View" description="Reduce card padding for more information density." />
          <ToggleRow label="Show Sidebar Labels" description="Always show text labels next to sidebar icons." defaultChecked />
        </CardContent>
      </Card>
    </div>
  );
}

function AccountSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Account Management</h2>
        <p className="text-sm text-muted-foreground">Manage your data and account lifecycle.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="glass border-border/50 hover:shadow-md transition-shadow cursor-pointer group">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0"><Download className="w-5 h-5" /></div>
            <div className="flex-1">
              <p className="font-semibold text-sm group-hover:text-brand-600 transition-colors">Export My Data</p>
              <p className="text-xs text-muted-foreground mt-0.5">Download all your information as JSON or CSV.</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card className="glass border-border/50 hover:shadow-md transition-shadow cursor-pointer group">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center shrink-0"><FileText className="w-5 h-5" /></div>
            <div className="flex-1">
              <p className="font-semibold text-sm group-hover:text-brand-600 transition-colors">Download Complaint History</p>
              <p className="text-xs text-muted-foreground mt-0.5">Export your full complaint log as a PDF report.</p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </CardContent>
        </Card>
      </div>
      <Card className="glass border-red-500/20 bg-red-50/30 dark:bg-red-500/5">
        <CardHeader className="border-b border-red-500/20 pb-3">
          <CardTitle className="text-base text-red-600 dark:text-red-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Danger Zone</CardTitle>
          <CardDescription className="text-red-500/80">These actions are permanent and cannot be undone.</CardDescription>
        </CardHeader>
        <CardContent className="p-5 flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-500 dark:hover:bg-red-500/10 flex-1">
            Deactivate Account
          </Button>
          <Button variant="destructive" className="bg-red-600 hover:bg-red-700 flex-1">
            <Trash2 className="w-4 h-4 mr-2" /> Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Generic sections for remaining categories
function GenericSection({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">{title}</h2>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
      {children}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("profile");

  const handleSave = () => toast.success("Settings saved successfully!");
  const handleReset = () => toast.info("Settings reset to defaults.");

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  const renderSection = () => {
    switch (activeSection) {
      case "profile": return <ProfileSection />;
      case "notifications": return <NotificationsSection />;
      case "privacy": return <PrivacySection />;
      case "ai": return <AISection />;
      case "appearance": return <AppearanceSection />;
      case "account": return <AccountSection />;
      case "accessibility": return (
        <GenericSection title="Accessibility" desc="Make CampusPulse work better for your needs.">
          <Card className="glass border-border/50">
            <CardContent className="p-6">
              <ToggleRow label="High Contrast Mode" description="Increases contrast for better visibility." />
              <ToggleRow label="Reduce Motion" description="Minimizes animations for motion sensitivity." />
              <ToggleRow label="Screen Reader Support" description="Optimizes the UI for screen readers." />
              <ToggleRow label="Keyboard Navigation" description="Navigate entirely with keyboard shortcuts." defaultChecked />
            </CardContent>
          </Card>
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Font Size</CardTitle></CardHeader>
            <CardContent className="p-6">
              <Select defaultValue="md"><SelectTrigger className="bg-background/50 h-10"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="sm">Small</SelectItem><SelectItem value="md">Medium (Default)</SelectItem><SelectItem value="lg">Large</SelectItem></SelectContent>
              </Select>
            </CardContent>
          </Card>
        </GenericSection>
      );
      case "complaints": return (
        <GenericSection title="Complaint Preferences" desc="Set your defaults for a faster complaint submission experience.">
          <Card className="glass border-border/50">
            <CardContent className="p-6 space-y-5">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Default Category</Label>
                <Select defaultValue="infrastructure"><SelectTrigger className="bg-background/50 h-10"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="infrastructure">Infrastructure</SelectItem><SelectItem value="network">Network</SelectItem><SelectItem value="hostel">Hostel</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Default Location</Label>
                <Input defaultValue="Hostel Block A, Room 301" className="bg-background/50 border-border/50 h-10" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50 bg-muted/10"><CardTitle className="text-base">Behavior</CardTitle></CardHeader>
            <CardContent className="p-6">
              <ToggleRow label="Auto-save Drafts" defaultChecked />
              <ToggleRow label="Enable Priority Alerts" defaultChecked />
              <ToggleRow label="Resolution Notifications" defaultChecked />
            </CardContent>
          </Card>
        </GenericSection>
      );
      case "support": return (
        <GenericSection title="Help & Support" desc="Get assistance or send feedback to the CampusPulse team.">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Help Center", "Frequently Asked Questions", "Contact Support", "Report a Bug", "Send Feedback", "System Status"].map((item, i) => (
              <Card key={i} className="glass border-border/50 hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center shrink-0"><HelpCircle className="w-5 h-5 text-muted-foreground group-hover:text-brand-500 transition-colors" /></div>
                  <span className="font-semibold text-sm group-hover:text-brand-600 transition-colors">{item}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:translate-x-1 transition-transform" />
                </CardContent>
              </Card>
            ))}
          </div>
        </GenericSection>
      );
      default: return null;
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader title="Settings" description="Manage your account, notifications, privacy and CampusPulse experience." />
        <div className="flex gap-3 shrink-0">
          <Button variant="outline" className="h-10" onClick={handleReset}><RotateCcw className="w-4 h-4 mr-2" /> Reset</Button>
          <Button className="h-10 btn-brand shadow-lg shadow-brand-500/20" onClick={handleSave}><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* ── LEFT NAV ── */}
        <motion.div variants={item} className="xl:col-span-1 space-y-6">
          <Card className="glass border-border/50 sticky top-6">
            <CardContent className="p-2">
              {NAV_ITEMS.map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => setActiveSection(nav.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeSection === nav.id 
                      ? 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 font-bold shadow-inner' 
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium'
                  }`}
                >
                  <nav.icon className={`w-4 h-4 shrink-0 ${activeSection === nav.id ? 'text-brand-500' : ''}`} />
                  <span className="text-sm flex-1">{nav.label}</span>
                  {nav.badge && <Badge className="ml-auto bg-brand-500 rounded-full w-5 h-5 p-0 flex items-center justify-center text-[10px]">{nav.badge}</Badge>}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* AI Insights Panel */}
          <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2 text-brand-700 dark:text-brand-400">
                <Sparkles className="w-4 h-4" /> AI Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Your profile is 90% complete.",
                "Enable 2FA to boost security.",
                "Smart predictions are saving you time.",
              ].map((tip, i) => (
                <p key={i} className="text-xs bg-background/50 border border-border/50 p-3 rounded-xl text-muted-foreground leading-relaxed">{tip}</p>
              ))}
            </CardContent>
          </Card>

          {/* Profile Completion */}
          <Card className="glass border-border/50">
            <CardContent className="p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Profile Completion</span>
                <span className="font-bold text-brand-600">90%</span>
              </div>
              <Progress value={90} className="h-2 [&>div]:bg-brand-500" />
              <p className="text-xs text-muted-foreground">Add your hostel room to reach 100%.</p>
            </CardContent>
          </Card>

          {/* Security Score */}
          <Card className="glass border-border/50">
            <CardContent className="p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Security Score</span>
                <span className="font-bold text-orange-500">65%</span>
              </div>
              <Progress value={65} className="h-2 [&>div]:bg-orange-500" />
              <p className="text-xs text-muted-foreground">Enable 2FA to improve your score.</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── RIGHT CONTENT ── */}
        <div className="xl:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
