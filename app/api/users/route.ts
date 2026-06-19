import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { buildApiResponse } from "@/lib/utils";
import { z } from "zod";

// GET /api/users — admin only, list users with filters
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(buildApiResponse(false, undefined, "Unauthorized"), { status: 401 });
    }
    if (session.user.role !== "ADMIN") {
      return NextResponse.json(buildApiResponse(false, undefined, "Forbidden"), { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "20");
    const search = searchParams.get("search") ?? undefined;
    const role = searchParams.get("role") ?? undefined;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};
    if (role) where.role = role;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { studentId: { contains: search, mode: "insensitive" } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          _count: { select: { complaintsCreated: true } },
        },
      }),
      prisma.user.count({ where }),
    ]);

    return NextResponse.json(
      buildApiResponse(true, users, undefined, undefined),
      {
        headers: {
          "X-Total-Count": String(total),
          "X-Total-Pages": String(Math.ceil(total / limit)),
        },
      }
    );
  } catch (error) {
    console.error("[GET /api/users]", error);
    return NextResponse.json(buildApiResponse(false, undefined, "Internal server error"), { status: 500 });
  }
}
