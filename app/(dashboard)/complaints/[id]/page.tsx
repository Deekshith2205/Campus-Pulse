"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { 
  MapPin, Calendar, Building, ArrowLeft, MessageSquare, 
  Clock, CheckCircle2, AlertTriangle, Paperclip, Send,
  ImageIcon, Download, ThumbsUp, ThumbsDown, Star, Eye
} from "lucide-react";
import { MOCK_COMPLAINTS } from "@/lib/mock-data";
import Link from "next/link";
import { format } from "date-fns";

export default function ComplaintDetailPage({ params }: { params: { id: string } }) {
  const complaint = MOCK_COMPLAINTS.find(c => c.id === params.id) || MOCK_COMPLAINTS[0];
  const [comment, setComment] = useState("");

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  const STATUS_STEPS = ["PENDING", "REVIEWED", "IN_PROGRESS", "RESOLVED"];
  const currentStepIndex = STATUS_STEPS.indexOf(complaint.status) === -1 
    ? (complaint.status === "PENDING" ? 0 : 2) // Rough fallback
    : STATUS_STEPS.indexOf(complaint.status);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild className="h-10 w-10 rounded-xl">
            <Link href="/complaints"><ArrowLeft className="w-5 h-5" /></Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">{complaint.title}</h1>
              <Badge variant="secondary" className="font-mono bg-muted/50 text-muted-foreground">{complaint.complaintNumber}</Badge>
            </div>
            <p className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" /> Reported on {format(new Date(complaint.createdAt), "PPP 'at' p")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl"><Download className="w-4 h-4 mr-2" /> Export PDF</Button>
          {complaint.status !== "RESOLVED" && <Button className="btn-brand rounded-xl">Mark Resolved</Button>}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: Main Details */}
        <motion.div variants={item} className="col-span-1 xl:col-span-2 space-y-6">
          
          {/* Complaint Information */}
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">Complaint Information</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-background">{complaint.category}</Badge>
                  <Badge variant="outline" className={
                    complaint.priority === "CRITICAL" ? "bg-red-50 text-red-700 border-red-200" :
                    complaint.priority === "HIGH" ? "bg-orange-50 text-orange-700 border-orange-200" :
                    "bg-green-50 text-green-700 border-green-200"
                  }>
                    {complaint.priority} Priority
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/80 leading-relaxed mb-8">
                <p>This is the detailed description provided by the user. "The fan in room 301 is making a very loud clicking noise and sometimes sparks when turned on. It has been happening for the last 3 days and makes it impossible to sleep or study in the room."</p>
                <p>Please send an electrician as soon as possible before it causes a fire hazard.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-muted/20 border border-border/50">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Location</p>
                    <p className="font-medium">{complaint.location}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                    <Building className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Assigned Department</p>
                    <p className="font-medium">{complaint.department}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Evidence Gallery */}
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-brand-500" /> Evidence Gallery
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2].map((i) => (
                  <div key={i} className="aspect-square rounded-xl border border-border bg-muted/30 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer group overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <ImageIcon className="w-8 h-8 opacity-20 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-medium opacity-50">Attachment_{i}.jpg</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Department Updates & Comments */}
          <Card className="glass border-border/50">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brand-500" /> Internal Thread & Comments
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                
                {/* Mock Comment */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-blue-700 font-bold text-sm">JS</span>
                  </div>
                  <div className="bg-muted/30 p-4 rounded-2xl rounded-tl-none border border-border/50 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="font-semibold text-sm">John Staff</span>
                        <Badge variant="secondary" className="ml-2 text-[10px] bg-blue-50 text-blue-700">Facilities Team</Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">Yesterday, 2:30 PM</span>
                    </div>
                    <p className="text-sm text-foreground/80">I have dispatched the maintenance team to inspect the electrical connections. They should arrive within 30 minutes.</p>
                  </div>
                </div>

                {/* Add Comment Input */}
                <div className="flex gap-4 pt-4 border-t border-border/50">
                  <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">ME</span>
                  </div>
                  <div className="flex-1 space-y-3">
                    <Textarea 
                      placeholder="Type your comment or update here..." 
                      className="min-h-[100px] resize-none bg-background/50 border-border/50"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <div className="flex justify-between items-center">
                      <Button variant="ghost" size="sm" className="text-muted-foreground"><Paperclip className="w-4 h-4 mr-2" /> Attach</Button>
                      <Button className="btn-brand" disabled={!comment.trim()}>
                        Post Update <Send className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>

              </div>
            </CardContent>
          </Card>

          {/* Feedback Form (Only show if resolved) */}
          {complaint.status === "RESOLVED" && (
            <Card className="glass border-emerald-200/50 bg-emerald-50/10">
              <CardHeader className="border-b border-emerald-100/50">
                <CardTitle className="text-lg flex items-center gap-2 text-emerald-700">
                  <Star className="w-5 h-5" /> Resolution Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex-1">
                    <p className="text-sm font-medium mb-1">How satisfied were you with the resolution?</p>
                    <p className="text-xs text-muted-foreground">Your feedback helps us improve campus services.</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="lg" className="h-14 w-14 rounded-full border-border hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-colors">
                      <ThumbsUp className="w-6 h-6" />
                    </Button>
                    <Button variant="outline" size="lg" className="h-14 w-14 rounded-full border-border hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                      <ThumbsDown className="w-6 h-6" />
                    </Button>
                  </div>
                </div>
                <Textarea placeholder="Any additional comments? (Optional)" className="bg-background/80" />
                <Button className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700 text-white">Submit Feedback</Button>
              </CardContent>
            </Card>
          )}

        </motion.div>

        {/* RIGHT COLUMN: Tracking & Status */}
        <motion.div variants={item} className="space-y-6">
          
          {/* Status Progress Tracker */}
          <Card className="glass border-border/50 bg-gradient-to-br from-background to-brand-50/20">
            <CardHeader>
              <CardTitle className="text-lg">Delivery Tracker</CardTitle>
              <CardDescription>Real-time status of your request</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative pl-8 space-y-8 py-2">
                {/* Vertical Line */}
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border rounded-full" />
                <div className="absolute left-3 top-2 w-0.5 bg-brand-500 rounded-full transition-all duration-700" 
                     style={{ height: `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%` }} />

                {STATUS_STEPS.map((step, index) => {
                  const isCompleted = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  
                  return (
                    <div key={step} className={`relative flex flex-col gap-1 ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                      {/* Step Node */}
                      <div className={`absolute -left-8 w-6 h-6 rounded-full border-4 flex items-center justify-center transition-colors duration-300 ${
                        isCompleted 
                          ? 'border-brand-100 bg-brand-500' 
                          : 'border-background bg-border'
                      }`}>
                        {isCompleted && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                      
                      {/* Step Content */}
                      <h4 className={`text-sm font-bold tracking-tight ${isCurrent ? 'text-brand-600' : ''}`}>
                        {step.replace("_", " ")}
                      </h4>
                      {isCompleted && (
                        <p className="text-xs text-muted-foreground">
                          {index === 0 && "Complaint was successfully submitted"}
                          {index === 1 && "Reviewed by routing AI"}
                          {index === 2 && "Facilities team is on it"}
                          {index === 3 && "Issue has been resolved"}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Timeline */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" /> Full History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-0.5 text-brand-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Complaint Created</p>
                    <p className="text-xs text-muted-foreground mt-1">{format(new Date(complaint.createdAt), "MMM d, yyyy 'at' p")}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5 text-blue-600">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Assigned to Facilities</p>
                    <p className="text-xs text-muted-foreground mt-1">Routed by System AI</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5 text-orange-600">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Priority Updated</p>
                    <p className="text-xs text-foreground/70 mt-1">Priority elevated to HIGH due to safety risks.</p>
                    <p className="text-xs text-muted-foreground mt-1">By Jane Staff</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

        </motion.div>
      </div>
    </motion.div>
  );
}
