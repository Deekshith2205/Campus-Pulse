import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { createComplaintSchema, complaintFilterSchema } from "@/lib/validations/complaint.schemas";
import { buildApiResponse } from "@/lib/utils";

// Helper to generate a unique complaint number
async function generateComplaintNumber() {
  const count = await prisma.complaint.count();
  const year = new Date().getFullYear();
  return `CMP-${year}-${String(count + 1).padStart(3, "0")}`;
}

// GET /api/complaints — list with filters, pagination, role-based scope
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), {
        status: 401,
      });
    }

    const { searchParams } = new URL(request.url);
    const filters = complaintFilterSchema.parse(
      Object.fromEntries(searchParams.entries())
    );

    const { page, limit, search, sortBy, sortOrder, status, priority, severity, category, departmentId, assignedToId } = filters;
    const skip = (page - 1) * limit;

    // Build where clause
    const where: Record<string, unknown> = {};

    // Students only see their own complaints
    if (session.user.role === "STUDENT") {
      where.createdById = session.user.id;
    }

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (severity) where.severity = severity;
    if (category) where.category = category;
    if (departmentId) where.departmentId = departmentId;
    if (assignedToId) where.assignedToId = assignedToId;
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { complaintNumber: { contains: search, mode: "insensitive" } },
      ];
    }

    const [complaints, total] = await Promise.all([
      prisma.complaint.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          createdBy: {
            select: { id: true, name: true, email: true },
          },
          department: {
            select: { id: true, name: true },
          },
          assignedTo: {
            select: { id: true, name: true, email: true },
          },
          _count: { select: { comments: true, supports: true } },
        },
      }),
      prisma.complaint.count({ where }),
    ]);

    return NextResponse.json(
      buildApiResponse(true, complaints, undefined, undefined),
      {
        status: 200,
        headers: {
          "X-Total-Count": String(total),
          "X-Page": String(page),
          "X-Total-Pages": String(Math.ceil(total / limit)),
        },
      }
    );
  } catch (error) {
    console.error("[GET /api/complaints]", error);
    return NextResponse.json(
      buildApiResponse(false, undefined, "Internal server error"),
      { status: 500 }
    );
  }
}

// POST /api/complaints — create (student only)
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), {
        status: 401,
      });
    }
    if (session.user.role !== "STUDENT") {
      return NextResponse.json(
        buildApiResponse(false, undefined, "Only students can submit complaints"),
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsed = createComplaintSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        buildApiResponse(false, undefined, parsed.error.issues[0].message),
        { status: 400 }
      );
    }

    const { title, description, category, location, priority, severity, imageUrl, departmentId } = parsed.data;

    const complaintNumber = await generateComplaintNumber();

    const complaint = await prisma.complaint.create({
      data: {
        complaintNumber,
        title,
        description,
        category,
        location,
        priority: priority ?? "MEDIUM",
        severity: severity ?? "MINOR",
        imageUrl,
        departmentId,
        createdById: session.user.id,
      },
      include: {
        department: { select: { id: true, name: true } },
        createdBy: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(
      buildApiResponse(true, complaint, undefined, "Complaint submitted successfully"),
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/complaints]", error);
    return NextResponse.json(
      buildApiResponse(false, undefined, "Internal server error"),
      { status: 500 }
    );
  }
}
