import "server-only";
import { createClient } from "@supabase/supabase-js";

// Nur serverseitig verwenden (Server Actions / Route Handlers)!
// Der service_role Key umgeht Row Level Security vollständig und darf
// niemals an den Browser gelangen.
export function createServiceRoleClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY müssen in .env.local gesetzt sein."
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
