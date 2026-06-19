"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Edit2, Trash2 } from "lucide-react";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";

export default function AdminDepartmentsPage() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader title="Departments" description="Manage campus departments and routing" />
        <Button className="btn-brand"><Plus className="w-4 h-4 mr-2" /> Add Department</Button>
      </motion.div>

      <motion.div variants={item}>
        <Card className="glass border-border/50">
          <CardContent className="p-0">
            <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row gap-4 items-center justify-between bg-muted/20">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search departments..." className="pl-9 h-10 bg-background border-border" />
              </div>
            </div>
            
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Department Name</TableHead>
                  <TableHead className="text-right">Active Issues</TableHead>
                  <TableHead className="text-right">Resolved Issues</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_DEPARTMENTS.map((dept) => (
                  <TableRow key={dept.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">{dept.name}</TableCell>
                    <TableCell className="text-right font-semibold text-amber-600">{dept.activeIssues}</TableCell>
                    <TableCell className="text-right text-emerald-600">{dept.resolvedIssues}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="hover:text-blue-600"><Edit2 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="hover:text-red-600"><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
