# BE SMP System

## เปิดเว็บ
1. แตก zip แล้วอัปโหลดทุกไฟล์และโฟลเดอร์ขึ้น repo (ให้ index.html อยู่ชั้นนอกสุด)
2. Settings > Pages > Deploy from a branch > main / (root) > Save
3. รอสักครู่ เว็บจะอยู่ที่ https://ชื่อผู้ใช้.github.io/ชื่อrepo/

## แก้เนื้อหา (กดรูปดินสอใน GitHub ได้เลย)
- description.th.md / description.en.md : คำอธิบาย ใส่รูป/GIF ด้วย ![คำบรรยาย](images/ชื่อไฟล์.png)
- content.json : ชื่อ แท็ก เวอร์ชันเกม รูปในแกลเลอรี
- ออกเวอร์ชันใหม่: วางไฟล์ใน download/ แล้วเพิ่มรายการไว้บนสุดของ versions
- สองภาษา: ข้อความใน content.json เขียนเป็น {"th": "...", "en": "..."}
