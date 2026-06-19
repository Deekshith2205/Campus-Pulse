"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  QrCode, MapPin, Clock, Sparkles, CheckCircle2,
  Zap, RefreshCw, Send, Building2, Loader2, Scan
} from "lucide-react";
import { toast } from "sonner";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const RECENT_SCANS = [
  { id: "QR-A301", location: "Block A – Room 301", time: "2 min ago", color: "bg-blue-500" },
  { id: "QR-LIB2", location: "Library – Floor 2", time: "18 min ago", color: "bg-emerald-500" },
  { id: "QR-CAF1", location: "Cafeteria – Section B", time: "1 hr ago", color: "bg-orange-500" },
];

const AI_SUGGESTIONS = [
  "Water leak detected near sink area",
  "Ceiling fan making abnormal noise",
  "Projector not functioning correctly",
  "WiFi signal very weak in this zone",
];

// ── Futuristic Scanner Component ───────────────────────────────────────────────
function QRScannerBox({ scanning, onScan }: { scanning: boolean; onScan: () => void }) {
  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Outer glow ring */}
      <motion.div
        animate={scanning ? { opacity: [0.3, 0.8, 0.3], scale: [1, 1.04, 1] } : { opacity: 0.15 }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute w-72 h-72 rounded-3xl bg-brand-500/20 blur-2xl"
      />

      {/* Scanner frame */}
      <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-brand-500/30 bg-black/60 backdrop-blur-md shadow-2xl shadow-brand-500/30">

        {/* Corner brackets */}
        {[
          "top-0 left-0 border-t-4 border-l-4 rounded-tl-2xl",
          "top-0 right-0 border-t-4 border-r-4 rounded-tr-2xl",
          "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-2xl",
          "bottom-0 right-0 border-b-4 border-r-4 rounded-br-2xl",
        ].map((cls, i) => (
          <motion.div
            key={i}
            animate={scanning ? { opacity: [0.6, 1, 0.6] } : { opacity: 0.4 }}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
            className={`absolute w-8 h-8 border-brand-400 ${cls}`}
          />
        ))}

        {/* Scan line */}
        <AnimatePresence>
          {scanning && (
            <motion.div
              key="scanline"
              initial={{ y: 0 }}
              animate={{ y: [0, 240, 0] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-400 to-transparent shadow-[0_0_12px_4px_rgba(34,197,94,0.6)] z-10"
            />
          )}
        </AnimatePresence>

        {/* Dot grid pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "14px 14px" }}
        />

        {/* Center icon */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <motion.div
            animate={scanning ? { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] } : { scale: 1, opacity: 0.4 }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <QrCode className="w-20 h-20 text-brand-400" />
          </motion.div>
          <span className="text-xs text-brand-300 font-mono tracking-widest uppercase">
            {scanning ? "Scanning..." : "Ready"}
          </span>
        </div>

        {/* Status bar at bottom */}
        <div className={`absolute bottom-0 left-0 right-0 h-8 flex items-center justify-center text-xs font-bold tracking-widest uppercase transition-colors duration-500 ${scanning ? "bg-brand-500/20 text-brand-300" : "bg-muted/20 text-muted-foreground"}`}>
          {scanning ? "● LIVE" : "● IDLE"}
        </div>
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function QRScanPage() {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Simulate QR detection after 3s of scanning
  useEffect(() => {
    if (!scanning) return;
    const t = setTimeout(() => {
      setScanning(false);
      setScanned(true);
      toast.success("QR Code Detected! Location locked in.");
    }, 3000);
    return () => clearTimeout(t);
  }, [scanning]);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Complaint submitted successfully!");
      setScanned(false);
      setCategory("");
      setDescription("");
    }, 1800);
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 320, damping: 26 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-6 pb-12">
      <motion.div variants={item}>
        <PageHeader
          title="QR Complaint Scanner"
          description="Scan a campus QR code to auto-detect location and submit an issue instantly."
        />
      </motion.div>

      {/* ── Top Grid: Scanner + Recent Scans ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Scanner Card */}
        <motion.div variants={item}>
          <Card className="glass border-border/50 overflow-hidden relative bg-gradient-to-br from-background via-background to-brand-500/5">
            <div className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(34,197,94,0.08), transparent)" }}
            />
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-2 text-base">
                <Scan className="w-5 h-5 text-brand-500" /> QR Scanner
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 flex flex-col items-center gap-6">
              <QRScannerBox scanning={scanning} onScan={() => {}} />

              <div className="w-full flex gap-3">
                <Button
                  className="flex-1 btn-brand h-11 shadow-lg shadow-brand-500/20"
                  disabled={scanning}
                  onClick={() => { setScanned(false); setScanning(true); }}
                >
                  {scanning
                    ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Scanning</>
                    : <><Zap className="w-4 h-4 mr-2" /> Start Scan</>}
                </Button>
                <Button variant="outline" size="icon" className="h-11 w-11 shrink-0" onClick={() => { setScanning(false); setScanned(false); }}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Point your camera at any QR sticker mounted in classrooms, labs, hostels, or common areas.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Scans */}
        <motion.div variants={item} className="flex flex-col gap-4">
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50 py-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" /> Recent Scans
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {RECENT_SCANS.map((scan, i) => (
                <motion.div
                  key={scan.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 p-3 rounded-xl bg-muted/20 hover:bg-muted/40 cursor-pointer transition-colors border border-transparent hover:border-border/50 group"
                >
                  <div className={`w-2.5 h-2.5 rounded-full ${scan.color} shrink-0 shadow-sm`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold group-hover:text-brand-600 transition-colors truncate">{scan.location}</p>
                    <p className="text-xs text-muted-foreground">{scan.id} · {scan.time}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[10px]">Use</Badge>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Detected Location Card */}
          <AnimatePresence>
            {scanned && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card className="border-2 border-brand-500 bg-brand-50/30 dark:bg-brand-500/5 shadow-lg shadow-brand-500/10">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-500/30">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-brand-700 dark:text-brand-400">Location Locked</p>
                        <CheckCircle2 className="w-4 h-4 text-brand-500" />
                      </div>
                      <p className="text-base font-semibold">Block A – Room 301</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Building2 className="w-3 h-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Hostel Block A · Floor 3 · Zone North</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Quick Complaint Form + AI Suggestions ── */}
      <AnimatePresence>
        {scanned && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="grid grid-cols-1 md:grid-cols-5 gap-6"
          >
            {/* Quick Form */}
            <Card className="md:col-span-3 glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10">
                <CardTitle className="text-base flex items-center gap-2">
                  <Send className="w-4 h-4 text-brand-500" /> Quick Complaint Form
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</Label>
                  <Select onValueChange={setCategory} value={category}>
                    <SelectTrigger className="bg-background/60 h-11"><SelectValue placeholder="Select a category" /></SelectTrigger>
                    <SelectContent>
                      {["Infrastructure", "Electrical", "Water", "Network", "Hostel", "Security", "Academic", "Other"].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Issue Description</Label>
                  <Textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Briefly describe the issue you observed..."
                    className="min-h-[110px] resize-none bg-background/60 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Auto-Filled Location</Label>
                  <Input value="Block A – Room 301" readOnly className="bg-muted/30 cursor-not-allowed text-muted-foreground" />
                </div>

                <Button
                  className="w-full btn-brand h-12 shadow-lg shadow-brand-500/20"
                  disabled={!category || !description || isSubmitting}
                  onClick={handleSubmit}
                >
                  {isSubmitting
                    ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</>
                    : <><Send className="w-4 h-4 mr-2" /> Submit Complaint</>}
                </Button>
              </CardContent>
            </Card>

            {/* AI Suggestions */}
            <Card className="md:col-span-2 glass border-border/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
              <CardHeader className="border-b border-border/50 bg-muted/10">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-500" /> AI Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                <p className="text-xs text-muted-foreground">Based on location history, common issues here include:</p>
                <div className="space-y-2">
                  {AI_SUGGESTIONS.map((s, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                      onClick={() => setDescription(s)}
                      className="w-full text-left text-sm p-3 rounded-xl bg-brand-50/50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-500/20 text-brand-800 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-colors flex items-start gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-70" />
                      {s}
                    </motion.button>
                  ))}
                </div>
                <p className="text-[10px] text-muted-foreground/60 text-center pt-2">Click a suggestion to auto-fill the form</p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prompt before scanning */}
      <AnimatePresence>
        {!scanned && !scanning && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="text-center py-10 rounded-2xl border-2 border-dashed border-border/40 bg-muted/10">
              <QrCode className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
              <p className="text-sm font-medium text-muted-foreground">Scan a QR code to unlock the quick complaint form</p>
              <p className="text-xs text-muted-foreground/60 mt-1">QR stickers are placed in all campus facilities</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
