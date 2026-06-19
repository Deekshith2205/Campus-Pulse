import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { updateComplaintSchema, statusChangeSchema } from "@/lib/validations/complaint.schemas";
import { buildApiResponse } from "@/lib/utils";

// GET /api/complaints/[id]
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), { status: 401 });
    }

    const { id } = await params;

    const complaint = await prisma.complaint.findUnique({
      where: { id },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        department: { select: { id: true, name: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
        comments: {
          include: {
            user: { select: { id: true, name: true, role: true } },
          },
          orderBy: { createdAt: "asc" },
        },
        supports: {
          select: { userId: true },
        },
      },
    });

    if (!complaint) {
      return NextResponse.json(buildApiResponse(false, undefined, "Complaint not found"), { status: 404 });
    }

    // Students can only view their own complaints
    if (session.user.role === "STUDENT" && complaint.createdById !== session.user.id) {
      return NextResponse.json(buildApiResponse(false, undefined, "Forbidden"), { status: 403 });
    }

    return NextResponse.json(buildApiResponse(true, complaint));
  } catch (error) {
    console.error("[GET /api/complaints/[id]]", error);
    return NextResponse.json(buildApiResponse(false, undefined, "Internal server error"), { status: 500 });
  }
}

// PATCH /api/complaints/[id] — update fields or change status (staff/admin)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), { status: 401 });
    }
    if (session.user.role === "STUDENT") {
      return NextResponse.json(buildApiResponse(false, undefined, "Forbidden"), { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();

    // Check if this is a status change or a field update
    if (body.status !== undefined) {
      const parsed = statusChangeSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          buildApiResponse(false, undefined, parsed.error.issues[0].message),
          { status: 400 }
        );
      }

      const existing = await prisma.complaint.findUnique({ where: { id }, select: { status: true } });
      if (!existing) {
        return NextResponse.json(buildApiResponse(false, undefined, "Complaint not found"), { status: 404 });
      }

      const updated = await prisma.complaint.update({
        where: { id },
        data: {
          status: parsed.data.status,
          comments: parsed.data.note ? {
            create: {
              content: parsed.data.note,
              userId: session.user.id,
            },
          } : undefined,
        },
      });

      return NextResponse.json(buildApiResponse(true, updated, undefined, "Status updated"));
    }

    // General field update
    const parsed = updateComplaintSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        buildApiResponse(false, undefined, parsed.error.issues[0].message),
        { status: 400 }
      );
    }

    const updated = await prisma.complaint.update({
      where: { id },
      data: parsed.data,
    });

    return NextResponse.json(buildApiResponse(true, updated, undefined, "Complaint updated"));
  } catch (error) {
    console.error("[PATCH /api/complaints/[id]]", error);
    return NextResponse.json(buildApiResponse(false, undefined, "Internal server error"), { status: 500 });
  }
}

// DELETE /api/complaints/[id] — admin only
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), { status: 401 });
    }
    if (session.user.role !== "ADMIN") {
      return NextResponse.json(buildApiResponse(false, undefined, "Forbidden — admin only"), { status: 403 });
    }

    const { id } = await params;

    await prisma.complaint.delete({ where: { id } });

    return NextResponse.json(buildApiResponse(true, null, undefined, "Complaint deleted"));
  } catch (error) {
    console.error("[DELETE /api/complaints/[id]]", error);
    return NextResponse.json(buildApiResponse(false, undefined, "Internal server error"), { status: 500 });
  }
}
