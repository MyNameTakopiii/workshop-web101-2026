import Database from "better-sqlite3";

// เก็บไฟล์ฐานข้อมูลไว้ใน data เพื่อให้ข้อมูลอยู่หลังปิด server
import { mkdirSync } from "node:fs";
mkdirSync("data", { recursive: true });
const db = new Database("data/guestbook.sqlite");
db.exec(`CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
export default db;
