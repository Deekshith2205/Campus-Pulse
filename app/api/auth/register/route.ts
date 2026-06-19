import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth.schemas";
import { buildApiResponse } from "@/lib/utils";

// POST /api/auth/register
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        buildApiResponse(false, undefined, parsed.error.issues[0].message),
        { status: 400 }
      );
    }

    const { name, email, password } = parsed.data;

    // Check for existing user
    const existing = await prisma.user.findFirst({
      where: {
        email: email.toLowerCase(),
      },
    });

    if (existing) {
      return NextResponse.json(
        buildApiResponse(false, undefined, `An account with this email address already exists`),
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "STUDENT",
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      buildApiResponse(true, user, undefined, "Account created successfully"),
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/auth/register]", error);
    return NextResponse.json(
      buildApiResponse(false, undefined, "Internal server error"),
      { status: 500 }
    );
  }
}
