"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/admin/home", label: "Home" },
  { href: "/admin/about", label: "About" },
  { href: "/admin/services-creative", label: "Creative Services" },
  { href: "/admin/services-growth-tech", label: "Growth & Tech Services" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/contact", label: "Contact" },
  { href: "/admin/global", label: "Global" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-bordercustom bg-bgsecondary">
      <div className="px-6 py-6">
        <span className="font-heading text-lg font-bold text-textprimary">Glowrithm Media Admin</span>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-redprimary/10 text-redprimary"
                  : "text-textsecondary hover:bg-bgcard hover:text-textprimary"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-bordercustom p-3">
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-textsecondary transition-colors hover:bg-bgcard hover:text-textprimary"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
