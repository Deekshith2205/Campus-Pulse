"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, Mic, Sparkles, Building2, Layers, DoorClosed, 
  Tag, AlertTriangle, Search, CheckCircle2, Bot, Loader2, FileText
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const CATEGORIES = ["Infrastructure", "Electrical", "Water", "Network", "Hostel", "Security", "Academic", "Other"];
const BUILDINGS = ["Block A", "Block B", "Library", "Cafeteria", "Sports Complex"];

export function SmartComplaintForm() {
  const router = useRouter();
  
  // Form State
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    building: "",
    floor: "",
    room: "",
    category: "",
  });
  
  // AI State
  const [isTyping, setIsTyping] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{
    severity?: string;
    priority?: string;
    suggestions?: string[];
    duplicates?: string[];
  }>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulate AI Analysis when user types title/description
  useEffect(() => {
    if (formData.title.length > 10 || formData.description.length > 20) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setIsTyping(false);
        const isWater = formData.title.toLowerCase().includes("water") || formData.description.toLowerCase().includes("leak");
        
        setAiAnalysis({
          severity: isWater ? "High Impact - Property Damage Risk" : "Medium Impact",
          priority: isWater ? "HIGH" : "MEDIUM",
          suggestions: isWater ? ["Turn off main valve if possible", "Move electronics away"] : ["Check if others are affected"],
          duplicates: isWater ? ["#CP-2094: Leak in nearby restroom"] : [],
        });
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setAiAnalysis({});
      setIsTyping(false);
    }
  }, [formData.title, formData.description]);

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep(s => Math.min(4, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Complaint submitted successfully!");
      router.push("/dashboard");
    }, 1500);
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-6xl mx-auto h-[calc(100vh-8rem)]">
      
      {/* LEFT: Multi-step Form */}
      <Card className="flex-[2] glass border-border/50 flex flex-col overflow-hidden shadow-2xl shadow-brand-500/5 h-full">
        <div className="h-2 bg-muted/30">
          <motion.div 
            className="h-full bg-brand-500" 
            initial={{ width: "0%" }}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        
        <div className="flex items-center justify-between p-6 border-b border-border/50 bg-muted/10">
          <h2 className="text-xl font-bold tracking-tight">Submit Issue</h2>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map(num => (
              <div key={num} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                step >= num ? "bg-brand-500 text-white" : "bg-muted text-muted-foreground"
              }`}>
                {step > num ? <CheckCircle2 className="w-4 h-4" /> : num}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Basic Info */}
            {step === 1 && (
              <motion.div key="step1" variants={container} initial="hidden" animate="show" exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5 text-brand-500" /> Basic Information</h3>
                  <Button variant="outline" size="sm" className="h-8 rounded-full text-brand-600 border-brand-200 bg-brand-50 hover:bg-brand-100">
                    <Sparkles className="w-3 h-3 mr-2" /> Auto-fill with AI
                  </Button>
                </div>
                
                <motion.div variants={item} className="space-y-3">
                  <Label htmlFor="title" className="text-sm font-medium">Issue Title</Label>
                  <Input id="title" value={formData.title} onChange={e => updateForm("title", e.target.value)} placeholder="E.g. Water leaking from ceiling" className="h-12 bg-background/50 border-border/50 text-base" />
                </motion.div>

                <motion.div variants={item} className="space-y-3">
                  <Label htmlFor="description" className="text-sm font-medium">Detailed Description</Label>
                  <Textarea id="description" value={formData.description} onChange={e => updateForm("description", e.target.value)} placeholder="Please provide as much detail as possible..." className="min-h-[150px] resize-none bg-background/50 border-border/50 text-base py-3" />
                </motion.div>

                <motion.div variants={item} className="pt-4 flex justify-end">
                  <Button onClick={nextStep} disabled={!formData.title} className="btn-brand h-12 px-8 rounded-xl">Next Step</Button>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 2: Location */}
            {step === 2 && (
              <motion.div key="step2" variants={container} initial="hidden" animate="show" exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><Building2 className="w-5 h-5 text-brand-500" /> Location Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div variants={item} className="space-y-3 md:col-span-2">
                    <Label className="text-sm font-medium flex items-center gap-2"><Building2 className="w-4 h-4 text-muted-foreground" /> Building</Label>
                    <Select onValueChange={v => updateForm("building", v)} value={formData.building}>
                      <SelectTrigger className="h-12 bg-background/50"><SelectValue placeholder="Select building" /></SelectTrigger>
                      <SelectContent>{BUILDINGS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                    </Select>
                  </motion.div>

                  <motion.div variants={item} className="space-y-3">
                    <Label className="text-sm font-medium flex items-center gap-2"><Layers className="w-4 h-4 text-muted-foreground" /> Floor</Label>
                    <Input value={formData.floor} onChange={e => updateForm("floor", e.target.value)} placeholder="e.g. Ground Floor" className="h-12 bg-background/50" />
                  </motion.div>

                  <motion.div variants={item} className="space-y-3">
                    <Label className="text-sm font-medium flex items-center gap-2"><DoorClosed className="w-4 h-4 text-muted-foreground" /> Room / Area</Label>
                    <Input value={formData.room} onChange={e => updateForm("room", e.target.value)} placeholder="e.g. Room 104" className="h-12 bg-background/50" />
                  </motion.div>
                </div>

                <motion.div variants={item} className="pt-4 flex justify-between">
                  <Button variant="ghost" onClick={prevStep} className="h-12 px-6 rounded-xl">Back</Button>
                  <Button onClick={nextStep} disabled={!formData.building} className="btn-brand h-12 px-8 rounded-xl">Next Step</Button>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 3: Category & Media */}
            {step === 3 && (
              <motion.div key="step3" variants={container} initial="hidden" animate="show" exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><Tag className="w-5 h-5 text-brand-500" /> Category & Media</h3>
                
                <motion.div variants={item} className="space-y-3">
                  <Label className="text-sm font-medium">Category</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CATEGORIES.map(cat => (
                      <div 
                        key={cat} 
                        onClick={() => updateForm("category", cat)}
                        className={`p-3 rounded-xl border text-sm font-medium cursor-pointer text-center transition-all ${
                          formData.category === cat 
                            ? "bg-brand-50 border-brand-500 text-brand-700 ring-1 ring-brand-500 shadow-sm" 
                            : "bg-background/50 border-border hover:border-brand-300"
                        }`}
                      >
                        {cat}
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={item} className="space-y-3 mt-6">
                  <Label className="text-sm font-medium">Upload Media (Optional)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-2 border-dashed border-border/60 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-muted/30 transition-colors cursor-pointer bg-background/30 h-32">
                      <UploadCloud className="w-6 h-6 text-brand-500" />
                      <span className="text-sm font-medium">Upload Image</span>
                    </div>
                    <div className="border-2 border-dashed border-border/60 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors cursor-pointer bg-background/30 h-32 text-red-500">
                      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                        <Mic className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-medium">Record Voice Note</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={item} className="pt-4 flex justify-between">
                  <Button variant="ghost" onClick={prevStep} className="h-12 px-6 rounded-xl">Back</Button>
                  <Button onClick={nextStep} disabled={!formData.category} className="btn-brand h-12 px-8 rounded-xl">Review Submission</Button>
                </motion.div>
              </motion.div>
            )}

            {/* STEP 4: Review */}
            {step === 4 && (
              <motion.div key="step4" variants={container} initial="hidden" animate="show" exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><CheckCircle2 className="w-5 h-5 text-brand-500" /> Review Details</h3>
                
                <motion.div variants={item} className="space-y-4 bg-muted/20 p-6 rounded-2xl border border-border/50">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Title</p>
                    <p className="font-medium text-lg">{formData.title}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Description</p>
                    <p className="text-sm text-foreground/80">{formData.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Location</p>
                      <p className="text-sm font-medium">{formData.building}, {formData.floor}, {formData.room}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Category</p>
                      <Badge variant="outline" className="mt-1">{formData.category}</Badge>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={item} className="pt-4 flex justify-between">
                  <Button variant="ghost" onClick={prevStep} disabled={isSubmitting} className="h-12 px-6 rounded-xl">Back to Edit</Button>
                  <Button onClick={handleSubmit} disabled={isSubmitting} className="btn-brand h-12 px-8 rounded-xl shadow-lg shadow-brand-500/20">
                    {isSubmitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</> : "Confirm & Submit"}
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      {/* RIGHT: AI Analysis Sidebar */}
      <Card className="flex-1 glass border-border/50 flex flex-col shrink-0 shadow-2xl shadow-brand-500/5 relative overflow-hidden h-full hidden lg:flex">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <CardHeader className="border-b border-border/50 bg-muted/20 py-5">
          <CardTitle className="text-base flex items-center gap-2">
            <Bot className="w-5 h-5 text-brand-500" />
            AI Co-Pilot Insights
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 flex-1 overflow-y-auto custom-scrollbar">
          {!formData.title && !formData.description ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground space-y-4 opacity-50">
              <Sparkles className="w-12 h-12 text-muted-foreground/30" />
              <p className="text-sm font-medium">Start typing your complaint to receive real-time AI insights.</p>
            </div>
          ) : isTyping ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-brand-500 space-y-4">
              <Loader2 className="w-8 h-8 animate-spin opacity-50" />
              <p className="text-sm font-medium animate-pulse">Analyzing issue context...</p>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              {/* Prediction */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5"><AlertTriangle className="w-3 h-3" /> Predicted Priority</p>
                  <Badge variant="outline" className={`py-1 px-3 ${
                    aiAnalysis.priority === "HIGH" ? "bg-red-50 text-red-700 border-red-200" :
                    aiAnalysis.priority === "MEDIUM" ? "bg-orange-50 text-orange-700 border-orange-200" :
                    "bg-brand-50 text-brand-700 border-brand-200"
                  }`}>
                    {aiAnalysis.priority || "LOW"} Priority
                  </Badge>
                </div>
                
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Severity Assessment</p>
                  <div className="p-3 bg-background/50 border border-border/50 rounded-xl text-sm font-medium text-foreground">
                    {aiAnalysis.severity || "Standard maintenance issue"}
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              {aiAnalysis.suggestions && aiAnalysis.suggestions.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">AI Suggestions</p>
                  <ul className="space-y-2">
                    {aiAnalysis.suggestions.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm bg-brand-50/50 dark:bg-brand-500/10 p-3 rounded-lg border border-brand-100 dark:border-brand-500/20 text-brand-800 dark:text-brand-300">
                        <Sparkles className="w-4 h-4 shrink-0 mt-0.5 opacity-70" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Duplicates */}
              {aiAnalysis.duplicates && aiAnalysis.duplicates.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-border/50">
                  <p className="text-xs font-semibold text-red-500/80 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Search className="w-3 h-3" /> Possible Duplicates</p>
                  <div className="space-y-2">
                    {aiAnalysis.duplicates.map((d, i) => (
                      <div key={i} className="p-3 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-lg text-sm text-red-800 dark:text-red-300 cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors">
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
