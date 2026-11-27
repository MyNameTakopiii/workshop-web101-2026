# Full-Stack Web Development ด้วย Nuxt.js และ AI-Assisted Coding

คอร์ส 24 ชั่วโมงสำหรับผู้เริ่มต้น เรียนต่อเนื่องผ่านโปรเจกต์ Mini Guestbook

## เริ่มต้น

เปิด `index.html` เพื่อดูภาพรวมหลักสูตร จากนั้นเลือกสัปดาห์เพื่อเข้าสู่เอกสารและแบบฝึกหัด

| สัปดาห์ | หัวข้อ                                   | เอกสาร                         |
| ----- | -------------------------------------- | ------------------------------ |
| 1     | OS, Terminal, Network, HTML และ CSS    | [เปิดสัปดาห์ 1](week-1/README.md) |
| 2     | JavaScript, DOM และ AI-Assisted Coding | [เปิดสัปดาห์ 2](week-2/README.md) |
| 3     | Nuxt, Nitro Server API และ SQLite      | [เปิดสัปดาห์ 3](week-3/README.md) |
| 4     | Supabase, Debugging และ Deploy         | [เปิดสัปดาห์ 4](week-4/README.md) |

## โครงสร้างแต่ละสัปดาห์

- `slides.html` — สไลด์นำเสนอ ใช้ลูกศรซ้าย/ขวาเปลี่ยนหน้า กด `F` เพื่อเต็มจอ
- `pretest.html` — แบบทดสอบก่อนเรียน
- `posttest.html` — แบบทดสอบหลังเรียนพร้อมคำอธิบายเฉลย
- `classwork/` — แบบฝึกหัดเรียงตามลำดับ พร้อม `starter/` และ `solution/`
- `homework/README.md` — โจทย์การบ้านและเกณฑ์ความสำเร็จ

เปิดไฟล์ HTML ในเบราว์เซอร์โดยเชื่อมต่ออินเทอร์เน็ต เพื่อโหลด Tailwind CSS และฟอนต์ Prompt

## เครื่องมือที่ใช้และลิงก์ติดตั้ง

| เครื่องมือ            | ใช้ทำอะไร                        | ติดตั้งหรือเริ่มต้น                                                                                                                                                                                                |
| ------------------ | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual Studio Code | แก้ไขไฟล์และเปิด Terminal          | [ดาวน์โหลด VS Code](https://code.visualstudio.com/download)                                                                                                                                                  |
| Node.js และ npm    | รัน Nuxt และติดตั้งแพ็กเกจ           | [ดาวน์โหลด Node.js รุ่น LTS](https://nodejs.org/en/download/) · [วิธีติดตั้ง Node.js และ npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/)                                                   |
| Git                | บันทึกประวัติการเปลี่ยนแปลงในเครื่อง    | [ติดตั้ง Git ตามระบบปฏิบัติการ](https://git-scm.com/downloads)                                                                                                                                                    |
| GitHub             | สร้าง repository ออนไลน์และแชร์โค้ด | [สมัคร GitHub](https://github.com/signup) · [คู่มือเริ่มต้น](https://docs.github.com/en/get-started/using-github/hello-world)                                                                                      |
| GitHub Desktop     | ใช้ Git ผ่านหน้าต่างโปรแกรม         | [ดาวน์โหลด GitHub Desktop](https://desktop.github.com/download/)                                                                                                                                             |
| Nuxt 3             | สร้างเว็บและ Server API           | [คู่มือติดตั้ง Nuxt 3](https://nuxt.com/docs/3.x/getting-started/installation)                                                                                                                                    |
| SQLite             | ฐานข้อมูลไฟล์สำหรับสัปดาห์ 3          | [ดาวน์โหลด SQLite CLI](https://www.sqlite.org/download.html) · [better-sqlite3 สำหรับ Node.js](https://www.npmjs.com/package/better-sqlite3)                                                                  |
| Supabase           | ฐานข้อมูล PostgreSQL บนคลาวด์      | [สร้างโปรเจกต์](https://supabase.com/dashboard) · [คู่มือ Nuxt](https://supabase.com/docs/guides/getting-started/quickstarts/nuxtjs)                                                                             |
| Tailwind CSS       | CSS utility ที่ใช้ในสไลด์           | [Play CDN](https://tailwindcss.com/docs/installation/play-cdn)                                                                                                                                              |
| Prompt             | ฟอนต์ภาษาไทยที่ใช้ในสไลด์            | [Google Fonts: Prompt](https://fonts.google.com/specimen/Prompt)                                                                                                                                            |
| Antigravity        | AI coding assistant             | [ดาวน์โหลด Antigravity](https://antigravity.google/download)                                                                                                                                                 |
| Codex              | AI coding assistant             | [เริ่มต้นใช้ Codex](https://openai.com/codex/)                                                                                                                                                                  |
| Cloudflare Tunnel  | เปิดเว็บในเครื่องให้ผู้สอนเข้าดูชั่วคราว   | [ติดตั้ง cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/) · [Quick Tunnel](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) |
| ngrok              | สร้าง public URL สำหรับเว็บในเครื่อง | [ดาวน์โหลด ngrok](https://ngrok.com/download)                                                                                                                                                                |
| Vercel             | Deploy Nuxt                     | [คู่มือ Nuxt บน Vercel](https://vercel.com/docs/frameworks/full-stack/nuxt)                                                                                                                                    |
| Netlify            | Deploy Nuxt                     | [คู่มือ Nuxt บน Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nuxt/)                                                                                                               |

### ติดตั้ง Git และเตรียม GitHub

1. ติดตั้ง Git จากลิงก์ด้านบน หรือใช้ GitHub Desktop ซึ่งติดตั้ง Git ให้ด้วยบน Windows และ macOS
2. เปิด Terminal แล้วตรวจว่าติดตั้งสำเร็จด้วย `git --version`
3. สมัครบัญชี GitHub แล้วสร้าง repository เปล่า หรือเปิด GitHub Desktop แล้วเลือก **Create a New Repository**
4. ตั้งชื่อผู้เขียน commit หนึ่งครั้งใน Terminal:

```sh
git config --global user.name "ชื่อของคุณ"
git config --global user.email "อีเมลที่ใช้กับ GitHub"
```

ดูขั้นตอน commit และ push โปรเจกต์ใน [คู่มือสัปดาห์ 4](week-4/README.md#ส่งโปรเจกต์ขึ้น-github)
