# GET รายการข้อความ

สร้าง API GET ที่อ่านรายการข้อความตัวอย่างจาก SQLite และแสดงผลเป็น JSON

## วิธีทำ

1. อ่านโจทย์และสำรวจไฟล์
2. ทำงานในโฟลเดอร์นี้
3. เปิดผลลัพธ์ใน browser หรือรันตามคำสั่งที่ระบุ
4. ตรวจตามเกณฑ์ความสำเร็จและอธิบายวิธีคิด

## เกณฑ์ความสำเร็จ

GET /api/messages คืน Array JSON

## ไฟล์เฉลย

- `app.vue`
- `data/seed.sql`
- `package.json`
- `server/api/messages.get.js`
- `server/utils/db.js`

## เปิด API ที่อ่านข้อมูลจาก SQLite

เปิด Terminal ในโฟลเดอร์ `solution/` แล้วรัน:

```sh
npm install
npm run dev
```

เปิด `http://localhost:3000/api/messages` เพื่อดู JSON จากฐานข้อมูล `data/guestbook.sqlite`. เมื่อเริ่มเซิร์ฟเวอร์ครั้งแรก โค้ดจะสร้างตารางและนำข้อมูลตัวอย่างจาก `data/seed.sql` เข้า SQLite. คำสั่ง `INSERT OR IGNORE` ทำให้การเริ่มเซิร์ฟเวอร์ซ้ำไม่เพิ่มข้อมูลตัวอย่างซ้ำ
