"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, UploadCloud, CheckCircle2, X } from "lucide-react";
import { toast } from "sonner";
import { createComplaintSchema, type CreateComplaintInput } from "@/lib/validations/complaint.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Infrastructure", "Electrical", "Water", "Network", 
  "Hostel", "Security", "Academic", "Other"
];

export function ComplaintFormMock() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isWorking, setIsWorking] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<CreateComplaintInput>({
    resolver: zodResolver(createComplaintSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
  };

  const onSubmit = async (data: CreateComplaintInput) => {
    setIsWorking(true);
    // Simulate UI-only backend connection delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsWorking(false);
    toast.success("Complaint submitted successfully!");
    router.push("/dashboard");
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-3xl p-6 md:p-8 shadow-2xl shadow-brand-500/5">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={item} className="space-y-2 md:col-span-2">
            <Label htmlFor="title">Issue Title</Label>
            <Input id="title" placeholder="Brief summary of the issue..." disabled={isWorking} className={cn("h-12 input-brand bg-background/50", errors.title && "border-red-400")} {...register("title")} />
          </motion.div>

          <motion.div variants={item} className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select onValueChange={(val) => setValue("category", val as any)} disabled={isWorking}>
              <SelectTrigger className={cn("h-12 input-brand bg-background/50", errors.category && "border-red-400")}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>
          </motion.div>

          <motion.div variants={item} className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="e.g. Block A, Floor 2" disabled={isWorking} className="h-12 input-brand bg-background/50" {...register("location")} />
          </motion.div>

          <motion.div variants={item} className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Detailed Description</Label>
            <Textarea id="description" placeholder="Please describe the issue in detail..." disabled={isWorking} className={cn("min-h-[140px] resize-y input-brand bg-background/50", errors.description && "border-red-400")} {...register("description")} />
          </motion.div>

          <motion.div variants={item} className="space-y-2 md:col-span-2">
            <Label>Attach an Image (Optional)</Label>
            {!preview ? (
              <div className="border-2 border-dashed border-border/60 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:bg-muted/30 transition-colors relative group bg-background/30">
                <input type="file" accept="image/*" onChange={handleFileChange} disabled={isWorking} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" />
                <div className="w-14 h-14 bg-brand-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-6 h-6 text-brand-500" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-foreground">Click or drag image to upload</p>
                  <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
            ) : (
              <div className="relative inline-block border border-border rounded-2xl overflow-hidden p-2 bg-muted/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Preview" className="object-cover w-full max-w-sm rounded-xl aspect-video" />
                <button type="button" onClick={removeFile} disabled={isWorking} className="absolute top-4 right-4 w-8 h-8 bg-black/60 hover:bg-red-500 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>

        <motion.div variants={item} className="pt-6 border-t border-border/50 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={() => router.back()} disabled={isWorking} className="rounded-xl h-12 px-6">Cancel</Button>
          <Button type="submit" disabled={isWorking} className="btn-brand h-12 px-8 rounded-xl font-bold text-base shadow-lg shadow-brand-500/20">
            {isWorking ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> : <><CheckCircle2 className="w-5 h-5 mr-2" /> Submit Complaint</>}
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}
