"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Search, Download, BookOpen, ShieldAlert, GraduationCap, 
  Home, MonitorPlay, PenTool, Bus, Phone, Users, 
  FileText, PlayCircle, Bookmark, Share2, Eye, 
  Sparkles, ExternalLink, Compass, Clock, Star, ArrowRight, MessageSquare
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { name: "Campus Policies", icon: ShieldAlert, count: 24 },
  { name: "Academic Resources", icon: GraduationCap, count: 45 },
  { name: "Hostel Support", icon: Home, count: 18 },
  { name: "IT Support", icon: MonitorPlay, count: 32 },
  { name: "Maintenance Help", icon: PenTool, count: 15 },
  { name: "Transport Services", icon: Bus, count: 8 },
  { name: "Emergency Services", icon: Phone, count: 5 },
  { name: "Student Welfare", icon: Users, count: 22 },
];

const FEATURED_RESOURCES = [
  { title: "Campus Complaint Guide", desc: "Step-by-step instructions on filing and tracking issues effectively.", category: "Campus Policies", type: "pdf", views: "1.2k", downloads: "840", updated: "2 days ago" },
  { title: "Hostel Regulations 2026", desc: "Updated guidelines for hostel living, curfew, and maintenance.", category: "Hostel Support", type: "pdf", views: "3.4k", downloads: "2.1k", updated: "1 week ago" },
  { title: "Emergency Response Guide", desc: "Critical procedures for medical, fire, or safety emergencies.", category: "Emergency Services", type: "doc", views: "5.6k", downloads: "4.2k", updated: "1 month ago" },
];

const RESOURCE_LIBRARY = [
  { title: "Internet Usage Policy", desc: "Guidelines for connecting to Campus Wi-Fi.", category: "IT Support", type: "pdf", views: "890", downloads: "400", updated: "3 weeks ago" },
  { title: "Transport Route Map", desc: "High-resolution campus shuttle routes.", category: "Transport Services", type: "img", views: "2.1k", downloads: "1.5k", updated: "2 months ago" },
  { title: "Maintenance Form", desc: "Printable offline maintenance request form.", category: "Maintenance Help", type: "doc", views: "450", downloads: "120", updated: "1 week ago" },
  { title: "Student Code of Conduct", desc: "Official academic and social code of conduct.", category: "Campus Policies", type: "pdf", views: "4.5k", downloads: "3.2k", updated: "6 months ago" },
];

const AI_RECOMMENDATIONS = [
  { title: "How to report infrastructure issues", confidence: 95 },
  { title: "Complaint escalation process", confidence: 88 },
  { title: "Student grievance policy", confidence: 82 },
  { title: "Hostel maintenance request guide", confidence: 76 },
];

const VIDEO_TUTORIALS = [
  { title: "How To Submit Complaints", duration: "2:45", views: "8.2k", thumb: "bg-blue-500/20" },
  { title: "Track Complaint Status", duration: "1:30", views: "4.1k", thumb: "bg-brand-500/20" },
  { title: "Understanding Priorities", duration: "3:15", views: "2.9k", thumb: "bg-orange-500/20" },
];

const FAQS = [
  { q: "How do I submit a complaint?", a: "Navigate to the 'Submit Complaint' page, select your category, provide a detailed description and exact location, upload any relevant photos, and hit submit. You will receive a tracking ID instantly." },
  { q: "How can I track my complaint?", a: "Use the 'Track Complaint' portal and enter your Complaint ID or scan the QR code associated with the location." },
  { q: "How are priorities assigned?", a: "The AI router automatically assigns priority based on severity keywords, location context, and historical data. Critical issues (e.g. fire hazards, flooding) are escalated immediately." },
  { q: "How do escalations work?", a: "If a complaint is not addressed within its SLA timeframe, it automatically escalates to the Department Head, and eventually to Campus Administration." },
];

const BOOKMARKS = ["Campus Complaint Guide", "Emergency Response Guide", "Transport Route Map"];

