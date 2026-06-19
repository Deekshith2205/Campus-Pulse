"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Mic, Image as ImageIcon, Sparkles, Bot, User, 
  ChevronRight, AlertTriangle, Building2, MapPin, Tag,
  Clock, CheckCircle2, MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_USER } from "@/lib/mock-data";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface ExtractedData {
  title?: string;
  category?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  severity?: string;
  department?: string;
  location?: string;
}

export function AIAssistantMock() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      content: "Hi! I'm CampusPulse AI. Tell me about the issue you're facing, and I'll help you submit it to the right department immediately.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI Processing & Data Extraction
    setTimeout(() => {
      setIsTyping(false);
      
      const isFanIssue = userMsg.content.toLowerCase().includes("fan") && userMsg.content.toLowerCase().includes("301");
      
      if (isFanIssue) {
        setExtractedData({
          title: "Broken Ceiling Fan in Room 301",
          category: "Electrical",
          priority: "HIGH",
          severity: "Medium Impact - Affects Living Conditions",
          department: "Facilities & Maintenance",
          location: "Block A, Room 301"
        });
        
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: "I've analyzed your request. It looks like an electrical issue with the fan in Room 301. I have prepared the complaint details on the right. Would you like me to submit this to the Facilities department for you?",
          timestamp: new Date()
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: "I've noted that down. Could you provide a bit more detail about the exact location so I can route it to the correct team?",
          timestamp: new Date()
        }]);
      }
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] min-h-[600px] flex flex-col lg:flex-row gap-6 relative">
      
      {/* LEFT: Chat Interface */}
      <Card className="flex-1 glass border-border/50 flex flex-col overflow-hidden shadow-2xl shadow-brand-500/5">
        
        {/* Chat Header */}
        <div className="h-16 border-b border-border/50 flex items-center px-6 shrink-0 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center border border-brand-200">
              <Sparkles className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">CampusPulse AI</h2>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Online
              </p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-gradient-to-b from-background/50 to-background">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-sm ${msg.role === "ai" ? "bg-brand-500 text-white" : "bg-muted"}`}>
                  {msg.role === "ai" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                
                <div className={`p-4 rounded-2xl text-sm shadow-sm ${
                  msg.role === "user" 
                    ? "bg-foreground text-background rounded-tr-sm" 
                    : "bg-card border border-border/50 rounded-tl-sm text-foreground"
                }`}>
                  <p className="leading-relaxed">{msg.content}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex gap-4 max-w-[85%]"
              >
                <div className="w-8 h-8 rounded-full shrink-0 bg-brand-500 text-white flex items-center justify-center shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl rounded-tl-sm bg-card border border-border/50 flex items-center gap-2 shadow-sm">
                  <motion.div className="w-2 h-2 rounded-full bg-brand-500" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                  <motion.div className="w-2 h-2 rounded-full bg-brand-500" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                  <motion.div className="w-2 h-2 rounded-full bg-brand-500" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-background border-t border-border/50 shrink-0">
          <div className="flex gap-2">
            <div className="flex-1 relative group">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message CampusPulse AI..."
                className="min-h-[56px] max-h-[150px] resize-none rounded-2xl bg-muted/30 border-border/50 pl-4 pr-24 py-4 scrollbar-hide focus-visible:ring-brand-500 focus-visible:bg-background transition-colors shadow-inner"
              />
              <div className="absolute right-2 bottom-2 flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-brand-500 rounded-full">
                  <Mic className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-brand-500 rounded-full">
                  <ImageIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button 
              onClick={handleSend} 
              disabled={!input.trim() || isTyping}
              className="h-14 w-14 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/20 shrink-0 transition-transform active:scale-95 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {["The fan in Room 301 is not working.", "Water leak in Block B", "Wifi is down in the library"].map((suggestion, i) => (
              <button 
                key={i}
                onClick={() => setInput(suggestion)}
                className="text-xs px-3 py-1.5 rounded-full border border-border/50 bg-muted/30 text-muted-foreground hover:text-foreground hover:bg-muted whitespace-nowrap transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* RIGHT: AI Analysis Panel */}
      <Card className="w-full lg:w-[400px] glass border-border/50 flex flex-col shrink-0 shadow-2xl shadow-brand-500/5 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="h-16 border-b border-border/50 flex items-center px-6 shrink-0 bg-muted/20">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <MoreHorizontal className="w-4 h-4 text-brand-500" />
            Live Analysis
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <AnimatePresence mode="wait">
            {!extractedData ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center text-muted-foreground space-y-4 opacity-50"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center border border-border">
                  <Bot className="w-8 h-8 text-muted-foreground/50" />
                </div>
                <div>
                  <p className="text-sm font-medium">Listening for details...</p>
                  <p className="text-xs">Describe your issue to see AI extraction</p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="data"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Title */}
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Generated Title</p>
                  <div className="p-3 bg-muted/30 border border-border/50 rounded-xl font-medium text-sm">
                    {extractedData.title}
                  </div>
                </div>

                {/* Priority & Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5"><Tag className="w-3 h-3" /> Category</p>
                    <Badge variant="outline" className="bg-background w-full justify-center py-1 border-border/50">{extractedData.category}</Badge>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5"><AlertTriangle className="w-3 h-3" /> Priority</p>
                    <Badge variant="outline" className={`w-full justify-center py-1 ${
                      extractedData.priority === "CRITICAL" ? "bg-red-50 text-red-700 border-red-200" :
                      extractedData.priority === "HIGH" ? "bg-orange-50 text-orange-700 border-orange-200" :
                      "bg-brand-50 text-brand-700 border-brand-200"
                    }`}>
                      {extractedData.priority}
                    </Badge>
                  </div>
                </div>

                {/* Additional Metadata */}
                <div className="space-y-3 p-4 rounded-xl border border-border/50 bg-background/50">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Department Route</p>
                      <p className="text-sm font-medium">{extractedData.department}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Location Detected</p>
                      <p className="text-sm font-medium">{extractedData.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Severity Assessment</p>
                      <p className="text-sm font-medium">{extractedData.severity}</p>
                    </div>
                  </div>
                </div>

                {/* Suggested Actions */}
                <div className="pt-4 border-t border-border/50 space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Suggested Action</p>
                  <Button className="w-full btn-brand group relative overflow-hidden rounded-xl h-12">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Submit to {extractedData.department?.split(" ")[0]}
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
}
