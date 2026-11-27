# เดินทางในโฟลเดอร์: เฉลย

สมมติว่าเริ่มจากโฟลเดอร์โปรเจกต์

## macOS / Linux

```sh
pwd
mkdir -p practice/level-one/level-two
cd practice/level-one/level-two
pwd
cd ../..
pwd
ls
```

## Windows PowerShell

```powershell
Get-Location
New-Item -ItemType Directory -Force practice/level-one/level-two
Set-Location practice/level-one/level-two
Get-Location
Set-Location ../..
Get-Location
Get-ChildItem
```

`pwd` และ `Get-Location` แสดงตำแหน่งปัจจุบัน ส่วน `cd` หรือ `Set-Location` ใช้เปลี่ยนตำแหน่ง

## ไฟล์เฉลย
