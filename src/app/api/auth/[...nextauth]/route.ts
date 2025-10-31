import { NextRequest, NextResponse } from "next/server";
import { API_ENDPOINTS, API_CONFIG, LoginResponse } from "@financier/shared";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Handle POST requests for authentication (proxy to Django)
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as unknown;
    const { email, password } = loginSchema.parse(body);

    // Call Django JWT endpoint
    const djangoUrl = process.env.NEXT_PUBLIC_API_URL || API_CONFIG.BASE_URL;
    const response = await fetch(`${djangoUrl}${API_ENDPOINTS.AUTH.LOGIN}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: "Invalid credentials", details: errorData },
        { status: response.status }
      );
    }

    const data = (await response.json()) as LoginResponse;

    // Set HTTP-only cookies for tokens (more secure than localStorage)
    const nextResponse = NextResponse.json(data);
    nextResponse.cookies.set("access_token", data.access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });
    nextResponse.cookies.set("refresh_token", data.refresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return nextResponse;
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: err.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Handle other methods - return 405 Method Not Allowed
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
