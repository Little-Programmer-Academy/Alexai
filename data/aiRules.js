
window.aiRules = {
    _cache: new Map(),

    // 1. ترتيب الظهور المنطقي للسيكشنات (لضمان ألا يظهر الفوتر فوق الهيرو مثلاً)
    preferredOrder: [
        'navbars', 'heroes', 'about', 'services', 'stats', 'pricing', 
        'team', 'portfolio', 'gallery', 'faq', 'blog', 'partners', 'cta', 'contact', 'footers'
    ],

    generateHTML: function(prompt) {
        const p = prompt.toLowerCase().trim();
        if (this._cache.has(p)) return this._cache.get(p);

        const analysis = this._advancedTextAnalysis(p);
        
        // 2. اكتشاف الطلبات المتعددة (Multi-Intent Detection)
        const requestedCategories = this._detectAllIntents(p);
        
        let mergedHTML = "";
        let selectedSections = [];

        // 3. جلب أفضل سيكشن لكل تصنيف مطلوب
        requestedCategories.forEach(cat => {
            const bestInCat = this._findBestInSection(cat, p, analysis);
            if (bestInCat) {
                selectedSections.push({ category: cat, html: bestInCat.html });
            }
        });

        // 4. ترتيب السيكشنات المكتشفة ترتيباً منطقياً
        selectedSections.sort((a, b) => {
            return this.preferredOrder.indexOf(a.category) - this.preferredOrder.indexOf(b.category);
        });

        // 5. دمج الأكواد وتخصيصها
        selectedSections.forEach(item => {
            mergedHTML += `\n<!-- Section: ${item.category} -->\n` + item.html;
        });

        // إذا لم يجد أي سيكشن، يعطي الرد الافتراضي
        if (mergedHTML === "") {
            mergedHTML = this._getDefaultHero(color = analysis.colors[0]?.code || "#ad171a");
        }

        // تخصيص الألوان واللمسات النهائية على الكود المدمج بالكامل
        let finalResult = this._customizeHTML(mergedHTML, p, analysis);
        
        this._cache.set(p, finalResult);
        return finalResult;
    },

    // دالة اكتشاف جميع التصنيفات المطلوبة في الجملة
    _detectAllIntents: function(text) {
        const intents = {
            'navbars': ['نافبار', 'قائمة', 'navbar','القائمة الرئيسية'],
            'heroes': ['هيرو', 'واجهة', 'بداية', 'hero'],
            'pricing': ['سعر', 'أسعار', 'اسعار', 'باقات', 'pricing'],
            'team': ['فريق', 'أعضاء', 'موظفين', 'team'],
            'services': ['خدمات', 'مميزات', 'services'],
            'stats': ['أرقام', 'إحصائيات', 'stats'],
            'contact': ['تواصل', 'اتصل', 'contact'],
            'footers': ['فوتر', 'تذييل', 'footer'],
            'blog': ['مدونة', 'أخبار', 'blog'],
            'portfolio': ['أعمال', 'مشاريع', 'معرض', 'portfolio']
        };

        let found = [];
        for (let [cat, keywords] of Object.entries(intents)) {
            if (keywords.some(kw => text.includes(kw))) {
                found.push(cat);
            }
        }
        // لو لم يكتشف أي شيء، يفترض أنه هيرو
        if (found.length === 0) found.push('heroes');
        return found;
    },

    // دالة البحث عن أفضل سيكشن داخل تصنيف معين (نظام النقاط)
    _findBestInSection: function(category, prompt, analysis) {
        const data = window.sectionsData[category];
        if (!data) return null;

        let best = data[0];
        let maxScore = -1;

        data.forEach(section => {
            let score = 0;
            const name = section.name.toLowerCase();
            // نقاط لتطابق الكلمات الوصفية (بريميوم، طبي، إلخ)
            analysis.keywords.forEach(word => {
                if (name.includes(word)) score += 20;
            });
            // نقاط للتاقات
            if (section.tags) {
                section.tags.forEach(tag => {
                    if (prompt.includes(tag.toLowerCase())) score += 15;
                });
            }
            if (score > maxScore) {
                maxScore = score;
                best = section;
            }
        });
        return best;
    },

    _advancedTextAnalysis: function(text) {
        const analysis = { colors: [], keywords: [], qualityLevel: 'normal' };
        const colorKeywords = {
            'ذهبي': '#dbaf1c', 'أزرق': '#0F355A', 'أحمر': '#ad171a', 'أسود': '#1a1a1a', 'أخضر': '#27ae60'
        };
        for (let [name, code] of Object.entries(colorKeywords)) {
            if (text.includes(name)) analysis.colors.push({ name, code });
        }
        if (text.includes('بريميوم') || text.includes('احترافي')) analysis.qualityLevel = 'premium';
        
        analysis.keywords = text.split(/\s+/).filter(w => w.length > 3);
        return analysis;
    },

    _customizeHTML: function(html, prompt, analysis) {
        let result = html;
        // توحيد اللون بناءً على أول لون ذكره المستخدم
        if (analysis.colors.length > 0) {
            const primaryColor = analysis.colors[0].code;
            result = result.replace(/#ad171a/g, primaryColor);
            result = result.replace(/#0F355A/g, primaryColor);
        }
        // لمسات بريميوم
        if (analysis.qualityLevel === 'premium') {
            result = result.replace(/class="card/g, 'class="card shadow-lg border-0" style="transition:0.3s;" onmouseover="this.style.transform=\'translateY(-10px)\'" onmouseout="this.style.transform=\'translateY(0)\'"');
        }
        return result;
    },

    _getDefaultHero: function(color) {
        return `<section style="padding:100px; text-align:center; background:${color}; color:white;"><h1>سيكشن ويفر</h1><p>اكتب طلباً أكثر تفصيلاً مثل: "هيرو وأسعار زرقاء"</p></section>`;
    }
};
