"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const errParam = params.get("error");
    if (errParam === "unauthorized") {
      setErrorMsg("Access denied: your account does not have active administrator privileges.");
    } else if (errParam) {
      setErrorMsg(errParam);
    }

    const checkSession = async () => {
      try {
        const res = await fetch("/api/admin/session", { credentials: "same-origin" });
        if (res.ok) {
          router.replace("/admin/projects");
        }
      } catch {
        // Leave login form ready if session check fails
      }
    };

    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user || !data.session) {
        setErrorMsg(error?.message || "Invalid email or password.");
        return;
      }

      // Ensure SSR cookies are synchronized before server-side admin verification
      await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });

      // Verify active administrator record server-side via SSR cookies (never swallows DB errors)
      const verifyRes = await fetch("/api/admin/session", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });
      const verifyData = await verifyRes.json().catch(() => null);

      if (!verifyRes.ok || !verifyData?.authorized) {
        if (verifyRes.status === 403) {
          await supabase.auth.signOut();
        }
        setErrorMsg(
          verifyData?.error || "Access denied: this account is not an active administrator."
        );
        return;
      }

      router.push("/admin/projects");
      router.refresh();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Authentication failed. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-neutral-900 flex flex-col justify-between p-6 md:p-12">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Return to Studio Website</span>
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto bg-white p-8 sm:p-12 border border-neutral-200 space-y-8">
        <div>
          <div className="mb-6">
            <ArqnthLogo className="h-28 w-auto" invert={false} />
          </div>
          <h1 className="font-headline text-3xl text-black">Atelier Admin Access</h1>
          <p className="font-body text-xs text-neutral-600 font-light mt-2 leading-relaxed">
            Authorized studio partners &amp; curators only. All access transactions are logged to the monograph register.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-label-caps">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="admin-email"
              className="font-label-caps text-label-caps uppercase tracking-widest text-neutral-600 block text-[0.625rem]"
            >
              Principal Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="curator@arqnth.com"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black focus:bg-white text-black font-body text-sm placeholder:text-neutral-400 outline-none rounded-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="admin-password"
              className="font-label-caps text-label-caps uppercase tracking-widest text-neutral-600 block text-[0.625rem]"
            >
              Secret Authentication Key
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black focus:bg-white text-black font-body text-sm placeholder:text-neutral-400 outline-none rounded-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-black text-white hover:bg-neutral-800 transition-colors font-label-caps text-label-caps uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span>{loading ? "Verifying..." : "Authenticate"}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="pt-4 border-t border-neutral-200 text-center">
          <span className="font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest text-[0.625rem]">
            Protected by Supabase Auth &amp; Row Level Security
          </span>
        </div>
      </div>

      <div className="text-center font-label-caps text-label-caps text-neutral-400 uppercase tracking-[0.15em] text-[0.625rem]">
        © 2025. All Architectural Rights Reserved.
      </div>
    </main>
  );
}
