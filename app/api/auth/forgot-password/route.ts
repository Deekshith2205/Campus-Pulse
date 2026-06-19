import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import prisma from "@/lib/prisma";
import { forgotPasswordSchema } from "@/lib/validations/auth.schemas";
import { buildApiResponse } from "@/lib/utils";

// POST /api/auth/forgot-password
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = forgotPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        buildApiResponse(false, undefined, parsed.error.issues[0].message),
        { status: 400 }
      );
    }

    const { email } = parsed.data;

    // Always respond the same to prevent email enumeration attacks
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: { id: true, name: true, email: true },
    });

    if (!user) {
      // Generic success — don't reveal if the account exists
      return NextResponse.json(
        buildApiResponse(true, undefined, undefined, "If an account with that email exists, a reset link has been sent.")
      );
    }

    // Generate a signed JWT reset token (expires in 1 hour)
    const secret = new TextEncoder().encode(
      process.env.AUTH_SECRET ?? "fallback-secret"
    );

    const token = await new SignJWT({ sub: user.id, email: user.email, type: "password-reset" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1h")
      .setIssuedAt()
      .sign(secret);

    const resetUrl = `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/reset-password?token=${token}`;

    // In production, send email here. For dev, return the link.
    const isDev = process.env.NODE_ENV === "development";

    return NextResponse.json(
      buildApiResponse(
        true,
        isDev ? { resetUrl } : undefined,
        undefined,
        "If an account with that email exists, a reset link has been sent."
      )
    );
  } catch (error) {
    console.error("[POST /api/auth/forgot-password]", error);
    return NextResponse.json(
      buildApiResponse(false, undefined, "Internal server error"),
      { status: 500 }
    );
  }
}
