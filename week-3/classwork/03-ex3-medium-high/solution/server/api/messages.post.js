export default defineEventHandler(async (event) => {
  // อ่าน body แล้วตรวจค่าก่อนตอบกลับ
  const body = await readBody(event);
  const name = body.name?.trim();
  const content = body.content?.trim();

  if (!name || !content) {
    throw createError({
      statusCode: 400,
      statusMessage: "กรุณากรอกชื่อและข้อความ",
    });
  }

  setResponseStatus(event, 201);
  return { id: Date.now(), name, content };
});
