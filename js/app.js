function buildFullHTML(content) {
    return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Little Programmer | Preview</title>
    <!-- الروابط الأساسية لضمان ظهور التصميم باحترافية -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
    <style>
        body { font-family: sans-serif; margin: 0; padding: 0; background: #fff; }
        /* نضمن أن المحتوى لا يلتصق بالحواف إذا لم يستخدم الطالب حاوية */
        section { width: 100%; overflow: hidden; }
    </style>
</head>
<body>
    ${content}
    <!-- ملف الجافا سكريبت الخاص ببوتستراب -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`;
}

// زر النسخ
document.getElementById('copyCodeBtn').addEventListener('click', () => {
    const code = window.currentGeneratedCode; // القراءة من الذاكرة
    if(!code) return alert("⚠️ ولّد كوداً أولاً");
    navigator.clipboard.writeText(code).then(() => alert("✅ تم نسخ الكود!"));
});

// زر المعاينة
document.getElementById('previewBtn').addEventListener('click', () => {
    const code = window.currentGeneratedCode; // القراءة من الذاكرة
    if(!code) return alert("⚠️ ولّد كوداً أولاً");
    
    const fullDoc = buildFullHTML(code);
    const win = window.open();
    win.document.write(fullDoc);
    win.document.close();
});

// زر التحميل
document.getElementById('downloadHtmlBtn').addEventListener('click', () => {
    const code = window.currentGeneratedCode; // القراءة من الذاكرة
    if(!code) return alert("⚠️ ولّد كوداً أولاً");

    const fullDoc = buildFullHTML(code);
    const blob = new Blob([fullDoc], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `LP_Project_${Date.now()}.html`;
    a.click();
});