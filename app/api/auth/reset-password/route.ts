import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { resetPasswordSchema } from "@/lib/validations/auth.schemas";
import { buildApiResponse } from "@/lib/utils";

// POST /api/auth/reset-password
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resetPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        buildApiResponse(false, undefined, parsed.error.issues[0].message),
        { status: 400 }
      );
    }

    const { token, password } = parsed.data;

    // Verify the reset token
    const secret = new TextEncoder().encode(
      process.env.AUTH_SECRET ?? "fallback-secret"
    );

    let payload: { sub?: string; email?: string; type?: string };
    try {
      const result = await jwtVerify(token, secret);
      payload = result.payload as typeof payload;
    } catch {
      return NextResponse.json(
        buildApiResponse(false, undefined, "This reset link is invalid or has expired. Please request a new one."),
        { status: 400 }
      );
    }

    if (payload.type !== "password-reset" || !payload.sub) {
      return NextResponse.json(
        buildApiResponse(false, undefined, "Invalid reset token."),
        { status: 400 }
      );
    }

    // Verify user still exists
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json(
        buildApiResponse(false, undefined, "Account not found."),
        { status: 404 }
      );
    }

    // Hash new password and update
    const hashedPassword = await bcrypt.hash(password, 12);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    return NextResponse.json(
      buildApiResponse(true, undefined, undefined, "Password updated successfully. You can now sign in.")
    );
  } catch (error) {
    console.error("[POST /api/auth/reset-password]", error);
    return NextResponse.json(
      buildApiResponse(false, undefined, "Internal server error"),
      { status: 500 }
    );
  }
}
