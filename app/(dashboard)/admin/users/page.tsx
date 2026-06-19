"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const MOCK_USERS = [
  { id: "U1", name: "Jane Doe", email: "jane@univ.edu", role: "STUDENT", status: "ACTIVE" },
  { id: "U2", name: "John Staff", email: "john@univ.edu", role: "STAFF", status: "ACTIVE" },
  { id: "U3", name: "Admin Smith", email: "admin@univ.edu", role: "ADMIN", status: "ACTIVE" },
  { id: "U4", name: "Mark Drop", email: "mark@univ.edu", role: "STUDENT", status: "SUSPENDED" },
];

export default function AdminUsersPage() {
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
        <PageHeader title="Users" description="Manage platform access and roles" />
        <Button className="btn-brand"><Plus className="w-4 h-4 mr-2" /> Invite User</Button>
      </motion.div>

      <motion.div variants={item}>
        <Card className="glass border-border/50">
          <CardContent className="p-0">
            <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row gap-4 items-center justify-between bg-muted/20">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search users by name or email..." className="pl-9 h-10 bg-background border-border" />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" className="h-10 border-border"><Filter className="w-4 h-4 mr-2" /> Role</Button>
              </div>
            </div>
            
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_USERS.map((user) => (
                  <TableRow key={user.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        user.role === "ADMIN" ? "bg-indigo-50 text-indigo-700 border-indigo-200" :
                        user.role === "STAFF" ? "bg-blue-50 text-blue-700 border-blue-200" :
                        "bg-slate-50 text-slate-700 border-slate-200"
                      }>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={
                        user.status === "ACTIVE" ? "bg-green-100/50 text-green-700 hover:bg-green-100/50" : "bg-red-100/50 text-red-700 hover:bg-red-100/50"
                      }>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="link" className="text-brand-600">Edit</Button>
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
