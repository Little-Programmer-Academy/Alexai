
const gallery = document.getElementById('templatesGallery');
const codeDisplay = document.getElementById('codeDisplay');

// عناصر المعاينة الحية الجديدة
const livePreviewSection = document.getElementById('livePreviewSection');
const liveFrame = document.getElementById('liveFrame');

let currentTemplateCode = ""; 

// 1. دالة تحديث شاشة المعاينة
function updateLivePreview(code) {
    const doc = liveFrame.contentWindow.document;
    doc.open();
    // القالب هو كود HTML كامل، لذا نرسله كما هو للإطار
    doc.write(code);
    doc.close();
}

// 2. دالة تأثير الكتابة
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

// 3. دالة عرض القوالب من قاعدة البيانات
function renderTemplates() {
    const data = window.templatesData;
    if (!data) return;

    let htmlContent = `<div class="section-grid">`;
    data.forEach(item => {
        htmlContent += `
            <div class="component-card">
                <div class="component-preview" style="background-color: #dbaf1c; color: #1a1a1a; height: 120px; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                    <i class="fas fa-file-code fa-3x"></i>
                    <span style="font-weight:bold; margin-top:10px;">${item.name}</span>
                </div>
                <div class="component-info">
                    <p style="font-size:0.8rem; color:#666; margin-bottom:10px;">${item.description}</p>
                    <button class="lp-btn-primary" style="width: 100%; cursor: pointer;" 
                            onclick="handleTemplateCode(\`${encodeURIComponent(item.html)}\`)">
                        استخدام القالب
                    </button>
                </div>
            </div>`;
    });
    htmlContent += `</div>`;
    gallery.innerHTML = htmlContent;
}

// 4. معالجة اختيار القالب
window.handleTemplateCode = async (encodedHtml) => {
    currentTemplateCode = decodeURIComponent(encodedHtml);
    
    // إظهار شاشة المعاينة وتحديثها
    livePreviewSection.style.display = 'block';
    updateLivePreview(currentTemplateCode);

    // بدء تأثير الكتابة
    await typewriteCode(codeDisplay, currentTemplateCode);
    
    // سحب الصفحة لرؤية الكود والمعاينة
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
};

// --- تفعيل الأزرار الثلاثة ---
document.getElementById('copyCodeBtn').addEventListener('click', () => {
    if(!currentTemplateCode) return;
    navigator.clipboard.writeText(currentTemplateCode);
    alert("✅ تم النسخ!");
});

document.getElementById('previewBtn').addEventListener('click', () => {
    if(!currentTemplateCode) return;
    const win = window.open();
    win.document.write(currentTemplateCode);
    win.document.close();
});

document.getElementById('downloadHtmlBtn').addEventListener('click', () => {
    if(!currentTemplateCode) return;
    const blob = new Blob([currentTemplateCode], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `LP_Template_${Date.now()}.html`;
    a.click();
});

renderTemplates();
