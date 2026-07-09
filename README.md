# مُنجز — صفحة الهبوط (Next.js)

منصة مُنجز: خدمات منزلية + رقمية، مع هيرو تفاعلي (Scroll Expand) ومحتوى الصفحة الكامل.

## التشغيل محلياً

```bash
npm install
npm run dev
```

افتح: http://localhost:3000

## النشر على Render

1. اربط هذا الريبو في [Render](https://dashboard.render.com)
2. New → Web Service → اختر الريبو
3. الإعدادات:
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Node Version:** 20
4. أو استخدم الملف `render.yaml` (Blueprint)

## التقنيات

- Next.js 16 + TypeScript + Tailwind CSS 4
- shadcn/ui + framer-motion
- هوية محرم رضوان (#DC143C)

© 2026 محرم رضوان للبرمجيات ونظم المعلومات
