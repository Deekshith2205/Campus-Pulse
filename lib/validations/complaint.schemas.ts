import { z } from "zod";
import { Priority, Severity, ComplaintStatus } from "@prisma/client";

// ── Create Complaint Schema ───────────────────────────────────────────────────
export const createComplaintSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(10, "Title must be at least 10 characters")
    .max(150, "Title must be at most 150 characters"),
  description: z
    .string()
    .min(1, "Description is required")
    .min(20, "Please provide more detail (at least 20 characters)")
    .max(2000, "Description is too long"),
  category: z.enum([
    "Infrastructure",
    "Electrical",
    "Water",
    "Network",
    "Hostel",
    "Security",
    "Academic",
    "Other"
  ], {
    error: "Please select a category",
  }),
  location: z.string().max(200, "Location too long").optional(),
  imageUrl: z.string().url().optional(),
  priority: z.nativeEnum(Priority).optional(),
  severity: z.nativeEnum(Severity).optional(),
  departmentId: z.string().optional(),
});

export type CreateComplaintInput = z.infer<typeof createComplaintSchema>;

// ── Update Complaint Schema (staff/admin) ─────────────────────────────────────
export const updateComplaintSchema = z.object({
  title: z.string().min(10).max(150).optional(),
  description: z.string().min(20).max(2000).optional(),
  category: z.enum([
    "Infrastructure",
    "Electrical",
    "Water",
    "Network",
    "Hostel",
    "Security",
    "Academic",
    "Other"
  ]).optional(),
  location: z.string().max(200).optional(),
  imageUrl: z.string().url().optional(),
  priority: z.nativeEnum(Priority).optional(),
  severity: z.nativeEnum(Severity).optional(),
  assignedToId: z.string().optional().nullable(),
  departmentId: z.string().optional().nullable(),
});

export type UpdateComplaintInput = z.infer<typeof updateComplaintSchema>;

// ── Status Change Schema ──────────────────────────────────────────────────────
export const statusChangeSchema = z.object({
  status: z.nativeEnum(ComplaintStatus),
  note: z.string().max(500, "Note too long").optional(),
});

export type StatusChangeInput = z.infer<typeof statusChangeSchema>;

// ── Add Comment Schema ────────────────────────────────────────────────────────
export const addCommentSchema = z.object({
  content: z
    .string()
    .min(1, "Comment cannot be empty")
    .max(1000, "Comment is too long"),
});

export type AddCommentInput = z.infer<typeof addCommentSchema>;

// ── Filter / Search Schema ────────────────────────────────────────────────────
export const complaintFilterSchema = z.object({
  status: z.nativeEnum(ComplaintStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  severity: z.nativeEnum(Severity).optional(),
  category: z.string().optional(),
  departmentId: z.string().optional(),
  assignedToId: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(["createdAt", "updatedAt", "priority", "status", "severity"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type ComplaintFilterInput = z.infer<typeof complaintFilterSchema>;
