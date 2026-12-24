import { createBrowserClient } from "@supabase/ssr";

/**
 * Creates a Supabase client for browser-side (Client Component) operations.
 * Uses Next.js public environment variables (`NEXT_PUBLIC_SUPABASE_URL` and
 * `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
 */
export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SUPABASE_URL. Please configure it in .env.local."
    );
  }

  if (!supabasePublishableKey) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Please configure it in .env.local."
    );
  }

  return createBrowserClient(supabaseUrl, supabasePublishableKey);
}
