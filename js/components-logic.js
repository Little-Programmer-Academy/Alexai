
// 1. تعريف العناصر الأساسية من الصفحة
const accordionMenu = document.getElementById('accordionMenu');
const codeDisplay = document.getElementById('codeDisplay');
const mainCodePanel = document.getElementById('mainCodePanel');
const welcomeMsg = document.getElementById('welcomeMsg');
const selectedItemName = document.getElementById('selectedItemName');
const livePreviewSection = document.getElementById('livePreviewSection');
const liveFrame = document.getElementById('liveFrame');
const sidebarSearch = document.getElementById('sidebarSearch');

let currentCode = ""; // متغير لتخزين الكود المختار حالياً

// 2. دالة بناء هيكل HTML كامل (للمعاينة الخارجية والتحميل)
function buildFullHTML(content) {
    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Little Programmer | Preview</title>
    <!-- ربط المكتبات لضمان ظهور التصميم باحترافية وعدم الالتصاق بالحواف -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
    <style>
        body { font-family: sans-serif; margin: 0; padding: 0; background: #fff; direction: rtl; }
        section { width: 100%; overflow: hidden; }
    </style>
</head>
<body>
    ${content}
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`;
}

// 3. دالة تحديث شاشة المعاينة الحية (داخل الصفحة)
function updateLivePreview(code) {
    const doc = liveFrame.contentWindow.document;
    doc.open();
    doc.write(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
            <style>
                body { margin: 0; padding: 20px; background: #fff; overflow-y: auto; height: auto; }
                body::-webkit-scrollbar { width: 8px; }
                body::-webkit-scrollbar-thumb { background: #ad171a; border-radius: 10px; }
            </style>
        </head>
        <body>${code}</body>
        </html>
    `);
    doc.close();
}

// 4. دالة تأثير الكتابة
async function typewriteCode(element, finalCode, speed = 2) {
    element.textContent = ''; 
    let i = 0;
    return new Promise((resolve) => {
        function addChar() {
            if (i < finalCode.length) {
                element.textContent += finalCode[i];
                i++;
                setTimeout(addChar, speed);
            } else { resolve(); }
        }
        addChar();
    });
}

// 5. دالة توليد القائمة الجانبية (Sidebar) من البيانات
function renderSidebar() {
    const data = window.sectionsData;
    let menuHtml = "";
    for (let category in data) {
        menuHtml += `
            <div class="accordion-item">
                <button class="accordion-btn" onclick="toggleAccordion(this)">
                    ${category.toUpperCase()}
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="accordion-content">
                    ${data[category].map(item => `
                        <button onclick="handleItemSelection('${item.name}', \`${encodeURIComponent(item.html)}\`)">
                            <i class="fas fa-angle-left"></i> ${item.name}
                        </button>
                    `).join('')}
                </div>
            </div>`;
    }
    accordionMenu.innerHTML = menuHtml;
}

// 6. التحكم في فتح وإغلاق القوائم (Accordion)
window.toggleAccordion = (btn) => {
    const item = btn.parentElement;
    document.querySelectorAll('.accordion-item').forEach(el => {
        if(el !== item) el.classList.remove('active');
    });
    item.classList.toggle('active');
};

// 7. معالجة اختيار سيكشن من القائمة
window.handleItemSelection = async (name, encodedHtml) => {
    currentCode = decodeURIComponent(encodedHtml);
    
    welcomeMsg.style.display = 'none';
    mainCodePanel.style.display = 'block';
    livePreviewSection.style.display = 'block';
    
    selectedItemName.innerHTML = `<i class="fas fa-code"></i> ${name}`;

    updateLivePreview(currentCode);
    await typewriteCode(codeDisplay, currentCode);

    // سحب السكرول بار لمنطقة المعاينة
    const contentArea = document.querySelector('.content-area');
    contentArea.scrollTo({ top: contentArea.scrollHeight, behavior: 'smooth' });
};

// 8. ميزة البحث في القائمة الجانبية
sidebarSearch.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const items = document.querySelectorAll('.accordion-content button');
    const sections = document.querySelectorAll('.accordion-item');

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? 'block' : 'none';
    });

    sections.forEach(section => {
        const hasVisible = section.querySelectorAll('.accordion-content button[style="display: block;"]').length > 0;
        section.style.display = (hasVisible || term === "") ? 'block' : 'none';
        if(term !== "" && hasVisible) section.classList.add('active');
    });
});

// 9. تفعيل أزرار التحكم (نسخ، معاينة، تحميل)
document.getElementById('copyCodeBtn').addEventListener('click', () => {
    if(!currentCode) return;
    navigator.clipboard.writeText(currentCode).then(() => alert("✅ تم النسخ!"));
});

document.getElementById('previewBtn').addEventListener('click', () => {
    if(!currentCode) return;
    const fullDoc = buildFullHTML(currentCode);
    const win = window.open();
    win.document.write(fullDoc);
    win.document.close();
});

document.getElementById('downloadHtmlBtn').addEventListener('click', () => {
    if(!currentCode) return;
    const fullDoc = buildFullHTML(currentCode);
    const blob = new Blob([fullDoc], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `LittleProgrammer_Section_${Date.now()}.html`;
    a.click();
});

// تشغيل النظام
renderSidebar();
