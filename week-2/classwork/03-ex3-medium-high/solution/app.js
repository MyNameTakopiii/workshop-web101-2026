// เก็บข้อความไว้ใน Array และวาดการ์ดใหม่ทุกครั้งที่รายการเปลี่ยน
const form = document.querySelector("#form");
const messages = [];
function render() {
  const list = document.querySelector("#messages");
  list.replaceChildren();
  messages.forEach((message) => {
    const card = document.createElement("article");
    const name = document.createElement("strong");
    const content = document.createElement("p");
    name.textContent = message.name;
    content.textContent = message.content;
    card.append(name, content);
    list.append(card);
  });
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  messages.push({
    name: document.querySelector("#name").value.trim(),
    content: document.querySelector("#content").value.trim(),
  });
  render();
  form.reset();
});
