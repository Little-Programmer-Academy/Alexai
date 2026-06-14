

// قاعدة بيانات القوالب الكاملة - متاحة محلياً
window.templatesData = [
    {
        name: "صفحة هبوط الأكاديمية",
        description: "قالب كامل يحتوي على نافبار، هيرو سيكشن، وقسم تواصل.",
        html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>قالب المبرمج الصغير</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        body { font-family: sans-serif; margin: 0; padding: 0; }
        header { background: #ad171a; color: white; padding: 20px; text-align: center; }
        .hero { background: #f4f4f4; padding: 100px 20px; text-align: center; }
        .hero h1 { color: #ad171a; font-size: 3rem; }
        .cta-btn { background: #dbaf1c; color: black; padding: 15px 30px; border: none; border-radius: 5px; font-weight: bold; cursor: pointer; }
        footer { background: #1a1a1a; color: white; padding: 20px; text-align: center; position: fixed; bottom: 0; width: 100%; }
    </style>
</head>
<body>
    <header>
        <h1>أكاديمية المبرمج الصغير</h1>
    </header>
    <section class="hero">
        <h1>ابدأ رحلتك في عالم البرمجة</h1>
        <p>نحن نصنع المبدعين من سن 8 سنوات</p>
        <button class="cta-btn">سجل الآن مجاناً</button>
    </section>
    <footer>
        <p>جميع الحقوق محفوظة &copy; 2024</p>
    </footer>
</body>
</html>`
    }
];
