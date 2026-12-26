"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import { createClient } from "@/lib/supabase/client";
import {
  Building2,
  Images,
  FileText,
  ExternalLink,
  LogOut,
} from "lucide-react";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const links = [
    { name: "Projects", href: "/admin/projects", icon: Building2 },
    { name: "Studio Images", href: "/admin/studio", icon: Images },
    { name: "Career Applications", href: "/admin/career-applications", icon: FileText },
  ];

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  return (
    <aside className="w-full md:w-64 bg-charcoal text-canvas p-6 flex flex-col justify-between min-h-screen border-r border-border-hairline/20">
      <div className="space-y-8">
        {/* Studio Admin Header */}
        <div className="space-y-3">
          <Link href="/" className="inline-block" aria-label="Return to website">
            <ArqnthLogo className="h-24 w-auto" invert={true} />
          </Link>
          <h2 className="font-headline text-xl text-canvas">Atelier Console</h2>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5 font-label-caps text-label-caps uppercase tracking-wider">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 transition-colors ${active
                    ? "bg-canvas text-charcoal font-medium"
                    : "text-canvas/70 hover:text-canvas hover:bg-canvas/10"
                  }`}
              >
                <Icon size={15} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Controls */}
      <div className="pt-8 border-t border-border-hairline/20 space-y-3 font-label-caps text-label-caps uppercase tracking-wider">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 text-canvas/60 hover:text-canvas transition-colors text-xs"
        >
          <ExternalLink size={14} />
          <span>View Public Site</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex items-center gap-2 text-canvas/40 hover:text-error transition-colors text-xs cursor-pointer disabled:opacity-50"
        >
          <LogOut size={14} />
          <span>{signingOut ? "Signing Out..." : "Exit / Sign Out"}</span>
        </button>
      </div>
    </aside>
  );
}
