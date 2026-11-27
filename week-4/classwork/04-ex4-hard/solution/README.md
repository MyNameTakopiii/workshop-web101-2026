# Loading, Error และลบข้อมูล

แสดง pending/error และเชื่อมปุ่มลบกับ DELETE API บน Supabase

## วิธีทำ

1. อ่านโจทย์และสำรวจไฟล์
2. ทำงานในโฟลเดอร์นี้
3. เปิดผลลัพธ์ใน browser หรือรันตามคำสั่งที่ระบุ
4. ตรวจตามเกณฑ์ความสำเร็จและอธิบายวิธีคิด

## เกณฑ์ความสำเร็จ

สถานะผู้ใช้ชัดเจน เพิ่มและลบข้อมูลได้

## ไฟล์เฉลย

- `.env.example`
- `app.vue`
- `nuxt.config.js`
- `package.json`
- `server/api/messages.get.js`
- `server/api/messages.post.js`
- `server/api/messages/[id].delete.js`
- `server/utils/supabase.js`
- `supabase/schema.sql`
