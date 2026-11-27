import db from "../utils/db";

export default defineEventHandler(() => {
  // เรียงข้อความใหม่ไว้ก่อน
  return db
    .prepare(
      "SELECT id, name, content, created_at FROM messages ORDER BY id DESC",
    )
    .all();
});
