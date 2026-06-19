// ──────────────────────────────────────────────────────────────────────────────
// CampusPulse AI — Shared App Types
// ──────────────────────────────────────────────────────────────────────────────

import type { Role, ComplaintStatus, Priority } from "@prisma/client";

// ── Re-export Prisma enums for convenience ────────────────────────────────────
export type { Role, ComplaintStatus, Priority };

// ── API Response Envelope ─────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

// ── Navigation ────────────────────────────────────────────────────────────────
export interface NavItem {
  title: string;
  href: string;
  icon: string; // Lucide icon name
  badge?: string | number;
  roles: Role[];
  children?: NavItem[];
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string | null;
  studentId?: string | null;
  department?: string | null;
}

// ── Complaint ─────────────────────────────────────────────────────────────────
export interface ComplaintWithRelations {
  id: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  priority: Priority;
  location: string | null;
  building: string | null;
  room: string | null;
  attachments: string[];
  tags: string[];
  aiSummary: string | null;
  sentimentScore: number | null;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt: Date | null;
  student: {
    id: string;
    name: string;
    email: string;
    studentId: string | null;
    department: string | null;
    avatar: string | null;
  };
  category: {
    id: string;
    name: string;
    icon: string | null;
    color: string | null;
  };
  assignedTo: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
  } | null;
  _count?: {
    comments: number;
  };
}

// ── Dashboard Stats ───────────────────────────────────────────────────────────
export interface DashboardStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  rejected: number;
  critical: number;
}
