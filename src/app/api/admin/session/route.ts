import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/supabase/admin-auth";

export async function GET() {
  const session = await getAdminSession();

  if (!session.authorized) {
    if (session.reason === "unauthenticated") {
      return NextResponse.json(
        { authorized: false, error: "Authenticated session not found." },
        { status: 401 }
      );
    }
    if (session.reason === "error") {
      return NextResponse.json(
        { authorized: false, error: session.errorMessage || "Database verification error." },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { authorized: false, error: "Access denied: this account is not an active administrator." },
      { status: 403 }
    );
  }

  return NextResponse.json({
    authorized: true,
    role: session.admin.role,
  });
}
