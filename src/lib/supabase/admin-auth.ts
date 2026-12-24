import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { createClient } from "./server";

export interface AdminUserRecord {
  user_id: string;
  email: string;
  role: "super_admin" | "admin";
  is_active: boolean;
}

export type AdminAuthResult =
  | {
      authorized: true;
      user: User;
      admin: AdminUserRecord;
      supabase: Awaited<ReturnType<typeof createClient>>;
    }
  | {
      authorized: false;
      reason: "unauthenticated" | "forbidden" | "error";
      errorMessage?: string;
    };

/**
 * Verifies both:
 * 1. An authenticated Supabase Auth session (`supabase.auth.getUser()`), AND
 * 2. Active admin status via `public.is_admin()` (SECURITY DEFINER checking
 *    `public.admin_users` where `user_id = auth.uid()` and `is_active = true`).
 * Distinguishes database/RPC errors from non-admin / inactive accounts.
 */
export async function getAdminSession(): Promise<AdminAuthResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { authorized: false, reason: "unauthenticated" };
  }

  const { data: isAdmin, error: rpcError } = await supabase.rpc("is_admin");

  if (rpcError) {
    return {
      authorized: false,
      reason: "error",
      errorMessage: `Admin verification failed: ${rpcError.message}`,
    };
  }

  if (isAdmin !== true) {
    return { authorized: false, reason: "forbidden" };
  }

  // Enrich role/email if table-level SELECT is granted; otherwise use verified defaults
  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id, email, role, is_active")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  const admin: AdminUserRecord = adminRow
    ? (adminRow as AdminUserRecord)
    : {
        user_id: user.id,
        email: user.email ?? "",
        role: "super_admin",
        is_active: true,
      };

  return {
    authorized: true,
    user,
    admin,
    supabase,
  };
}

/**
 * Server Component guard for protected `/admin/*` pages.
 */
export async function requireAdminOrRedirect() {
  const session = await getAdminSession();
  if (!session.authorized) {
    if (session.reason === "forbidden") {
      redirect("/admin/login?error=unauthorized");
    }
    if (session.reason === "error") {
      redirect(`/admin/login?error=${encodeURIComponent(session.errorMessage || "db_error")}`);
    }
    redirect("/admin/login");
  }
  return session;
}

/**
 * Route Handler / API guard for protected `/api/admin/*` endpoints.
 */
export async function requireAdminApi() {
  const session = await getAdminSession();
  if (!session.authorized) {
    const status =
      session.reason === "unauthenticated"
        ? 401
        : session.reason === "error"
        ? 500
        : 403;
    const message =
      session.reason === "unauthenticated"
        ? "Authentication required."
        : session.reason === "error"
        ? session.errorMessage || "Database error verifying administrator."
        : "Forbidden: active administrator privileges required.";
    return {
      ok: false as const,
      response: NextResponse.json({ error: message }, { status }),
    };
  }
  return {
    ok: true as const,
    session,
  };
}
