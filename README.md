# لوحة الحاسبات — تعليمات النشر

## قبل الرفع على الاستضافة
هذا الموقع جاهز بالكامل (30 حاسبة + الصفحة الرئيسية + SEO + sitemap + robots.txt + أيقونات).
الشيء الوحيد المطلوب منك هو استبدال النطاق المؤقت بنطاقك الحقيقي:

ابحث عن هذا النص في كل الملفات:
    https://hakimweb2026.github.io/calculator-center

واستبدله بنطاقك الفعلي، مثل:
    https://mycalculators.com

يظهر هذا النص في: `sitemap.xml`, `robots.txt`, وفي وسوم SEO (canonical, og:url, og:image)
داخل `index.html` وكل ملفات `calculators/*.html`.

### أسهل طريقة (سطر أوامر، إن توفر لديك Python أو أي محرر نصوص يدعم البحث الجماعي):
```
grep -rl "REPLACE-WITH-YOUR-DOMAIN.com" . | xargs sed -i 's/REPLACE-WITH-YOUR-DOMAIN\.com/mycalculators.com/g'
```
(غيّر mycalculators.com لنطاقك الحقيقي)

## هيكل الملفات
```
index.html              ← الصفحة الرئيسية
robots.txt               ← توجيهات محركات البحث
sitemap.xml               ← خريطة الموقع لمحركات البحث
site.webmanifest          ← بيانات التطبيق (لإضافته للشاشة الرئيسية على الجوال)
favicon.svg / favicon.ico / apple-touch-icon.png / icon-192.png / icon-512.png
shared/style.css          ← التصميم المشترك
shared/calculators-data.js ← بيانات الحاسبات الثلاثين (تستخدمها الصفحة الرئيسية للبحث)
calculators/*.html         ← 30 صفحة حاسبة مستقلة
```

## رفع الموقع
ارفع كل المجلد كما هو (بنفس البنية) إلى أي استضافة ثابتة (Static Hosting) مثل:
Netlify, Vercel, GitHub Pages, Cloudflare Pages, أو أي استضافة عادية.
لا يحتاج الموقع قاعدة بيانات أو خادم خلفي — كله يعمل داخل المتصفح.

## بعد الرفع
- تأكد من فتح `https://your-domain.com/sitemap.xml` و`https://your-domain.com/robots.txt` للتأكد من عملهما.
- سجّل الموقع في Google Search Console وأضف رابط sitemap.xml هناك لتسريع الفهرسة.
