import { useSupabase } from "../utils/supabase";

export default defineEventHandler(async () => {
  const { data, error } = await useSupabase()
    .from("messages")
    .select("id,name,content,created_at")
    .order("created_at", { ascending: false });
  if (error)
    throw createError({ statusCode: 500, statusMessage: error.message });
  return data;
});
