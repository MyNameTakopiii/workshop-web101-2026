# เปิด local server: เฉลย

ในโฟลเดอร์ที่มี `index.html`:

```sh
# macOS / Linux (มี Python 3)
python3 -m http.server 8000
```

```powershell
# Windows (มี Python)
py -m http.server 8000
```

เปิด `http://localhost:8000`. เปลี่ยนเลขท้ายคำสั่งเป็น `8080` เพื่อใช้ port อื่น. `file://` เปิดไฟล์โดยตรง ส่วน `http://localhost` ส่ง request ผ่าน web server

## ไฟล์เฉลย
