"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, Eye, LayoutGrid, List, FileText, 
  AlertCircle, CheckCircle2, Clock, CalendarDays, Filter
} from "lucide-react";
import { MOCK_COMPLAINTS } from "@/lib/mock-data";
import Link from "next/link";
import { format } from "date-fns";

export default function ComplaintsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const filteredComplaints = MOCK_COMPLAINTS.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.complaintNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || c.status === statusFilter;
    const matchesPriority = priorityFilter === "ALL" || c.priority === priorityFilter;
    const matchesCategory = categoryFilter === "ALL" || c.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const stats = {
    total: MOCK_COMPLAINTS.length,
    critical: MOCK_COMPLAINTS.filter(c => c.priority === "CRITICAL").length,
    inProgress: MOCK_COMPLAINTS.filter(c => c.status === "IN_PROGRESS").length,
    resolved: MOCK_COMPLAINTS.filter(c => c.status === "RESOLVED").length,
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "CRITICAL": return <Badge className="bg-red-50 text-red-700 border-red-200 hover:bg-red-50">CRITICAL</Badge>;
      case "HIGH": return <Badge className="bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-50">HIGH</Badge>;
      default: return <Badge className="bg-green-50 text-green-700 border-green-200 hover:bg-green-50">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "RESOLVED": return <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50/50"><CheckCircle2 className="w-3 h-3 mr-1" /> Resolved</Badge>;
      case "IN_PROGRESS": return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50/50"><Clock className="w-3 h-3 mr-1" /> In Progress</Badge>;
      default: return <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50/50"><AlertCircle className="w-3 h-3 mr-1" /> Pending</Badge>;
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-[1600px] mx-auto">
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader title="Issue Management" description="Track, filter, and resolve campus issues efficiently." />
        <Button className="btn-brand" asChild>
          <Link href="/complaints/new">Report New Issue</Link>
        </Button>
      </motion.div>

      {/* STATISTICS SECTION */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Issues", value: stats.total, icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Critical Priority", value: stats.critical, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
          { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Resolved", value: stats.resolved, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" }
        ].map((stat, i) => (
          <Card key={i} className="glass border-border/50 overflow-hidden relative group">
            <CardContent className="p-5 flex justify-between items-center">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* CONTROLS SECTION */}
      <motion.div variants={item} className="bg-card/50 backdrop-blur-xl border border-border/50 p-4 rounded-2xl shadow-sm flex flex-col xl:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search ID or Title..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 bg-background" 
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[150px] h-10 bg-background"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="RESOLVED">Resolved</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-full sm:w-[150px] h-10 bg-background"><SelectValue placeholder="Priority" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Priorities</SelectItem>
              <SelectItem value="CRITICAL">Critical</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="LOW">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[160px] h-10 bg-background"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Categories</SelectItem>
              <SelectItem value="Infrastructure">Infrastructure</SelectItem>
              <SelectItem value="Electrical">Electrical</SelectItem>
              <SelectItem value="Water">Water</SelectItem>
              <SelectItem value="Network">Network</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 w-full xl:w-auto shrink-0 bg-muted/50 p-1 rounded-xl border border-border/50">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setViewMode("grid")}
            className={`px-3 py-1.5 h-8 rounded-lg ${viewMode === "grid" ? "bg-background shadow-sm text-brand-600" : "text-muted-foreground hover:text-foreground"}`}
          >
            <LayoutGrid className="w-4 h-4 mr-2" /> Grid
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setViewMode("table")}
            className={`px-3 py-1.5 h-8 rounded-lg ${viewMode === "table" ? "bg-background shadow-sm text-brand-600" : "text-muted-foreground hover:text-foreground"}`}
          >
            <List className="w-4 h-4 mr-2" /> Table
          </Button>
        </div>
      </motion.div>

      {/* CONTENT SECTION */}
      <motion.div variants={item}>
        <AnimatePresence mode="wait">
          {filteredComplaints.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-12 text-center border-2 border-dashed border-border/50 rounded-3xl bg-muted/10">
              <Filter className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-1">No complaints found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredComplaints.map((c) => (
                <Card key={c.id} className="glass hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300 group">
                  <CardHeader className="pb-3 border-b border-border/50 bg-muted/10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-xs font-semibold text-muted-foreground">{c.complaintNumber}</span>
                      {getStatusBadge(c.status)}
                    </div>
                    <CardTitle className="text-base font-bold leading-tight line-clamp-1 group-hover:text-brand-600 transition-colors">
                      {c.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      {getPriorityBadge(c.priority)}
                      <Badge variant="secondary" className="bg-muted/50">{c.category}</Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Department:</span>
                        <span className="font-medium">{c.department}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span className="font-medium flex items-center gap-1.5"><CalendarDays className="w-3 h-3" /> {format(new Date(c.createdAt), "MMM d, yyyy")}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full mt-2 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200 transition-colors" asChild>
                      <Link href={`/complaints/${c.id}`}>View Full Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          ) : (
            <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="glass border-border/50">
                <CardContent className="p-0 overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead className="w-[120px]">ID</TableHead>
                        <TableHead>Issue details</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredComplaints.map((c) => (
                        <TableRow key={c.id} className="hover:bg-muted/30 transition-colors cursor-pointer group">
                          <TableCell className="font-mono text-xs text-muted-foreground">{c.complaintNumber}</TableCell>
                          <TableCell>
                            <p className="font-semibold text-sm group-hover:text-brand-600 transition-colors">{c.title}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><CalendarDays className="w-3 h-3" /> {format(new Date(c.createdAt), "MMM d, yyyy")}</p>
                          </TableCell>
                          <TableCell><Badge variant="secondary" className="bg-muted/50">{c.category}</Badge></TableCell>
                          <TableCell><span className="text-sm font-medium">{c.department}</span></TableCell>
                          <TableCell>{getPriorityBadge(c.priority)}</TableCell>
                          <TableCell>{getStatusBadge(c.status)}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" asChild className="hover:bg-brand-50 hover:text-brand-600 transition-colors">
                              <Link href={`/complaints/${c.id}`}>
                                <Eye className="w-4 h-4" />
                              </Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
