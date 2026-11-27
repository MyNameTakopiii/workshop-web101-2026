// คลิกปุ่มเพื่อเปลี่ยนข้อความและสลับคลาสธีม
document.querySelector("#change").addEventListener("click", () => {
  const title = document.querySelector("#greeting");
  title.textContent = title.textContent === "สวัสดี" ? "ยินดีต้อนรับ" : "สวัสดี";
  document.body.classList.toggle("night");
});
