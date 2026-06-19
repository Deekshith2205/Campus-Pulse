"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, FileBarChart, FilePieChart, Activity, Download, 
  FileSpreadsheet, Calendar, Building, CheckCircle2, Loader2, ArrowRight
} from "lucide-react";

const REPORT_TYPES = [
  {
    id: "dept",
    title: "Department Reports",
    description: "Detailed breakdown of issue resolution by individual departments.",
    icon: Building,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "hover:border-blue-500",
    tags: ["Performance", "SLA"]
  },
  {
    id: "monthly",
    title: "Monthly Reports",
    description: "Aggregated monthly volume, trends, and seasonal issue patterns.",
    icon: Calendar,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "hover:border-purple-500",
    tags: ["Trends", "Volume"]
  },
  {
    id: "category",
    title: "Category Reports",
    description: "Distribution of issues across Infrastructure, IT, Security, etc.",
    icon: FilePieChart,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "hover:border-orange-500",
    tags: ["Distribution", "Types"]
  },
  {
    id: "health",
    title: "Campus Health Reports",
    description: "High-level executive summary of overall campus infrastructure health.",
    icon: Activity,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "hover:border-emerald-500",
    tags: ["Executive", "Summary"]
  }
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string>("dept");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReady, setIsReady] = useState(true);

  const handleGenerate = () => {
    setIsGenerating(true);
    setIsReady(false);
    setTimeout(() => {
      setIsGenerating(false);
      setIsReady(true);
    }, 2000);
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  const activeReport = REPORT_TYPES.find(r => r.id === selectedReport);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-[1600px] mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <motion.div variants={item} className="shrink-0">
        <PageHeader title="Report Generation" description="Generate, preview, and export customized campus intelligence reports." />
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* LEFT COLUMN: Report Selection */}
        <motion.div variants={item} className="w-full lg:w-1/3 xl:w-1/4 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
          <div className="flex items-center justify-between mb-2 px-1 shrink-0">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Available Templates</h3>
          </div>
          
          {REPORT_TYPES.map((report) => (
            <Card 
              key={report.id} 
              className={`cursor-pointer transition-all duration-300 border-2 ${
                selectedReport === report.id 
                  ? `border-brand-500 shadow-md bg-brand-50/10` 
                  : `border-border/50 hover:shadow-sm ${report.border} bg-card/50`
              }`}
              onClick={() => {
                setSelectedReport(report.id);
                setIsReady(true);
              }}
            >
              <CardContent className="p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-xl ${report.bg} ${report.color} flex items-center justify-center shrink-0`}>
                    <report.icon className="w-6 h-6" />
                  </div>
                  {selectedReport === report.id && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-brand-600">
                      <CheckCircle2 className="w-5 h-5" />
                    </motion.div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-base mb-1">{report.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">{report.description}</p>
                </div>
                <div className="flex gap-2 mt-1">
                  {report.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[10px] uppercase bg-muted/50">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* RIGHT COLUMN: Configurator & Preview */}
        <motion.div variants={item} className="flex-1 flex flex-col gap-6 min-h-0">
          
          {/* Top Configurator Bar */}
          <Card className="glass border-border/50 shrink-0">
            <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-end justify-between">
              <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date Range</Label>
                  <Select defaultValue="last30">
                    <SelectTrigger className="bg-background"><SelectValue placeholder="Select period" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last7">Last 7 Days</SelectItem>
                      <SelectItem value="last30">Last 30 Days</SelectItem>
                      <SelectItem value="thisMonth">This Month</SelectItem>
                      <SelectItem value="lastQuarter">Last Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Format</Label>
                  <Select defaultValue="detailed">
                    <SelectTrigger className="bg-background"><SelectValue placeholder="Select format" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="detailed">Detailed Analysis</SelectItem>
                      <SelectItem value="summary">Executive Summary</SelectItem>
                      <SelectItem value="raw">Raw Data Table</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleGenerate} disabled={isGenerating} className="btn-brand h-10 px-8 w-full sm:w-auto shrink-0 shadow-lg shadow-brand-500/20">
                {isGenerating ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating...</> : "Generate Preview"}
              </Button>
            </CardContent>
          </Card>

          {/* Document Preview & Export Pane */}
          <Card className="flex-1 glass border-border/50 flex flex-col overflow-hidden min-h-0 relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-400 to-brand-600 opacity-50" />
            
            <CardHeader className="border-b border-border/50 bg-muted/10 py-4 px-6 flex flex-row items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-base font-semibold">Document Preview</CardTitle>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={!isReady} className="h-8 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors">
                  <FileText className="w-4 h-4 mr-2" /> Export PDF
                </Button>
                <Button variant="outline" size="sm" disabled={!isReady} className="h-8 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 transition-colors">
                  <FileSpreadsheet className="w-4 h-4 mr-2" /> Export CSV
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 p-0 overflow-hidden relative bg-muted/20">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    key="generating"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-background/50 backdrop-blur-sm z-10"
                  >
                    <Loader2 className="w-12 h-12 text-brand-500 animate-spin mb-4" />
                    <h3 className="text-lg font-bold text-foreground">Compiling {activeReport?.title}...</h3>
                    <p className="text-sm text-muted-foreground">Aggregating campus intelligence data</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    className="h-full overflow-y-auto p-6 md:p-10 custom-scrollbar flex justify-center"
                  >
                    {/* Mock Document Page */}
                    <div className="w-full max-w-[800px] min-h-[1000px] bg-card border border-border shadow-2xl rounded-sm p-12 text-foreground/80 space-y-8 flex flex-col relative overflow-hidden">
                      {/* Document Watermark */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                        <span className="text-9xl font-bold -rotate-45 whitespace-nowrap">PREVIEW ONLY</span>
                      </div>

                      {/* Document Header */}
                      <div className="flex justify-between items-start border-b-2 border-brand-500/20 pb-8 relative z-10">
                        <div>
                          <h1 className="text-3xl font-black text-foreground mb-2 tracking-tight">CampusPulse AI</h1>
                          <h2 className="text-xl font-medium text-brand-600">{activeReport?.title}</h2>
                        </div>
                        <div className="text-right text-sm font-medium space-y-1">
                          <p className="text-muted-foreground uppercase tracking-widest text-[10px]">Generated</p>
                          <p>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                          <p className="text-muted-foreground">Auth: Administrator</p>
                        </div>
                      </div>

                      {/* Document Content Skeleton */}
                      <div className="space-y-10 flex-1 relative z-10">
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold border-b border-border/50 pb-2 flex items-center gap-2"><ArrowRight className="w-4 h-4 text-brand-500" /> Executive Summary</h3>
                          <div className="h-4 bg-muted/50 rounded w-full" />
                          <div className="h-4 bg-muted/50 rounded w-full" />
                          <div className="h-4 bg-muted/50 rounded w-5/6" />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                          <div className="h-48 border-2 border-dashed border-border/50 rounded-xl bg-muted/10 flex items-center justify-center">
                            <span className="text-sm font-medium text-muted-foreground">[ Chart Visualization Placeholder ]</span>
                          </div>
                          <div className="space-y-4">
                            <h3 className="text-lg font-bold border-b border-border/50 pb-2">Key Metrics</h3>
                            {[1,2,3,4].map(i => (
                              <div key={i} className="flex justify-between items-center text-sm">
                                <span className="font-medium text-muted-foreground">Metric Item 0{i}</span>
                                <span className="font-bold">{(Math.random() * 100).toFixed(1)}%</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h3 className="text-lg font-bold border-b border-border/50 pb-2 flex items-center gap-2"><ArrowRight className="w-4 h-4 text-brand-500" /> Detailed Analysis Table</h3>
                          <div className="rounded-xl border border-border/50 overflow-hidden">
                            <div className="h-10 bg-muted/30 border-b border-border/50 flex items-center px-4">
                              <div className="w-1/3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</div>
                              <div className="w-1/3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Volume</div>
                              <div className="w-1/3 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Trend</div>
                            </div>
                            {[1,2,3,4,5].map(i => (
                              <div key={i} className="h-12 border-b border-border/50 flex items-center px-4 last:border-0">
                                <div className="w-1/3 text-sm font-medium">Data Point {i}</div>
                                <div className="w-1/3 text-sm">{Math.floor(Math.random() * 1000)}</div>
                                <div className="w-1/3 text-sm text-right text-emerald-600 font-medium">+{(Math.random() * 10).toFixed(1)}%</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Document Footer */}
                      <div className="border-t border-border/50 pt-8 mt-auto flex justify-between items-center text-xs text-muted-foreground relative z-10">
                        <p>Confidential & Proprietary</p>
                        <p>Page 1 of 4</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

        </motion.div>
      </div>
    </motion.div>
  );
}
