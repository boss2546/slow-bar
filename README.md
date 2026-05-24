# Slow Bar — Landing Page

Landing page หน้าเดียวของร้านกาแฟ "Slow Bar" สร้างด้วย Next.js 14 (App Router) + Tailwind CSS + TypeScript

## ฟีเจอร์

- Hero · About · Menu · Contact
- โทนสีอุ่น (น้ำตาล/ครีม)
- รองรับมือถือ (responsive)
- ฟอนต์ Prompt (ไทย) + Playfair Display (display)
- พร้อม deploy บน Vercel

## รัน local

```bash
npm install
npm run dev
```

เปิด http://localhost:3000

## Deploy บน Vercel

1. Push โค้ดขึ้น GitHub (ทำให้แล้ว)
2. เข้า https://vercel.com/new
3. เลือก repo `slow-bar` แล้วกด **Import**
4. กด **Deploy** (Vercel จะ detect Next.js ให้อัตโนมัติ ไม่ต้องตั้งค่าอะไร)

## โครงสร้าง

```
app/
  layout.tsx       # root layout + fonts + metadata
  page.tsx         # ทุก section ของหน้า landing
  globals.css      # Tailwind + custom utilities
tailwind.config.ts # palette น้ำตาล/ครีม
```
