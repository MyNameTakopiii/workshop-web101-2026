import { createClient } from "@supabase/supabase-js";

// สร้าง client ฝั่ง server เพื่อไม่ส่ง service role key ไปยัง browser
export function useSupabase() {
  const config = useRuntimeConfig();
  return createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
}
