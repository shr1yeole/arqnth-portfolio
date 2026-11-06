"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import { 
  LayoutDashboard, 
  Building2, 
  Newspaper, 
  BookOpen, 
  Briefcase, 
  Inbox, 
  ExternalLink,
  LogOut 
} from "lucide-react";

export default function AdminNav() {
  const pathname = usePathname();

  const links = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: Building2 },
    { name: "News & Monographs", href: "/admin/news", icon: Newspaper },
    { name: "Studio & Team", href: "/admin/studio", icon: BookOpen },
    { name: "Careers", href: "/admin/careers", icon: Briefcase },
    { name: "Enquiries", href: "/admin/enquiries", icon: Inbox },
  ];

  return (
    <aside className="w-full md:w-64 bg-charcoal text-canvas p-6 flex flex-col justify-between min-h-screen border-r border-border-hairline/20">
      <div className="space-y-8">
        {/* Studio Admin Header */}
        <div className="space-y-3">
          <Link href="/" className="inline-block" aria-label="Return to website">
            <ArqnthLogo className="h-14 w-auto" invert={true} />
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
                className={`flex items-center gap-3 px-3.5 py-2.5 transition-colors ${
                  active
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
        <Link
          href="/admin/login"
          className="flex items-center gap-2 text-canvas/40 hover:text-error transition-colors text-xs"
        >
          <LogOut size={14} />
          <span>Exit / Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}

