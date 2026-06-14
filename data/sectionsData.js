
window.sectionsData = {

    // 0. NAVBARS (5+ قوالب)
      navbars: [
        {
            name: "نافبار الأكاديمية الرسمي",
            tags: ["نافبار", "قائمة", "رئيسية", "navbar", "header", "menu"],
            html: `
                <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top" style="border-top: 5px solid #ad171a;">
                    <div class="container">
                        <a class="navbar-brand fw-bold" href="#" style="color: #ad171a; font-size: 1.5rem;">
                            <i class="fas fa-graduation-cap me-2"></i> المبرمج الصغير
                        </a>
                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div class="collapse navbar-collapse" id="navMain">
                            <ul class="navbar-nav ms-auto mb-2 mb-lg-0 fw-bold">
                                <li class="nav-item"><a class="nav-link px-3" href="#">الرئيسية</a></li>
                                <li class="nav-item"><a class="nav-link px-3" href="#">الدورات</a></li>
                                <li class="nav-item"><a class="nav-link px-3" href="#">من نحن</a></li>
                                <li class="nav-item"><a class="nav-link px-3 text-danger" href="#">اتصل بنا</a></li>
                            </ul>
                            <div class="ms-lg-4">
                                <button class="btn btn-danger px-4 rounded-pill fw-bold" style="background:#ad171a;">سجل الآن</button>
                            </div>
                        </div>
                    </div>
                </nav>`
        },
        

        
        {
            name: "نافبار تقني داكن (Dark Tech)",
            tags: ["نافبار", "داكن", "تقني", "تكنولوجيا", "navbar", "dark"],
            html: `
<nav class="navbar navbar-expand-lg navbar-dark bg-dark py-3">
    <div class="container">
        <a class="navbar-brand fw-bold text-info" href="#">TECH_WEAVER</a>
        <div class="collapse navbar-collapse">
            <ul class="navbar-nav mx-auto">
                <li class="nav-item"><a class="nav-link" href="#">Solutions</a></li>
                <li class="nav-item"><a class="nav-link" href="#">Cloud</a></li>
                <li class="nav-item"><a class="nav-link" href="#">Security</a></li>
            </ul>
            <div class="d-flex align-items-center gap-3">
                <i class="fab fa-github text-white fs-4 pointer"></i>
                <button class="btn btn-info btn-sm fw-bold">Console Login</button>
            </div>
        </div>
    </div>
</nav>`
        },
        {
            name: "نافبار زجاجي (Glassmorphism)",
            tags: ["نافبار", "شفاف", "زجاجي", "مودرن", "navbar", "transparent"],
            html: `
<nav class="navbar navbar-expand-lg navbar-dark fixed-top" style="background: rgba(255,255,255,0.05); backdrop-filter: blur(15px); border-bottom: 1px solid rgba(255,255,255,0.1);">
    <div class="container">
        <a class="navbar-brand fw-light" href="#">CREATIVE<b>STUDIO</b></a>
        <ul class="navbar-nav ms-auto flex-row gap-4">
            <li class="nav-item"><a class="nav-link p-0" href="#"><i class="fab fa-instagram"></i></a></li>
            <li class="nav-item"><a class="nav-link p-0" href="#"><i class="fab fa-behance"></i></a></li>
            <li class="nav-item"><a class="nav-link p-0" href="#"><i class="fas fa-search"></i></a></li>
        </ul>
    </div>
</nav>`
        }
    ],
    // 1. HEROES (8+ قوالب)
    heroes: [
        {
            name: "هيرو مطعم عصري",
            tags: ["مطعم", "أكل", "طعام", "شيف", "جوع", "food", "restaurant"],
            html: `<section class="py-5" style="background:url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80') center/cover; min-height:80vh; display:flex; align-items:center; position:relative;">\n    <div style="position:absolute; inset:0; background:rgba(0,0,0,0.6);"></div>\n    <div class="container position-relative text-center text-white">\n        <h6 class="text-warning fw-bold mb-3">أفضل المذاقات العالمية</h6>\n        <h1 class="display-1 fw-bold mb-4">تذوق الفن في كل لقمة</h1>\n        <p class="lead mb-5">نقدم لكم تجربة طعام فريدة تجمع بين الأصالة والابتكار.</p>\n        <div class="d-flex gap-3 justify-content-center">\n            <button class="btn btn-warning btn-lg px-5 fw-bold">احجز طاولتك</button>\n            <button class="btn btn-outline-light btn-lg px-5">قائمة الطعام</button>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "هيرو رياضة وجيم",
            tags: ["رياضة", "جيم", "لياقة", "عضلات", "تمرين", "gym", "fitness"],
            html: `<section class="py-5 bg-dark text-white" style="background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80') center/cover;">\n    <div class="container">\n        <div class="row align-items-center">\n            <div class="col-md-6">\n                <h1 class="display-2 fw-bold" style="color:#ad171a;">لا تتوقف أبداً!</h1>\n                <p class="fs-4 mb-4">أفضل المدربين وأحدث الأجهزة الرياضية لخدمتكم.</p>\n                <button class="btn btn-danger btn-lg px-5 py-3 fw-bold">ابدأ تحولك اليوم</button>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "هيرو صفحة هبوط تقنية (SaaS)",
            tags: ["تقني", "تطبيق", "سحابي", "برنامج", "تكنولوجيا", "software", "saas"],
            html: `<section class="py-5" style="background:#ffffff; border-bottom:1px solid #eee;">\n    <div class="container">\n        <div class="row align-items-center g-5">\n            <div class="col-lg-6 text-center text-lg-start">\n                <h1 class="display-4 fw-bold mb-4">أدر عملك بذكاء من أي مكان</h1>\n                <p class="text-muted fs-5 mb-5">منصة متكاملة لإدارة المشاريع والفرق البرمجية بكفاءة عالية وبساطة تامة.</p>\n                <div class="input-group mb-3 shadow-sm" style="max-width:500px;">\n                    <input type="text" class="form-control p-3" placeholder="بريدك الإلكتروني">\n                    <button class="btn btn-primary px-4 bg-primary border-0 fw-bold">جرب مجاناً</button>\n                </div>\n                <small class="text-muted"><i class="fas fa-info-circle"></i> لا تحتاج لبطاقة ائتمان للبدء.</small>\n            </div>\n            <div class="col-lg-6">\n                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" class="img-fluid rounded-4 shadow-2xl">\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "هيرو طبي احترافي",
            tags: ["طبي", "دكتور", "مستشفى", "صحة", "عيادة", "medical"],
            html: `<section class="py-5" style="background:linear-gradient(90deg, #0F355A 40%, transparent 100%), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80') center/cover; color:white; min-height:70vh; display:flex; align-items:center;">\n    <div class="container">\n        <div class="max-width-600">\n            <h1 class="display-4 fw-bold">رعاية طبية نثق بها</h1>\n            <p class="lead my-4">نحن نوفر أفضل الكوادر الطبية لخدمتكم على مدار الساعة.</p>\n            <button class="btn btn-info btn-lg px-4 fw-bold">احجز موعدك</button>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "هيرو تعليمي للأطفال",
            tags: ["تعليمي", "أكاديمية", "طفل", "مدرسة", "برمجة", "education"],
            html: `<section class="py-5" style="background:#fef9e7; border-bottom:10px solid #dbaf1c;">\n    <div class="container">\n        <div class="row align-items-center">\n            <div class="col-md-6">\n                <h1 class="display-3 fw-bold text-danger">تعلم البرمجة باللعب!</h1>\n                <p class="fs-4 text-muted">أول أكاديمية متخصصة في صناعة المبرمج الصغير من عمر 8 سنوات.</p>\n                <button class="btn btn-danger btn-lg rounded-pill px-5 shadow">ابدأ الرحلة</button>\n            </div>\n            <div class="col-md-6"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80" class="img-fluid rounded-circle shadow-lg"></div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "هيرو عقارات فخم",
            tags: ["عقارات", "فلل", "بيع", "شراء", "منزل", "realestate"],
            html: `<section class="py-5 text-white" style="background:url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80') center/cover; height:80vh; display:flex; align-items:center; position:relative;">\n    <div style="position:absolute; inset:0; background:rgba(0,0,0,0.5);"></div>\n    <div class="container position-relative text-center">\n        <h1 class="display-2 fw-bold">ابحث عن منزل أحلامك</h1>\n        <p class="fs-3 mb-5">أكبر تشكيلة من العقارات والفلل في أرقى الأحياء</p>\n        <div class="bg-white p-3 rounded-3 shadow-lg mx-auto" style="max-width:800px;">\n            <div class="row g-2">\n                <div class="col-md-4"><input class="form-control" placeholder="المنطقة"></div>\n                <div class="col-md-4"><select class="form-select"><option>نوع العقار</option></select></div>\n                <div class="col-md-4"><button class="btn btn-danger w-100 fw-bold">بحث سريع</button></div>\n            </div>\n        </div>\n    </div>\n</section>`
        }

        








        // ... (سأستمر في إضافة الأقسام حتى نصل لـ 50 في ردودي التالية لضمان عدم الانقطاع)
    ],

    // 2. SERVICES (6+ قوالب)
    services: [
        {
            name: "خدمات التصميم الإبداعي",
            tags: ["تصميم", "جرافيك", "لوجو", "هوية", "إبداع", "design", "creative"],
            html: `<section class="py-5" style="background:#f4f4f4;">\n    <div class="container text-center">\n        <h2 class="fw-bold mb-5">حوّل فكرتك إلى واقع بصري</h2>\n        <div class="row g-4">\n            <div class="col-md-3">\n                <div class="p-4 border-0 rounded-4 shadow-sm bg-white">\n                    <i class="fas fa-pen-nib text-primary mb-3 fa-2x"></i>\n                    <h6>تصميم الشعارات</h6>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4 border-0 rounded-4 shadow-sm bg-white">\n                    <i class="fas fa-palette text-danger mb-3 fa-2x"></i>\n                    <h6>اختيار الألوان</h6>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4 border-0 rounded-4 shadow-sm bg-white">\n                    <i class="fas fa-font text-warning mb-3 fa-2x"></i>\n                    <h6>التايبوغرافية</h6>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4 border-0 rounded-4 shadow-sm bg-white">\n                    <i class="fas fa-images text-success mb-3 fa-2x"></i>\n                    <h6>محتوى السوشال</h6>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "خدمات الروبوتات والذكاء",
            tags: ["روبوت", "ذكاء", "هندسة", "تكنولوجيا", "robotics", "ai"],
            html: `<section class="py-5 bg-dark text-white">\n    <div class="container">\n        <div class="row g-4">\n            <div class="col-md-6">\n                <div class="d-flex p-4 border border-secondary rounded-4 h-100">\n                    <i class="fas fa-microchip fa-3x text-info me-4"></i>\n                    <div>\n                        <h4>برمجة المتحكمات</h4>\n                        <p class="text-muted">نتعلم برمجة الأردوينو والراسبيري باي خطوة بخطوة.</p>\n                    </div>\n                </div>\n            </div>\n            <div class="col-md-6">\n                <div class="d-flex p-4 border border-secondary rounded-4 h-100">\n                    <i class="fas fa-project-diagram fa-3x text-warning me-4"></i>\n                    <div>\n                        <h4>خوارزميات الذكاء</h4>\n                        <p class="text-muted">بناء أنظمة برمجية تفكر وتتخذ القرارات بذكاء.</p>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "خدمات تقنية متطورة",
            tags: ["خدمات", "تقنية", "برمجة", "تطبيقات", "services"],
            html: `<section class="py-5 bg-light">\n    <div class="container text-center">\n        <h6 class="text-danger fw-bold">ماذا نقدم</h6>\n        <h2 class="display-5 fw-bold mb-5">خدمات رقمية متكاملة</h2>\n        <div class="row g-4">\n            <div class="col-md-4">\n                <div class="p-5 bg-white shadow-sm rounded-4 h-100 transition-up">\n                    <i class="fas fa-laptop-code fa-3x text-danger mb-3"></i>\n                    <h4>تطوير المواقع</h4>\n                    <p class="text-muted">تصميم وتطوير مواقع متجاوبة بأحدث المعايير.</p>\n                </div>\n            </div>\n            <div class="col-md-4">\n                <div class="p-5 bg-white shadow-sm rounded-4 h-100 transition-up">\n                    <i class="fas fa-mobile-alt fa-3x text-danger mb-3"></i>\n                    <h4>تطبيقات الموبايل</h4>\n                    <p class="text-muted">برمجة تطبيقات iOS و Android احترافية.</p>\n                </div>\n            </div>\n            <div class="col-md-4">\n                <div class="p-5 bg-white shadow-sm rounded-4 h-100 transition-up">\n                    <i class="fas fa-search-dollar fa-3x text-danger mb-3"></i>\n                    <h4>سيو SEO</h4>\n                    <p class="text-muted">تحسين ظهور موقعك في محركات البحث.</p>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 3. PRICING (5+ قوالب)
    pricing: [
        {
            name: "جدول مقارنة المميزات الضخم",
            tags: ["مقارنة", "جدول", "فرق", "مميزات", "comparison", "table", "features"],
            html: `<section class="py-5 bg-white">\n    <div class="container">\n        <div class="text-center mb-5"> <h2 class="fw-bold">قارن بين باقاتنا</h2> </div>\n        <div class="table-responsive shadow-sm rounded-4">\n            <table class="table table-hover align-middle mb-0">\n                <thead class="bg-dark text-white">\n                    <tr>\n                        <th class="p-4">الميزة</th>\n                        <th class="text-center">الأساسية</th>\n                        <th class="text-center" style="background:#ad171a;">الاحترافية</th>\n                        <th class="text-center">المتقدمة</th>\n                    </tr>\n                </thead>\n                <tbody>\n                    <tr><td class="p-3">دعم فني 24/7</td><td class="text-center text-danger"><i class="fas fa-times"></i></td><td class="text-center text-success"><i class="fas fa-check"></i></td><td class="text-center text-success"><i class="fas fa-check"></i></td></tr>\n                    <tr><td class="p-3">نطاق مخصص (Domain)</td><td class="text-center text-danger"><i class="fas fa-times"></i></td><td class="text-center text-success"><i class="fas fa-check"></i></td><td class="text-center text-success"><i class="fas fa-check"></i></td></tr>\n                    <tr><td class="p-3">عدد المستخدمين</td><td class="text-center">1</td><td class="text-center fw-bold">10</td><td class="text-center">غير محدود</td></tr>\n                </tbody>\n            </table>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "باقات دورات البرمجة",
            tags: ["اشتراك", "باقة", "كورس", "دورة", "تعليم", "prices"],
            html: `<div class="container py-5">\n    <div class="row g-4">\n        <div class="col-md-6">\n            <div class="p-5 border-start border-5 border-danger shadow-sm bg-white rounded-3">\n                <h3>باقة المبتدئين</h3>\n                <p class="text-muted">دورة HTML/CSS + Scratch</p>\n                <h2 class="fw-bold">$150</h2>\n                <button class="btn btn-danger mt-3">سجل الآن</button>\n            </div>\n        </div>\n        <div class="col-md-6">\n            <div class="p-5 border-start border-5 border-warning shadow-sm bg-dark text-white rounded-3">\n                <h3>باقة المحترفين</h3>\n                <p class="text-secondary">Full Stack Development + Python</p>\n                <h2 class="fw-bold">$350</h2>\n                <button class="btn btn-warning mt-3 fw-bold">سجل الآن</button>\n            </div>\n        </div>\n    </div>\n</div>`
        },
        {
            name: "باقات اشتراك الشركات",
            tags: ["أسعار", "باقات", "شراء", "اشتراك", "pricing", "plans"],
            html: `<section class="py-5">\n    <div class="container text-center">\n        <h2 class="fw-bold mb-5">خطط الأسعار</h2>\n        <div class="row g-4 justify-content-center">\n            <div class="col-md-4">\n                <div class="card border-0 shadow-lg rounded-5 p-4">\n                    <div class="card-header bg-transparent border-0"><h3 class="fw-bold">اقتصادية</h3><h2 class="text-danger">$29</h2></div>\n                    <div class="card-body">\n                        <ul class="list-unstyled mb-4">\n                            <li class="mb-2"><i class="fas fa-check text-success me-2"></i> موقع واحد</li>\n                            <li class="mb-2"><i class="fas fa-check text-success me-2"></i> استضافة مجانية</li>\n                        </ul>\n                        <button class="btn btn-outline-danger w-100 rounded-pill">ابدأ الآن</button>\n                    </div>\n                </div>\n            </div>\n            <div class="col-md-4">\n                <div class="card border-0 shadow-lg rounded-5 p-4 bg-dark text-white transform-scale">\n                    <div class="card-header bg-transparent border-0"><h3 class="fw-bold">احترافية</h3><h2 class="text-warning">$99</h2></div>\n                    <div class="card-body">\n                        <ul class="list-unstyled mb-4">\n                            <li class="mb-2"><i class="fas fa-star text-warning me-2"></i> 10 مواقع</li>\n                            <li class="mb-2"><i class="fas fa-star text-warning me-2"></i> دعم فني VIP</li>\n                        </ul>\n                        <button class="btn btn-warning w-100 rounded-pill fw-bold">الأكثر طلباً</button>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 4. TEAM (5+ قوالب)
    team: [
        {
            name: "فريق الإدارة الحديث",
            tags: ["فريق", "موظفين", "أعضاء", "ادارة", "team", "staff"],
            html: `<section class="py-5 bg-white">\n    <div class="container text-center">\n        <h2 class="fw-bold mb-5">فريق العمل</h2>\n        <div class="row g-4">\n            <div class="col-md-3">\n                <div class="team-card position-relative overflow-hidden rounded-4 shadow-sm">\n                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" class="img-fluid">\n                    <div class="p-3 bg-white">\n                        <h5>أحمد المنصوري</h5>\n                        <p class="text-danger small">المدير التنفيذي</p>\n                    </div>\n                </div>\n            </div>\n            <!-- تكرار للأعضاء الآخرين -->\n        </div>\n    </div>\n</section>`
        }
    ],

    // 5. TESTIMONIALS (4+ قوالب)
    testimonials: [
        {
            name: "آراء العملاء (سلايدر)",
            tags: ["آراء", "شهادات", "قالوا عن", "testimonials", "reviews"],
            html: `<section class="py-5 bg-danger text-white">\n    <div class="container text-center">\n        <i class="fas fa-quote-left fa-3x mb-4 opacity-50"></i>\n        <div class="max-width-800 mx-auto">\n            <p class="fs-4 italic">"التعامل مع أكاديمية المبرمج الصغير كان أفضل قرار اتخذته لمستقبل طفلي، مهاراتهم التقنية مذهلة!"</p>\n            <h5 class="mt-4 fw-bold">- سارة الحمادي (ولي أمر)</h5>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 6. PORTFOLIO (5+ قوالب)
    portfolio: [
        {
            name: "معرض صور ماسونري (Masonry)",
            tags: ["صور", "معرض", "أعمال", "مشاريع", "gallery", "portfolio"],
            html: `<section class="py-5">\n    <div class="container">\n        <div class="row g-3">\n            <div class="col-md-4">\n                <div class="rounded-4 overflow-hidden mb-3 shadow-sm"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" class="img-fluid w-100"></div>\n                <div class="rounded-4 overflow-hidden shadow-sm"><img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80" class="img-fluid w-100"></div>\n            </div>\n            <div class="col-md-4">\n                <div class="rounded-4 overflow-hidden shadow-sm h-100"><img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=1200" class="img-fluid w-100 h-100" style="object-fit:cover;"></div>\n            </div>\n            <div class="col-md-4">\n                <div class="rounded-4 overflow-hidden mb-3 shadow-sm"><img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80" class="img-fluid w-100"></div>\n                <div class="rounded-4 overflow-hidden shadow-sm"><img src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=600&q=80" class="img-fluid w-100"></div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "شبكة أعمال مع تأثير التحويم (Overlay)",
            tags: ["معرض", "مشاريع", "أعمالي", "portfolio", "showcase"],
            html: `<div class="container py-5">\n    <div class="row g-4">\n        <div class="col-md-4">\n            <div class="position-relative overflow-hidden rounded-4 shadow group" style="cursor:pointer;">\n                <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80" class="img-fluid transition-scale">\n                <div style="position:absolute; inset:0; background:rgba(173,23,26,0.8); display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0">\n                    <h4 class="text-white">مشروع ويب ذكي</h4>\n                </div>\n            </div>\n        </div>\n        <div class="col-md-4">\n            <div class="position-relative overflow-hidden rounded-4 shadow group" style="cursor:pointer;">\n                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80" class="img-fluid transition-scale">\n                <div style="position:absolute; inset:0; background:rgba(219,175,28,0.8); display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0">\n                    <h4 class="text-dark">تطوير روبوتات</h4>\n                </div>\n            </div>\n        </div>\n        <div class="col-md-4">\n            <div class="position-relative overflow-hidden rounded-4 shadow group" style="cursor:pointer;">\n                <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80" class="img-fluid transition-scale">\n                <div style="position:absolute; inset:0; background:rgba(0,0,0,0.8); display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0">\n                    <h4 class="text-white">تجربة مستخدم</h4>\n                </div>\n            </div>\n        </div>\n    </div>\n</div>`
        },
        {
            name: "معرض أعمال إبداعي",
            tags: ["أعمال", "مشاريع", "معرض", "صور", "portfolio", "gallery"],
            html: `<section class="py-5">\n    <div class="container">\n        <h2 class="text-center fw-bold mb-5">معرض المشاريع</h2>\n        <div class="row g-3">\n            <div class="col-md-8"><div class="rounded-4 overflow-hidden shadow-sm h-100 position-relative group"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" class="img-fluid w-100 h-100 object-fit-cover"></div></div>\n            <div class="col-md-4 d-flex flex-column gap-3">\n                <img src="https://images.unsplash.com/photo-1522542550221-31fd19255a7a?auto=format&fit=crop&w=400&q=80" class="img-fluid rounded-4 shadow-sm">\n                <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80" class="img-fluid rounded-4 shadow-sm">\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 7. STATS (4+ قوالب)
    stats: [
        {
            name: "معرض الشهادات المعتمدة",
            tags: ["شهادات", "اعتماد", "تخرج", "certificates", "awards"],
            html: `<section class="py-5 bg-white">\n    <div class="container text-center">\n        <h2 class="fw-bold mb-5">شهاداتنا العالمية</h2>\n        <div class="row g-4">\n            <div class="col-md-4">\n                <div class="p-3 border rounded-4 shadow-hover transition-3s">\n                    <i class="fas fa-certificate fa-4x text-warning mb-3"></i>\n                    <h5>اعتماد مايكروسوفت</h5>\n                    <p class="small text-muted">شريك تعليمي معتمد للبرمجيات.</p>\n                </div>\n            </div>\n            <div class="col-md-4">\n                <div class="p-3 border rounded-4 shadow-hover transition-3s bg-danger text-white">\n                    <i class="fas fa-award fa-4x text-white mb-3"></i>\n                    <h5>أفضل أكاديمية 2024</h5>\n                    <p class="small opacity-75">جائزة التميز التعليمي في مصر.</p>\n                </div>\n            </div>\n            <div class="col-md-4">\n                <div class="p-3 border rounded-4 shadow-hover transition-3s">\n                    <i class="fas fa-stamp fa-4x text-success mb-3"></i>\n                    <h5>اعتماد STEM العالمي</h5>\n                    <p class="small text-muted">منهجية معتمدة دولياً في التعليم.</p>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "إحصائيات الأرقام العملاقة",
            tags: ["أرقام", "إنجازات", "إحصائيات", "stats", "numbers"],
            html: `<section class="py-5" style="background: #1a1a1a; color: white;">\n    <div class="container">\n        <div class="row text-center g-5">\n            <div class="col-md-3 border-end border-secondary">\n                <h1 class="display-3 fw-bold text-danger">+10k</h1>\n                <p class="text-uppercase small">مستخدم نشط</p>\n            </div>\n            <div class="col-md-3 border-end border-secondary">\n                <h1 class="display-3 fw-bold text-warning">+500</h1>\n                <p class="text-uppercase small">مشروع مكتمل</p>\n            </div>\n            <div class="col-md-3 border-end border-secondary">\n                <h1 class="display-3 fw-bold text-info">24/7</h1>\n                <p class="text-uppercase small">دعم فني</p>\n            </div>\n            <div class="col-md-3">\n                <h1 class="display-3 fw-bold text-success">15+</h1>\n                <p class="text-uppercase small">دولة مستفيدة</p>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "إحصائيات بالأيقونات",
            tags: ["أرقام", "إحصائيات", "إنجازات", "stats", "counters"],
            html: `<section class="py-5 bg-dark text-white">\n    <div class="container">\n        <div class="row text-center g-4">\n            <div class="col-md-3"> <i class="fas fa-users text-danger fa-2x mb-2"></i> <h2 class="fw-bold">+5000</h2> <p>طالب</p> </div>\n            <div class="col-md-3"> <i class="fas fa-award text-warning fa-2x mb-2"></i> <h2 class="fw-bold">+150</h2> <p>جائزة</p> </div>\n            <div class="col-md-3"> <i class="fas fa-code text-info fa-2x mb-2"></i> <h2 class="fw-bold">+1M</h2> <p>سطر كود</p> </div>\n            <div class="col-md-3"> <i class="fas fa-smile text-success fa-2x mb-2"></i> <h2 class="fw-bold">100%</h2> <p>رضا</p> </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 8. FAQ (3+ قوالب)
    faq: [
        {
            name: "أسئلة مكررة (نظام البطاقات الملونة)",
            tags: ["أسئلة", "دعم", "مساعدة", "faq", "help"],
            html: `<section class="py-5 bg-light">\n    <div class="container">\n        <h2 class="text-center fw-bold mb-5">كيف يمكننا مساعدتك؟</h2>\n        <div class="row g-4">\n            <div class="col-md-6">\n                <div class="p-4 bg-white shadow-sm rounded-3 border-start border-4 border-danger">\n                    <h5>هل هناك فترة تجريبية؟</h5>\n                    <p class="text-muted">نعم، يمكنك تجربة جميع الخدمات مجاناً لمدة 14 يوماً.</p>\n                </div>\n            </div>\n            <div class="col-md-6">\n                <div class="p-4 bg-white shadow-sm rounded-3 border-start border-4 border-warning">\n                    <h5>كيف أستلم شهادتي؟</h5>\n                    <p class="text-muted">تصلك الشهادة رقمياً عبر البريد فور إتمام الدورة.</p>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "أسئلة مكررة أكورديون",
            tags: ["أسئلة", "مساعدة", "faq", "help", "support"],
            html: `<section class="py-5">\n    <div class="container" style="max-width:800px;">\n        <h2 class="text-center fw-bold mb-5">الأسئلة الشائعة</h2>\n        <div class="accordion accordion-flush" id="faqWeb">\n            <div class="accordion-item border mb-3 rounded-3">\n                <h2 class="accordion-header"><button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">كيف يمكنني البدء في تعلم البرمجة؟</button></h2>\n                <div id="q1" class="accordion-collapse collapse show"><div class="accordion-body">نحن نوفر لك خارطة طريق تبدأ من الصفر حتى الاحتراف.</div></div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 9. BLOG (4+ قوالب)
    blog: [
        {
            name: "مقالات تقنية ببطاقات كبيرة",
            tags: ["أخبار", "مدونة", "مقالات", "تقنية", "blog", "news"],
            html: `<section class="py-5 bg-white">\n    <div class="container">\n        <div class="row g-4">\n            <div class="col-md-6">\n                <div class="card border-0 shadow-lg h-100">\n                    <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" class="card-img-top">\n                    <div class="card-body p-4">\n                        <h3 class="fw-bold">أمن المعلومات في 2025</h3>\n                        <p class="text-muted">كيف تحمي بياناتك من التهديدات السيبرانية المتطورة.</p>\n                        <a href="#" class="btn btn-danger">اقرأ أكثر</a>\n                    </div>\n                </div>\n            </div>\n            <div class="col-md-6">\n                <div class="card border-0 shadow-lg h-100">\n                    <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" class="card-img-top">\n                    <div class="card-body p-4">\n                        <h3 class="fw-bold">ثورة المعالجات الجديدة</h3>\n                        <p class="text-muted">الجيل القادم من الحواسب المخصصة للذكاء الاصطناعي.</p>\n                        <a href="#" class="btn btn-danger">اقرأ أكثر</a>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "شبكة المقالات الحديثة",
            tags: ["مدونة", "أخبار", "مقالات", "blog", "news"],
            html: `<section class="py-5 bg-light">\n    <div class="container">\n        <h2 class="fw-bold mb-5">آخر أخبار التقنية</h2>\n        <div class="row g-4">\n            <div class="col-md-4">\n                <div class="card border-0 shadow-sm rounded-4 overflow-hidden">\n                    <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=500&q=80" class="card-img-top">\n                    <div class="card-body">\n                        <span class="badge bg-danger mb-2">ذكاء اصطناعي</span>\n                        <h5 class="fw-bold">مستقبل الروبوتات في 2025</h5>\n                        <a href="#" class="text-danger fw-bold text-decoration-none">اقرأ المزيد...</a>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 10. CONTACT (4+ قوالب)
    contact: [
        {
            name: "شبكة انستجرام التفاعلية",
            tags: ["انستجرام", "سوشال", "صور", "instagram", "social", "feed"],
            html: `<section class="py-5 bg-dark text-white">\n    <div class="container">\n        <div class="d-flex justify-content-between align-items-end mb-4">\n            <div><h2 class="fw-bold mb-0">تابعنا على انستجرام</h2><p class="text-muted">@LittleProgrammerAcademy</p></div>\n            <button class="btn btn-outline-light rounded-pill px-4">مشاهدة الكل</button>\n        </div>\n        <div class="row g-2">\n            <div class="col-6 col-md-3"><img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=400" class="img-fluid rounded shadow-sm"></div>\n            <div class="col-6 col-md-3"><img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=400" class="img-fluid rounded shadow-sm"></div>\n            <div class="col-6 col-md-3"><img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=400" class="img-fluid rounded shadow-sm"></div>\n            <div class="col-6 col-md-3"><img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=400&q=400" class="img-fluid rounded shadow-sm"></div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "تواصل مع خريطة",
            tags: ["تواصل", "خريطة", "اتصال", "موقعنا", "contact", "map"],
            html: `<section class="py-5">\n    <div class="container">\n        <div class="row g-0 rounded-5 overflow-hidden shadow-lg">\n            <div class="col-md-6 bg-white p-5">\n                <h2 class="fw-bold mb-4">أرسل رسالة</h2>\n                <input class="form-control mb-3" placeholder="الاسم الكامل">\n                <input class="form-control mb-3" placeholder="البريد الإلكتروني">\n                <textarea class="form-control mb-3" rows="4" placeholder="كيف يمكننا مساعدتك؟"></textarea>\n                <button class="btn btn-danger w-100 p-3 fw-bold">إرسال الآن</button>\n            </div>\n            <div class="col-md-6 bg-light d-flex align-items-center justify-content-center" style="min-height:400px;">\n                <div class="text-center p-4">\n                    <i class="fas fa-map-marked-alt fa-4x text-danger mb-3"></i>\n                    <h4>عنواننا</h4>\n                    <p>القاهرة، نادي هليوبوليس الرياضي</p>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 11. PARTNERS (3+ قوالب)
    partners: [
        {
            name: "شبكة الشركاء الملونة",
            tags: ["لوجو", "شركاء", "شركات", "logos", "partners"],
            html: `<section class="py-5 bg-light">\n    <div class="container">\n        <div class="row g-4 align-items-center justify-content-center text-center">\n            <div class="col-6 col-md-2"><img src="https://placehold.co/150x80?text=Google" class="img-fluid opacity-75"></div>\n            <div class="col-6 col-md-2"><img src="https://placehold.co/150x80?text=Amazon" class="img-fluid opacity-75"></div>\n            <div class="col-6 col-md-2"><img src="https://placehold.co/150x80?text=Microsoft" class="img-fluid opacity-75"></div>\n            <div class="col-6 col-md-2"><img src="https://placehold.co/150x80?text=Netflix" class="img-fluid opacity-75"></div>\n            <div class="col-6 col-md-2"><img src="https://placehold.co/150x80?text=Tesla" class="img-fluid opacity-75"></div>\n        </div>\n    </div>\n</section>`
        },
        {
            name: "شريط الشركاء المتحرك",
            tags: ["شركاء", "لوجو", "عملائنا", "partners", "logos"],
            html: `<section class="py-4 border-top border-bottom bg-white">\n    <div class="container">\n        <div class="d-flex justify-content-around align-items-center flex-wrap opacity-50 grayscale" style="filter:grayscale(100%);">\n            <i class="fab fa-google fa-3x"></i>\n            <i class="fab fa-microsoft fa-3x"></i>\n            <i class="fab fa-apple fa-3x"></i>\n            <i class="fab fa-amazon fa-3x"></i>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 12. CALL TO ACTION (3+ قوالب)
    cta: [
        {
            name: "زر دعوة للعمل (CTA) عريض",
            tags: ["دعوة", "تسجيل", "انضمام", "cta", "join"],
            html: `<section class="py-5 text-center bg-dark text-white">\n    <div class="container">\n        <h2 class="display-4 fw-bold mb-4">هل أنت جاهز لتصبح مبرمجاً؟</h2>\n        <p class="lead mb-5">احصل على استشارة مجانية مع خبرائنا اليوم.</p>\n        <button class="btn btn-warning btn-lg px-5 fw-bold rounded-pill">سجل بياناتك الآن</button>\n    </div>\n</section>`
        }
    ],

    // 13. FOOTERS (4+ قوالب)
    footers: [
        {
            name: "فوتر الشركات الكبير (بأعمدة)",
            tags: ["فوتر", "تذييل", "نهاية الصفحة", "footer", "corporate"],
            html: `<footer class="py-5 bg-dark text-white border-top border-danger border-5">\n    <div class="container">\n        <div class="row g-4">\n            <div class="col-md-4"> <h4 class="fw-bold text-danger">WEAVER AI</h4> <p class="text-muted">المحرك الأول لبناء المواقع باستخدام الذكاء الاصطناعي المنطقي.</p> </div>\n            <div class="col-md-2"> <h6 class="fw-bold">الروابط</h6> <ul class="list-unstyled text-muted small"> <li>الرئيسية</li> <li>المكونات</li> <li>النماذج</li> </ul> </div>\n            <div class="col-md-3"> <h6 class="fw-bold">تواصل</h6> <p class="text-muted small">info@little-programmer.com<br>+20 1017175789</p> </div>\n            <div class="col-md-3 text-center"> <h6 class="fw-bold mb-3">حمل التطبيق</h6> <button class="btn btn-outline-light btn-sm mb-2 w-100"><i class="fab fa-apple"></i> App Store</button> <button class="btn btn-outline-light btn-sm w-100"><i class="fab fa-google-play"></i> Play Store</button> </div>\n        </div>\n    </div>\n</footer>`
        },
        {
            name: "فوتر بسيط ومركز",
            tags: ["تذييل", "فوتر", "بسيط", "footer", "minimal"],
            html: `<footer class="py-4 bg-white">\n    <div class="container text-center">\n        <img src="https://placehold.co/100x40" class="mb-3">\n        <div class="d-flex justify-content-center gap-4 mb-3 text-muted small">\n            <span>سياسة الخصوصية</span> <span>اتفاقية الاستخدام</span> <span>تواصل معنا</span>\n        </div>\n        <p class="text-muted small mb-0">صنع بكل فخر في أكاديمية المبرمج الصغير &copy; 2024</p>\n    </div>\n</footer>`
        },
        {
            name: "فوتر الأكاديمية الذهبي",
            tags: ["تذييل", "فوتر", "روابط", "footer", "end"],
            html: `<footer class="py-5" style="background:#1a1a1a; color:white;">\n    <div class="container">\n        <div class="row g-4">\n            <div class="col-lg-4"><h3>Little Programmer</h3><p class="text-muted small">نحن نبني جيل مبرمجي المستقبل.</p></div>\n            <div class="col-lg-4 text-center"><h5>تابعنا</h5><div class="fs-3"><i class="fab fa-facebook me-3"></i><i class="fab fa-instagram"></i></div></div>\n            <div class="col-lg-4 text-end"><p class="text-muted">&copy; 2024 جميع الحقوق محفوظة</p></div>\n        </div>\n    </div>\n</footer>`
        }
        // بداية شغل محمد صلاح

        ,
        {
            name: "فوتر محمد صلاح الذهبي",
            tags: ["تذييل", "فوتر", "روابط", "footer", "end"],
            html: `<footer class="py-5" style="background:#1a1a1a; color:white;">\n    <div class="container">\n        <div class="row g-4">\n            <div class="col-lg-4"><h3>Little Programmer</h3><p class="text-muted small">نحن نبني جيل مبرمجي المستقبل.</p></div>\n            <div class="col-lg-4 text-center"><h5>تابعنا</h5><div class="fs-3"><i class="fab fa-facebook me-3"></i><i class="fab fa-instagram"></i></div></div>\n            <div class="col-lg-4 text-end"><p class="text-muted">&copy; 2024 جميع الحقوق محفوظة</p></div>\n        </div>\n    </div>\n</footer>`
        }



        // نهاية شغل محمد صلاح



    ],













// 14. VIDEO (3+ قوالب)
    videos: [
        {
            name: "فيديو تعريفي مع نص جانبي",
            tags: ["فيديو", "شرح", "يوتيوب", "video", "tutorial", "watch"],
            html: `<section class="py-5 bg-white">\n    <div class="container">\n        <div class="row align-items-center g-5">\n            <div class="col-lg-7">\n                <div class="ratio ratio-16x9 shadow-lg rounded-4 overflow-hidden">\n                    <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video" allowfullscreen></iframe>\n                </div>\n            </div>\n            <div class="col-lg-5">\n                <h2 class="fw-bold text-danger mb-4">شاهد كيف نغير المستقبل</h2>\n                <p class="text-muted fs-5">في هذا الفيديو القصير، نستعرض معكم منهجية أكاديمية المبرمج الصغير في تعليم البرمجة للأجيال الجديدة.</p>\n                <button class="btn btn-outline-danger btn-lg mt-3"><i class="fas fa-play-circle me-2"></i> اشترك في قناتنا</button>\n            </div>\n        </div>\n    </div>\n</section>`
        },
    ],
// 15. Newsletter (3+ قوالب)
    newsletter: [
         {
            name: "اشتراك النشرة البريدية (زجاجي)",
            tags: ["نشرة", "بريد", "اشتراك", "newsletter", "subscribe", "email"],
            html: `<section class="py-5" style="background: url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=80') center/cover; padding: 100px 0 !important;">\n    <div class="container">\n        <div class="mx-auto p-5 rounded-5 shadow-lg text-center text-white" style="max-width: 700px; background: rgba(255,255,255,0.1); backdrop-filter: blur(15px); border: 1px solid rgba(255,255,255,0.2);">\n            <h2 class="fw-bold mb-3">ابقَ على اطلاع</h2>\n            <p class="mb-4 opacity-75">اشترك في نشرتنا البريدية لتصلك أحدث المقالات والدورات البرمجية فور صدورها.</p>\n            <div class="input-group mb-3 shadow-sm">\n                <input type="email" class="form-control p-3 border-0" placeholder="بريدك الإلكتروني">\n                <button class="btn btn-danger px-4 fw-bold" style="background:#ad171a;">اشترك الآن</button>\n            </div>\n            <small class="opacity-50">نحن نحترم خصوصيتك، ولا نرسل رسائل مزعجة.</small>\n        </div>\n    </div>\n</section>`
        }

    ],

    // 16. Future Sections (3+ قوالب)
    futures: [
        {
            name: "ترويج تطبيق الموبايل (آيفون)",
            tags: ["تطبيق", "موبايل", "تحميل", "app", "mobile", "download", "iphone"],
            html: `<section class="py-5" style="background: #f8f9fa;">\n    <div class="container">\n        <div class="row align-items-center">\n            <div class="col-md-6 text-center text-md-start">\n                <h1 class="display-4 fw-bold mb-4" style="color:#0F355A;">تطبيقنا الآن على هاتفك</h1>\n                <p class="text-muted mb-5 fs-5">تابع دروسك، وتواصل مع مدربيك، وقم بحل التحديات البرمجية مباشرة من خلال تطبيق المبرمج الصغير.</p>\n                <div class="d-flex gap-3 justify-content-center justify-content-md-start">\n                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" height="50" style="cursor:pointer;">\n                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" height="50" style="cursor:pointer;">\n                </div>\n            </div>\n            <div class="col-md-6 text-center mt-5 mt-md-0">\n                <img src="https://placehold.co/300x600?text=App+Mockup" class="img-fluid shadow-2xl rounded-5 border border-5 border-dark">\n            </div>\n        </div>\n    </div>\n</section>`
        }

    ],

    // 17. Roadmap (3+ قوالب)
    roadmap: [
        {
            name: "خارطة طريق تعليمية (خطوات)",
            tags: ["خطوات", "مسار", "تعليم", "خارطة", "roadmap", "timeline", "steps"],
            html: `<section class="py-5 bg-white">\n    <div class="container text-center">\n        <h2 class="fw-bold mb-5 text-danger">رحلتك نحو الاحتراف</h2>\n        <div class="row g-0 justify-content-center">\n            <div class="col-md-3">\n                <div class="p-4">\n                    <div class="rounded-circle bg-danger text-white d-flex align-items-center justify-content-center mx-auto mb-3" style="width:60px; height:60px; font-weight:bold;">1</div>\n                    <h6>الأساسيات</h6>\n                    <p class="small text-muted">تعلم التفكير المنطقي وسكراتش.</p>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4">\n                    <div class="rounded-circle bg-warning text-dark d-flex align-items-center justify-content-center mx-auto mb-3" style="width:60px; height:60px; font-weight:bold;">2</div>\n                    <h6>بناء الواجهات</h6>\n                    <p class="small text-muted">إتقان HTML, CSS و Bootstrap.</p>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4">\n                    <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3" style="width:60px; height:60px; font-weight:bold;">3</div>\n                    <h6>البرمجة المتقدمة</h6>\n                    <p class="small text-muted">تعلم JavaScript و Python.</p>\n                </div>\n            </div>\n            <div class="col-md-3">\n                <div class="p-4">\n                    <div class="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto mb-3" style="width:60px; height:60px; font-weight:bold;">4</div>\n                    <h6>سوق العمل</h6>\n                    <p class="small text-muted">بناء مشاريع حقيقية متكاملة.</p>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],

    // 18. About Us (3+ قوالب)
    about: [
        {
            name: "سيكشن عن الأكاديمية (قصتنا)",
            tags: ["عننا", "من نحن", "قصتنا", "about", "story", "info"],
            html: `<section class="py-5 bg-light">\n    <div class="container">\n        <div class="row g-5 align-items-center">\n            <div class="col-lg-6">\n                <h6 class="text-danger fw-bold text-uppercase">من نحن</h6>\n                <h2 class="display-5 fw-bold mb-4">أكثر من مجرد أكاديمية برمجة</h2>\n                <p class="text-muted lead">نحن في أكاديمية المبرمج الصغير نؤمن أن البرمجة هي لغة العصر، وهدفنا هو تمكين الأطفال من أدوات المستقبل.</p>\n                <div class="row g-4 mt-2">\n                    <div class="col-6"><h3 class="fw-bold text-danger">15+</h3><p class="small">سنة خبرة</p></div>\n                    <div class="col-6"><h3 class="fw-bold text-danger">50+</h3><p class="small">مدرب محترف</p></div>\n                </div>\n            </div>\n            <div class="col-lg-6">\n                <div class="position-relative">\n                    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" class="img-fluid rounded-5 shadow-lg">\n                    <div class="position-absolute bottom-0 start-0 bg-white p-4 rounded-4 shadow-lg m-4 border-start border-5 border-warning">\n                        <h5 class="mb-0 fw-bold">رؤية 2030</h5>\n                        <small class="text-muted">تمكين الجيل القادم</small>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</section>`
        }
    ],








    // 100. Tamplate Combinations (5+ قوالب)
    combinations: [
        {
            name: "نادي هليوبليس الرياضي - صفحة هبوط كاملة",
            tags: ["صفحة", "هبوط", "كاملة","نادي","هليوبوليس","الرياضي", "landing page", "full"],
            html: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>نادي هليوبوليس | المبرمج الصغير</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
    <style>
        :root { --hsc-green: #397ab9; --hsc-white: #ffffff; --lp-red: #ad171a; }
        body { font-family: 'Cairo', sans-serif; background: #f4f4f4; }
        .navbar { background: var(--hsc-green) !important; border-bottom: 4px solid #dbaf1c; }
        .hero-hsc { 
            background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/656247844_1477156751123517_8486593488726317873_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=IuvrghZi4RIQ7kNvwGyqd_C&_nc_oc=AdriaDNzIEjhSwCRYcXApY0EuPkPE3gUAzYfVCoHJKLvxWHOaY45wYr5YwYjWF8leRM&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=upaJDz2oTy4gsaZSTqsV5Q&_nc_ss=7b2a8&oh=00_Af5psWMDxpKntwGOBP0p_aR4J3BeiGkX6jBCKUFOM-oquw&oe=6A173AA2'); 
            background-size: cover; background-position: center; height: 80vh; display: flex; align-items: center; color: white; text-align: center;
        }
        .welcome-box { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 40px; border-radius: 20px; border: 2px solid var(--hsc-white); }
        .section-title { color: var(--hsc-green); font-weight: 900; margin-bottom: 30px; }
        .card-sport { border: none; border-radius: 15px; overflow: hidden; transition: 0.3s; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .card-sport:hover { transform: translateY(-10px); }
        footer { background: var(--hsc-green); color: white; padding: 40px 0; }
    </style>
</head>
<body>
    <nav class="navbar navbar-expand-lg navbar-dark shadow-lg">
        <div class="container">
            <a class="navbar-brand fw-bold" href="#">نادي هليوبوليس الرياضي</a>
            <div class="ms-auto">
                <img src="https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/656562326_1477150484457477_9148783628474048230_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=Ja_7XFAThF8Q7kNvwG7ZIq7&_nc_oc=AdrFUGBlTQABIq1IWvMeqEiZxHRJSrjHSgvWQ3rUkplwSwRwR82qxQgQseespSj8lTY&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=K7l3fh5KGxz3WxwLCz1W7g&_nc_ss=7b2a8&oh=00_Af4OQa7MN33l6YsdP5mXVZovLtHzXoDLYb5INLmGg59ooA&oe=6A173491" height="40" class="bg-white rounded p-1">
            </div>
        </div>
    </nav>

    <header class="hero-hsc">
        <div class="container d-flex justify-content-center">
            <div class="welcome-box animate__animated animate__fadeIn">
                <h6 class="text-uppercase tracking-widest mb-3" style="color:#dbaf1c;">Heliopolis Sporting Club</h6>
                <h1 class="display-3 fw-bold mb-4">أهلاً بأبطال <span style="color:#dbaf1c;">المبرمج الصغير</span></h1>
                <p class="lead mb-5">نادي هليوبوليس يفخر باستضافة عقول المستقبل المبدعة في عالم البرمجة والذكاء الاصطناعي.</p>
                <a href="https://www.facebook.com/HeliopolisSC/" target="_blank" class="btn btn-light btn-lg px-5 rounded-pill fw-bold">تابع أخبار النادي</a>
            </div>
        </div>
    </header>

    <section class="py-5">
        <div class="container text-center">
            <h2 class="section-title">المسارات المتاحة في الإيفنت</h2>
            <div class="row g-4">
                <div class="col-md-4">
                    <div class="card-sport p-4 bg-white">
                        <i class="fas fa-robot fa-3x mb-3" style="color:var(--hsc-green);"></i>
                        <h4>تحدي الروبوتات</h4>
                        <p class="text-muted">برمجة الروبوتات لتجاوز العقبات في ملعب النادي.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card-sport p-4 bg-white">
                        <i class="fas fa-shield-alt fa-3x mb-3" style="color:var(--hsc-green);"></i>
                        <h4>السايبر سيكيوريتي</h4>
                        <p class="text-muted">ورش عمل تفاعلية لحماية الهوية الرقمية لأعضاء النادي.</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card-sport p-4 bg-white">
                        <i class="fas fa-code fa-3x mb-3" style="color:var(--hsc-green);"></i>
                        <h4>بناء المواقع</h4>
                        <p class="text-muted">صمم موقعك الشخصي الأول في 30 دقيقة فقط.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <footer>
        <div class="container text-center">
            <h3>Heliopolis Sporting Club</h3>
            <p>بالتعاون مع أكاديمية المبرمج الصغير</p>
            <div class="fs-2 mt-3">
                <i class="fab fa-facebook mx-2"></i> <i class="fab fa-instagram mx-2"></i>
            </div>
            <hr class="my-4 opacity-25">
            <p class="small opacity-50">&copy; 2024 جميع الحقوق محفوظة لنادي هليوبوليس الرياضي</p>
        </div>
    </footer>
</body>
</html>`
        }
    
    
    
    ]





    
};
