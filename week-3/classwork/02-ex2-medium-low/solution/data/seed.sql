CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO messages (id, name, content, created_at) VALUES
  (1, 'มิน', 'สวัสดี ยินดีต้อนรับสู่สมุดเยี่ยม', '2026-01-10 09:00:00'),
  (2, 'นนท์', 'กำลังเรียนรู้การทำ API ด้วย Nuxt', '2026-01-10 09:15:00'),
  (3, 'ฟ้า', 'ข้อความนี้อ่านมาจาก SQLite', '2026-01-10 09:30:00');
