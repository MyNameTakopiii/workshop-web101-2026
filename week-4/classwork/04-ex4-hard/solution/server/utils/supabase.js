import { createClient } from "@supabase/supabase-js";

// ใช้ service role key เฉพาะใน server เพื่อไม่เปิดเผยสิทธิ์เขียนฐานข้อมูล
export function useSupabase() {
  const config = useRuntimeConfig();
  return createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
}
