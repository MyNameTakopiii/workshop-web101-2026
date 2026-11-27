import { useSupabase } from "../../utils/supabase";
export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));
  if (!Number.isInteger(id) || id < 1)
    throw createError({ statusCode: 400, statusMessage: "รหัสข้อความไม่ถูกต้อง" });
  const { data, error } = await useSupabase()
    .from("messages")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error)
    throw createError({ statusCode: 500, statusMessage: error.message });
  if (!data)
    throw createError({ statusCode: 404, statusMessage: "ไม่พบข้อความ" });
  return { deleted: true, id };
});
