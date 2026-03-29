import { supabase } from "./lib/supabase";

function classifyError(error: { code?: string; message: string; status?: number }) {
  const message = error.message.toLowerCase();

  if (
    error.code === "42P01" ||
    (message.includes("relation") && message.includes("does not exist")) ||
    message.includes("table not found")
  ) {
    return "Table Not Found";
  }

  if (
    error.status === 401 ||
    error.status === 403 ||
    message.includes("auth") ||
    message.includes("jwt") ||
    message.includes("api key") ||
    message.includes("invalid claim")
  ) {
    return "Auth Error";
  }

  return "Connection Error";
}

export async function testSupabase() {
  if (!supabase) {
    console.error(
      "❌ Env Error: Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.",
    );
    return;
  }

  const { count, error } = await supabase
    .from("clubs")
    .select("id", { count: "exact", head: true });

  if (error) {
    console.error(`❌ ${classifyError(error)}: ${error.message}`);
    return;
  }

  console.log(`✅ Connection Successful: Found ${count ?? 0} clubs.`);
}

