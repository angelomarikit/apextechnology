// Shared helper so auth forms and dashboards can render gracefully
// (demo-friendly) when Supabase credentials have not been provided yet.
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
