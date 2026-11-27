# ส่งข้อความและแก้บั๊ก

แก้ starter 3 จุด: URL ผิด, ลืม method POST, ไม่ refresh หลังส่งสำเร็จ

## วิธีทำ

1. อ่านโจทย์และสำรวจไฟล์
2. ทำงานในโฟลเดอร์นี้
3. เปิดผลลัพธ์ใน browser หรือรันตามคำสั่งที่ระบุ
4. ตรวจตามเกณฑ์ความสำเร็จและอธิบายวิธีคิด

## เกณฑ์ความสำเร็จ

ส่งได้ API ได้ข้อมูล และรายการใหม่ปรากฏโดยไม่ reload หน้า

## ไฟล์เฉลย

- `.env.example`
- `app.vue`
- `nuxt.config.js`
- `package.json`
- `server/api/messages.get.js`
- `server/api/messages.post.js`
- `server/utils/supabase.js`
- `supabase/schema.sql`