// ── Components ─────────────────────────────────────────────────────────────────
function ResourceCard({ resource, featured = false }: { resource: any, featured?: boolean }) {
  return (
    <div className={`group bg-background border border-border/50 rounded-2xl overflow-hidden hover:border-brand-500/30 hover:shadow-lg transition-all duration-300 flex flex-col ${featured ? 'sm:flex-row' : ''}`}>
      <div className={`bg-muted/30 flex items-center justify-center shrink-0 ${featured ? 'sm:w-48 p-6' : 'h-32'}`}>
        <FileText className="w-12 h-12 text-muted-foreground/40 group-hover:text-brand-500/60 transition-colors" />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <Badge variant="secondary" className="text-[10px] bg-muted/50">{resource.category}</Badge>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-brand-500">
              <Bookmark className="w-3 h-3" />
            </Button>
          </div>
          <h4 className="font-bold text-base group-hover:text-brand-600 transition-colors line-clamp-1">{resource.title}</h4>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{resource.desc}</p>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-medium">
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {resource.views}</span>
            <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {resource.downloads}</span>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="h-7 text-xs rounded-lg px-2"><Eye className="w-3 h-3 mr-1" /> View</Button>
            <Button size="sm" className="h-7 text-xs rounded-lg px-2 btn-brand"><Download className="w-3 h-3 mr-1" /> PDF</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-8 pb-20">
      
      {/* ── HEADER ── */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader 
          title="Resources & Knowledge Hub" 
          description="Find guides, policies, emergency contacts, and campus information." 
        />
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search resources..." className="pl-9 h-10 w-[250px] bg-background/50 border-border/50" />
          </div>
          <Button className="h-10 btn-brand shadow-lg shadow-brand-500/20">
            <Download className="w-4 h-4 mr-2" /> Download Center
          </Button>
        </div>
      </motion.div>

      {/* ── HERO SECTION ── */}
      <motion.div variants={item}>
        <Card className="glass border-brand-500/20 bg-gradient-to-br from-brand-600 to-brand-400 text-white overflow-hidden relative shadow-2xl shadow-brand-500/10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />
          
          <CardContent className="p-8 sm:p-12 relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-none font-mono">Knowledge Base v2.0</Badge>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Everything you need to navigate campus life.
              </h2>
              <p className="text-brand-50 max-w-xl text-lg leading-relaxed">
                Access important campus information, complaint resolution guides, student support resources and emergency contacts instantly.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex flex-col">
                  <span className="text-3xl font-black">240+</span>
                  <span className="text-xs uppercase font-bold text-brand-100 tracking-wider">Total Resources</span>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black">12.5k</span>
                  <span className="text-xs uppercase font-bold text-brand-100 tracking-wider">Downloads</span>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:flex w-72 h-72 rounded-full border-8 border-white/10 items-center justify-center relative shrink-0">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-white/20 animate-[spin_20s_linear_infinite]" />
              <BookOpen className="w-24 h-24 text-white drop-shadow-2xl" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* ── CATEGORIES GRID ── */}
      <motion.div variants={item}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><Compass className="w-5 h-5 text-muted-foreground" /> Browse Categories</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="bg-background/40 border border-border/50 hover:border-brand-500/50 hover:bg-brand-50/10 dark:hover:bg-brand-500/5 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-3 cursor-pointer group transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-muted/50 group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 group-hover:text-brand-600 flex items-center justify-center transition-colors">
                <cat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold leading-tight group-hover:text-brand-600 transition-colors">{cat.name}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{cat.count} files</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── MAIN SPLIT LAYOUT ── */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        
        {/* ── LEFT MAIN (75%) ── */}
        <div className="xl:col-span-3 flex flex-col gap-10">
          
          {/* Smart Search */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardContent className="p-4 sm:p-6 space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    placeholder="Search by title, category, or keyword..." 
                    className="pl-12 h-14 text-base bg-background/50 border-border/50 rounded-xl w-full shadow-sm"
                  />
                  <Button className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6 rounded-lg btn-brand">Search</Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2">Filters:</span>
                  <Badge variant="secondary" className="hover:bg-muted cursor-pointer">Most Popular</Badge>
                  <Badge variant="secondary" className="hover:bg-muted cursor-pointer">Recently Added</Badge>
                  <Badge variant="secondary" className="hover:bg-muted cursor-pointer">PDFs Only</Badge>
                  <Badge variant="outline" className="cursor-pointer border-dashed">Clear Filters</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Featured Resources */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2"><Star className="w-5 h-5 text-yellow-500 fill-yellow-500" /> Featured Resources</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FEATURED_RESOURCES.map((res, i) => <ResourceCard key={i} resource={res} featured />)}
            </div>
          </motion.div>

          {/* Resource Library Grid */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2"><BookOpen className="w-5 h-5 text-muted-foreground" /> Complete Library</h3>
              <Button variant="link" className="text-brand-600">View All Archive <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RESOURCE_LIBRARY.map((res, i) => <ResourceCard key={i} resource={res} />)}
            </div>
          </motion.div>

          {/* Video Tutorials */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2"><MonitorPlay className="w-5 h-5 text-muted-foreground" /> Video Tutorials</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VIDEO_TUTORIALS.map((video, i) => (
                <div key={i} className="group bg-background border border-border/50 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all">
                  <div className={`aspect-video ${video.thumb} relative flex items-center justify-center`}>
                    <div className="w-12 h-12 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-sm group-hover:scale-110 group-hover:bg-brand-500 transition-all">
                      <PlayCircle className="w-6 h-6" />
                    </div>
                    <Badge className="absolute bottom-2 right-2 bg-black/60 text-white hover:bg-black/60 border-none font-mono text-[10px]">{video.duration}</Badge>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-sm group-hover:text-brand-600 transition-colors">{video.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Eye className="w-3 h-3" /> {video.views} views</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2"><MessageSquare className="w-5 h-5 text-muted-foreground" /> Frequently Asked Questions</h3>
            </div>
            <Card className="glass border-border/50">
              <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                  {FAQS.map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-border/50">
                      <AccordionTrigger className="text-left font-semibold hover:text-brand-600 transition-colors">{faq.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>

        </div>

        {/* ── RIGHT SIDEBAR (25%) ── */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* AI Recommendations */}
          <motion.div variants={item}>
            <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
              <CardHeader className="pb-3 border-b border-brand-500/10">
                <CardTitle className="text-sm flex items-center gap-2 text-brand-700 dark:text-brand-400">
                  <Sparkles className="w-4 h-4" /> Recommended For You
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-brand-500/10">
                {AI_RECOMMENDATIONS.map((rec, i) => (
                  <div key={i} className="p-4 hover:bg-brand-100/50 dark:hover:bg-brand-500/10 transition-colors cursor-pointer group">
                    <p className="text-sm font-semibold group-hover:text-brand-600 leading-tight mb-2">{rec.title}</p>
                    <div className="flex items-center gap-2">
                      <Progress value={rec.confidence} className="h-1 bg-brand-500/20 [&>div]:bg-brand-500 flex-1" />
                      <span className="text-[10px] font-mono text-brand-600">{rec.confidence}% Match</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Access Panel */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/10">
                <CardTitle className="text-sm flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-muted-foreground" /> Quick Access Links
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex flex-col gap-2">
                {["Emergency Contacts", "Campus Map", "Student Services", "Transport Info", "Academic Calendar"].map((link, i) => (
                  <Button key={i} variant="outline" className="w-full justify-between h-auto py-3 font-medium bg-background/50 hover:bg-muted hover:border-brand-500/30 transition-colors group">
                    {link} <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
                  </Button>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Bookmarked Resources */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/10">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-muted-foreground" /> Your Bookmarks
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border/50">
                {BOOKMARKS.map((bookmark, i) => (
                  <div key={i} className="p-4 hover:bg-muted/30 transition-colors cursor-pointer flex items-center justify-between group">
                    <p className="text-sm font-semibold truncate flex-1 group-hover:text-brand-600">{bookmark}</p>
                    <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/10">
                <CardTitle className="text-sm">Platform Stats</CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border/50">
                <div className="flex justify-between items-center p-4">
                  <span className="text-sm text-muted-foreground">Resources Added</span>
                  <span className="font-bold text-sm">+24 this month</span>
                </div>
                <div className="flex justify-between items-center p-4">
                  <span className="text-sm text-muted-foreground">Top Category</span>
                  <Badge variant="secondary" className="text-[10px]">Academic</Badge>
                </div>
                <div className="flex justify-between items-center p-4">
                  <span className="text-sm text-muted-foreground">Server Uptime</span>
                  <span className="font-mono text-xs text-emerald-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> 99.99%
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
