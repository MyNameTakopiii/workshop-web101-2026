# การบ้านสัปดาห์ 3: Nuxt, Nitro API และ SQLite

สร้าง server/api/messages/[id].delete.js เพื่อลบรายการจาก SQLite ตาม ID และใช้ AI ช่วยร่าง Validation ด้วย createError() ตรวจ ID และข้อมูลที่ไม่ถูกต้อง เกณฑ์ผ่าน: ID ที่มีอยู่ลบได้, ID ที่ไม่มีได้ 404, input ผิดได้ 400 และแนบ prompt และผลการทดสอบด้วยตนเอง
