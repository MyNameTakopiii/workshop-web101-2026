# สัปดาห์ 3: Nuxt, Nitro API และ SQLite

Reactivity, REST API และฐานข้อมูล SQLite

## ติดตั้งและเริ่ม Nuxt

เครื่องมือที่ใช้ในสัปดาห์นี้:

- [Visual Studio Code](https://code.visualstudio.com/download) สำหรับแก้ไขโค้ด
- [Node.js รุ่น LTS](https://nodejs.org/en/download/) ซึ่งมาพร้อม [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/)
- [Nuxt 3 installation guide](https://nuxt.com/docs/3.x/getting-started/installation) และ [Nuxt 3 documentation](https://nuxt.com/docs/3.x)
- [SQLite CLI](https://www.sqlite.org/download.html) สำหรับเปิด/ตรวจไฟล์ฐานข้อมูล (ไม่บังคับ)
- [better-sqlite3](https://www.npmjs.com/package/better-sqlite3) สำหรับให้ API อ่านและเขียน SQLite
- [Git](https://git-scm.com/downloads) และ [GitHub](https://github.com/signup) สำหรับจัดการและแชร์โค้ด (เตรียมไว้ใช้สัปดาห์ 4)

ติดตั้ง Node.js รุ่น LTS จากลิงก์ด้านบน แล้วสร้างโปรเจกต์ Nuxt 3:

```sh
npm create nuxt@latest guestbook -- -t v3
cd guestbook
npm run dev -- -o
```

แบบฝึกหัด SQLite ใช้แพ็กเกจ Node.js `better-sqlite3` ไม่ต้องติดตั้ง SQLite CLI เพื่อให้ API อ่านฐานข้อมูล แต่สามารถติดตั้ง [SQLite command-line tools](https://www.sqlite.org/download.html) เพิ่มเพื่อเปิดไฟล์และตรวจ SQL ได้

ใน [เฉลยข้อ 2](classwork/02-ex2-medium-low/solution/README.md) มี `data/seed.sql` พร้อมข้อมูลตัวอย่าง เปิดเว็บแล้วดูข้อมูลผ่าน `http://localhost:3000/api/messages` หลังติดตั้ง dependency และรัน Nuxt

## เอกสาร

- [สไลด์](slides.html)
- [แบบทดสอบก่อนเรียน](pretest.html)
- [แบบทดสอบหลังเรียน](posttest.html)
- [การบ้าน](homework/README.md)

## แบบฝึกหัด

- **สร้าง API แรก** — [โจทย์](classwork/01-ex1-easy/starter/README.md) · [แนวเฉลย](classwork/01-ex1-easy/solution/README.md)
- **GET รายการข้อความ** — [โจทย์](classwork/02-ex2-medium-low/starter/README.md) · [แนวเฉลย](classwork/02-ex2-medium-low/solution/README.md)
- **POST รับข้อความ** — [โจทย์](classwork/03-ex3-medium-high/starter/README.md) · [แนวเฉลย](classwork/03-ex3-medium-high/solution/README.md)
- **เชื่อม SQLite** — [โจทย์](classwork/04-ex4-hard/starter/README.md) · [แนวเฉลย](classwork/04-ex4-hard/solution/README.md)
