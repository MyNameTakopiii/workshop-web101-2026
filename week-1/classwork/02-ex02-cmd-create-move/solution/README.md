# สร้างและย้ายไฟล์: เฉลย

## macOS / Linux

```sh
mkdir -p project/assets
touch project/index.html
mv project/index.html project/home.html
mv project/home.html project/assets/home.html
```

## Windows PowerShell

```powershell
New-Item -ItemType Directory -Force project/assets
New-Item -ItemType File project/index.html
Rename-Item project/index.html home.html
Move-Item project/home.html project/assets/home.html
```

ตรวจผลด้วย `ls -R project` หรือ `Get-ChildItem project -Recurse`

## ไฟล์เฉลย
