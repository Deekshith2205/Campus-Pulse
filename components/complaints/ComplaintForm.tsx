"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Loader2, UploadCloud, CheckCircle2, Image as ImageIcon, X } from "lucide-react";
import { toast } from "sonner";
import { createComplaintSchema, type CreateComplaintInput } from "@/lib/validations/complaint.schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Infrastructure",
  "Electrical",
  "Water",
  "Network",
  "Hostel",
  "Security",
  "Academic",
  "Other"
];

export function ComplaintForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateComplaintInput>({
    resolver: zodResolver(createComplaintSchema),
    defaultValues: {
      category: undefined,
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    
    if (!selected.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    
    if (selected.size > 5 * 1024 * 1024) {
      toast.error("File must be less than 5MB");
      return;
    }

    setFile(selected);
    const objectUrl = URL.createObjectURL(selected);
    setPreview(objectUrl);
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    setValue("imageUrl", undefined);
  };

  const onSubmit = async (data: CreateComplaintInput) => {
    let finalImageUrl = data.imageUrl;

    // Upload file if selected
    if (file) {
      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        
        const uploadJson = await uploadRes.json();
        
        if (!uploadRes.ok) {
          throw new Error(uploadJson.error || "Upload failed");
        }
        
        finalImageUrl = uploadJson.url;
      } catch (error: any) {
        toast.error(error.message);
        setIsUploading(false);
        return;
      }
    }

    // Submit complaint
    try {
      const payload = { ...data, imageUrl: finalImageUrl };
      
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const json = await res.json();
      
      if (!res.ok) {
        throw new Error(json.error || "Failed to submit complaint");
      }
      
      toast.success("Complaint submitted successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message);
      setIsUploading(false);
    }
  };

  const isWorking = isSubmitting || isUploading;

  return (
    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="title" className="text-sm font-medium">Issue Title</Label>
            <Input
              id="title"
              placeholder="Brief summary of the issue..."
              disabled={isWorking}
              className={cn("h-11 input-brand", errors.title && "border-red-400")}
              {...register("title")}
            />
            {errors.title && <p className="text-xs text-red-500">⚠ {errors.title.message}</p>}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label htmlFor="category" className="text-sm font-medium">Category</Label>
            <Select onValueChange={(val) => setValue("category", val as any)} disabled={isWorking}>
              <SelectTrigger className={cn("h-11 input-brand", errors.category && "border-red-400")}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-xs text-red-500">⚠ {errors.category.message}</p>}
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label htmlFor="location" className="text-sm font-medium">Location</Label>
            <Input
              id="location"
              placeholder="e.g. Block A, Floor 2"
              disabled={isWorking}
              className={cn("h-11 input-brand", errors.location && "border-red-400")}
              {...register("location")}
            />
            {errors.location && <p className="text-xs text-red-500">⚠ {errors.location.message}</p>}
          </div>

          {/* Description */}
          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="description" className="text-sm font-medium">Detailed Description</Label>
            <Textarea
              id="description"
              placeholder="Please describe the issue in detail. The more information, the better our staff can assist."
              disabled={isWorking}
              className={cn("min-h-[120px] resize-y input-brand", errors.description && "border-red-400")}
              {...register("description")}
            />
            {errors.description && <p className="text-xs text-red-500">⚠ {errors.description.message}</p>}
          </div>

          {/* Image Upload */}
          <div className="space-y-1.5 md:col-span-2">
            <Label className="text-sm font-medium">Attach an Image (Optional)</Label>
            
            {!preview ? (
              <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-muted/50 transition-colors relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={isWorking}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                />
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/50 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                  <UploadCloud className="w-6 h-6 text-indigo-500" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Click or drag image to upload</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
            ) : (
              <div className="relative inline-block border border-border rounded-xl overflow-hidden p-2 bg-muted/30">
                <div className="relative w-full max-w-sm aspect-video rounded-lg overflow-hidden border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt="Preview" className="object-cover w-full h-full" />
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  disabled={isWorking}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/50 hover:bg-red-500 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border flex justify-end gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.back()}
            disabled={isWorking}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isWorking}
            className="btn-brand h-11 px-8 rounded-xl font-semibold"
          >
            {isWorking ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {isUploading ? "Uploading..." : "Submitting..."}</>
            ) : (
              <><CheckCircle2 className="w-4 h-4 mr-2" /> Submit Complaint</>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
