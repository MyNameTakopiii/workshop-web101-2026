// ตรวจข้อมูลก่อนเพิ่ม และผูกปุ่มลบกับรายการแต่ละใบ
const form = document.querySelector("#form");
const messages = [];
function render() {
  const list = document.querySelector("#messages");
  list.replaceChildren();
  messages.forEach((message, index) => {
    const card = document.createElement("article");
    const text = document.createElement("p");
    const remove = document.createElement("button");
    text.textContent = `${message.name}: ${message.content}`;
    remove.type = "button";
    remove.textContent = "ลบ";
    remove.addEventListener("click", () => {
      messages.splice(index, 1);
      render();
    });
    card.append(text, remove);
    list.append(card);
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const content = document.querySelector("#content").value.trim();
  if (!name || !content) {
    document.querySelector("#error").textContent = "กรุณากรอกชื่อและข้อความ";
    return;
  }
  document.querySelector("#error").textContent = "";
  messages.push({ name, content });
  render();
  form.reset();
});
