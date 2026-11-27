// รับชื่อจากฟอร์มแล้วแสดงคำทักทายบนหน้าเว็บ
const form = document.querySelector("#form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#name");
  document.querySelector("#result").textContent = `สวัสดี ${input.value.trim()}`;
  input.value = "";
});
