import type { ReactNode } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";

// Admin screens are always auth-gated and always need fresh data (including
// reads via the service-role client, which doesn't touch cookies() and so
// wouldn't otherwise be auto-detected as dynamic) — never prerender these.
export const dynamic = "force-dynamic";

export default function AdminDashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-bgprimary">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto px-8 py-10 md:px-12">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
