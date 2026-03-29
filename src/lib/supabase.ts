import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function maskValue(value: string | undefined, visibleStart = 18, visibleEnd = 6) {
  if (!value) {
    return "[missing]";
  }

  if (value.length <= visibleStart + visibleEnd) {
    return `${value.slice(0, Math.max(4, visibleStart / 2))}***`;
  }

  return `${value.slice(0, visibleStart)}...${value.slice(-visibleEnd)}`;
}

console.log(`[Supabase] URL loaded: ${maskValue(supabaseUrl)}`);

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : null;

