import db from "../utils/db";

export default defineEventHandler(() => {
  // ส่งข้อมูลจาก SQLite เป็น JSON เพื่อดูได้ที่ /api/messages
  return db
    .prepare("SELECT id, name, content, created_at FROM messages ORDER BY id")
    .all();
});
