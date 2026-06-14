
const aiPrompt = document.getElementById('aiPrompt');
const generateBtn = document.getElementById('generateAiBtn');
const codeDisplay = document.getElementById('codeDisplay');
const aiStatus = document.getElementById('aiStatus');
const livePreviewSection = document.getElementById('livePreviewSection');
const liveFrame = document.getElementById('liveFrame');

window.currentGeneratedCode = ""; 

// 1. دالة التحديث للمعاينة الحية
function updateLivePreview(code) {
    const fullHTML = `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
            <style>
                body { margin: 0; padding: 40px 20px; background: #fff; font-family: sans-serif; }
                section { width: 100%; }
            </style>
        </head>
        <body>
            ${code}
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
        </body>
        </html>
    `;
    liveFrame.srcdoc = fullHTML;
}

// 2. دالة تأثير الكتابة مع السكرول التلقائي للوحة الكود
// 2. دالة تأثير الكتابة المحدثة لضمان بقاء اللوحة أمام العين
async function typewriteCode(element, finalCode, speed = 2) {
    element.textContent = ''; 
    let i = 0;
    
    // سحب الشاشة للوحة الكود فور بدء الكتابة
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });

    return new Promise((resolve) => {
        function addChar() {
            if (i < finalCode.length) {
                element.textContent += finalCode[i];
                i++;
                
                // سحب سكرول اللوحة الداخلي (الأسود) لآخر سطر
                element.scrollTop = element.scrollHeight;

                // التعديل السحري: إبقاء اللوحة كاملة في الرؤية إذا كانت الكتابة سريعة والكود طويل
                // هذا السطر يضمن أن المتصفح يتبع منطقة الكتابة ولا يسمح لها بالاختفاء تحت
                if(i % 10 === 0) { // نقوم بالتصحيح كل 10 أحرف لضمان السلاسة وعدم الارتجاج
                    element.scrollIntoView({ behavior: 'auto', block: 'nearest' });
                }
                
                setTimeout(addChar, speed);
            } else { 
                resolve(); 
            }
        }
        addChar();
    });
}


// 3. حدث التوليد الرئيسي
// 3. حدث التوليد (تعديل التوقيت)
generateBtn.addEventListener('click', async () => {
    const promptValue = aiPrompt.value.trim();
    if (!promptValue) return alert("⚠️ اكتب وصفاً");

    aiStatus.innerHTML = "⏳ جاري التفكير والبرمجة...";
    generateBtn.disabled = true;
    
    const generatedHTML = window.aiRules.generateHTML(promptValue);
    window.currentGeneratedCode = generatedHTML; 

    // إخفاء المعاينة القديمة لتركيز الانتباه على الكود
    livePreviewSection.style.display = 'none';

    // سرعة الكتابة
    let typingSpeed = generatedHTML.length > 1500 ? 0 : 2;

    // بدء الكتابة (المتصفح سيقوم الآن بملاحقة الأسطر)
    await typewriteCode(codeDisplay, generatedHTML, typingSpeed);
    
    // بعد الانتهاء، نعرض المعاينة الحية
    livePreviewSection.style.display = 'block';
    updateLivePreview(generatedHTML);

    aiStatus.innerHTML = "✅ اكتملت المهمة!";
    generateBtn.disabled = false;

    // زحلقة نهائية للمعاينة
    setTimeout(() => {
        livePreviewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
});
