import db from "../utils/db";

export default defineEventHandler(async (event) => {
  // ตรวจข้อมูลก่อนเขียนลงฐานข้อมูล
  const body = await readBody(event);
  const name = body.name?.trim();
  const content = body.content?.trim();
  if (!name || !content) {
    throw createError({
      statusCode: 400,
      statusMessage: "กรุณากรอกชื่อและข้อความ",
    });
  }
  const result = db
    .prepare("INSERT INTO messages (name, content) VALUES (?, ?)")
    .run(name, content);
  setResponseStatus(event, 201);
  return db
    .prepare("SELECT id, name, content, created_at FROM messages WHERE id = ?")
    .get(result.lastInsertRowid);
});
