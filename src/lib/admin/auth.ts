import { createClient } from "@/lib/supabase/server";

// proxy.ts gates page navigation under /admin/*, but Server Actions and
// Route Handlers are invoked directly and are NOT covered by that matcher
// (see node_modules/next/dist/docs .../proxy.md — "Always verify
// authentication ... inside each Server Function rather than relying on
// Proxy alone"). Every admin mutation calls this first.
export async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user;
}
