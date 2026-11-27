import Database from "better-sqlite3";
import { mkdirSync, readFileSync } from "node:fs";

// เก็บฐานข้อมูลใน data และใส่ข้อมูลตัวอย่างซ้ำได้โดยไม่สร้างรายการซ้ำ
mkdirSync("data", { recursive: true });
const db = new Database("data/guestbook.sqlite");
const seed = readFileSync("data/seed.sql", "utf8");
db.exec(seed);

export default db;
