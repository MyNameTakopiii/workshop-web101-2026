# สัปดาห์ 4: Supabase และ Deploy

Cloud database, Full-Stack, Debugging และ Deploy

## เครื่องมือและเอกสาร

- [Git](https://git-scm.com/downloads) และ [GitHub Desktop](https://desktop.github.com/download/)
- [เริ่มใช้ GitHub](https://docs.github.com/en/get-started/using-github/hello-world)
- [Supabase Dashboard](https://supabase.com/dashboard) และ [คู่มือ Supabase สำหรับ Nuxt](https://supabase.com/docs/guides/getting-started/quickstarts/nuxtjs)
- [Deploy Nuxt บน Vercel](https://vercel.com/docs/frameworks/full-stack/nuxt) หรือ [Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nuxt/)
- [Cloudflare Tunnel](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) หรือ [ngrok](https://ngrok.com/download) สำหรับแชร์เว็บ local ชั่วคราว

## ส่งโปรเจกต์ขึ้น GitHub

จาก Terminal ที่เปิดอยู่ในโฟลเดอร์โปรเจกต์:

```sh
git init
git add .
git commit -m "สร้างเว็บสมุดเยี่ยม"
git branch -M main
git remote add origin https://github.com/ชื่อบัญชี/ชื่อ-repository.git
git push -u origin main
```

ก่อน `git add .` ให้ตรวจ `.gitignore` ว่ามี `.env` เพื่อไม่ส่ง secret ขึ้น GitHub จากนั้นเปิด repository ใน GitHub เพื่อเชื่อมกับ Vercel หรือ Netlify และกำหนดค่าฐานข้อมูลใน Environment Variables ของบริการ Deploy ด้วย

## เอกสาร

- [สไลด์](slides.html)
- [แบบทดสอบก่อนเรียน](pretest.html)
- [แบบทดสอบหลังเรียน](posttest.html)
- [การบ้าน](homework/README.md)

## แบบฝึกหัด

- **เชื่อม Supabase และตั้งค่า .env** — [โจทย์](classwork/01-ex1-easy/starter/README.md) · [แนวเฉลย](classwork/01-ex1-easy/solution/README.md)
- **ย้าย API และโหลดด้วย useFetch** — [โจทย์](classwork/02-ex2-medium-low/starter/README.md) · [แนวเฉลย](classwork/02-ex2-medium-low/solution/README.md)
- **ส่งข้อความและแก้บั๊ก** — [โจทย์](classwork/03-ex3-medium-high/starter/README.md) · [แนวเฉลย](classwork/03-ex3-medium-high/solution/README.md)
- **Loading, Error และลบข้อมูล** — [โจทย์](classwork/04-ex4-hard/starter/README.md) · [แนวเฉลย](classwork/04-ex4-hard/solution/README.md)
