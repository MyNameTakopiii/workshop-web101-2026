export default defineEventHandler(() => {
  // ส่ง JSON กลับให้ browser ใช้ตรวจ route แรก
  return { message: "สวัสดีจาก Nuxt" };
});
