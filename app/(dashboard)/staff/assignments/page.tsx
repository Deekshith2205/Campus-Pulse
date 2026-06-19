"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, GripVertical, Clock } from "lucide-react";
import { MOCK_COMPLAINTS } from "@/lib/mock-data";
import { format } from "date-fns";

export default function StaffAssignmentsPage() {
  const [columns] = useState([
    { id: "PENDING", title: "To Do", color: "bg-amber-500" },
    { id: "IN_PROGRESS", title: "In Progress", color: "bg-blue-500" },
    { id: "RESOLVED", title: "Done", color: "bg-emerald-500" },
  ]);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 h-full flex flex-col">
      <motion.div variants={item} className="flex justify-between items-center">
        <PageHeader title="My Assignments" description="Manage your active workload" />
        <Button className="btn-brand">Auto-assign Next</Button>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-[500px]">
        {columns.map((col) => {
          const columnIssues = MOCK_COMPLAINTS.filter((c) => c.status === col.id);
          
          return (
            <div key={col.id} className="bg-muted/30 rounded-3xl p-4 flex flex-col gap-4 border border-border/50">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${col.color}`} />
                  <h3 className="font-semibold">{col.title}</h3>
                  <Badge variant="secondary" className="rounded-full bg-background/80 ml-1">{columnIssues.length}</Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><MoreHorizontal className="w-4 h-4" /></Button>
              </div>
              
              <div className="flex flex-col gap-3 flex-1 overflow-y-auto pb-4">
                {columnIssues.map((issue) => (
                  <Card key={issue.id} className="glass border-border/50 shadow-sm cursor-grab active:cursor-grabbing hover:border-brand-500/30 transition-colors group">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <Badge variant="outline" className={
                          issue.priority === "CRITICAL" ? "bg-red-50 text-red-700 border-red-200" :
                          issue.priority === "HIGH" ? "bg-orange-50 text-orange-700 border-orange-200" :
                          "bg-green-50 text-green-700 border-green-200"
                        }>
                          {issue.priority}
                        </Badge>
                        <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <h4 className="font-semibold text-sm mb-1 leading-tight">{issue.title}</h4>
                      <p className="text-xs text-muted-foreground mb-4 truncate">{issue.location}</p>
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <span className="font-medium">{issue.complaintNumber}</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {format(new Date(issue.createdAt), "MMM d")}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {columnIssues.length === 0 && (
                  <div className="flex items-center justify-center h-24 border-2 border-dashed border-border/60 rounded-xl text-sm text-muted-foreground bg-background/50">
                    Drop issues here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
