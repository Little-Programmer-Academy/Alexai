

// قاعدة بيانات القوالب الكاملة - متاحة محلياً
window.templatesData = [
    {
        name: "موقع نادي هليوبوليس الرياضي",
        description: "نسخة خاصة ترحب بطلاب أكاديمية المبرمج الصغير في نادي هليوبوليس.",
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
    },
    {
        name: "موقع  مريومة ",
        description: "نسخة خاصة ترحب بطلاب أكاديمية المبرمج الصغير في نادي هليوبوليس.",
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
];
