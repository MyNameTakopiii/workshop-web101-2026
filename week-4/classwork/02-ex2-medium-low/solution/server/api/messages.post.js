import { useSupabase } from "../utils/supabase";

export default defineEventHandler(async (event) => {
  // ตรวจข้อมูลจาก request ก่อนส่งต่อไปยังฐานข้อมูล
  const body = await readBody(event);
  const name = body.name?.trim();
  const content = body.content?.trim();
  if (!name || !content)
    throw createError({ statusCode: 400, statusMessage: "กรุณากรอกข้อมูลให้ครบ" });
  const { data, error } = await useSupabase()
    .from("messages")
    .insert({ name, content })
    .select()
    .single();
  if (error)
    throw createError({ statusCode: 500, statusMessage: error.message });
  setResponseStatus(event, 201);
  return data;
});
