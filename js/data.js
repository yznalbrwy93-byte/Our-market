/* =========================================================
   سوقنا — بيانات المنتجات
   كل منتج عبارة عن كائن (Object) داخل مصفوفة PRODUCTS
   ========================================================= */

const CATEGORIES = ["إلكترونيات", "أزياء", "المنزل", "عطور"];

const PRODUCTS = [
  {
    id: 1, name: "سماعات لاسلكية", category: "إلكترونيات", price: 249, oldPrice: 299,
    rating: 4.8, reviews: 126, image: "images/headphones.jpg",
    // صور إضافية للمنتج تظهر في صفحة التفاصيل (اختيارية)
    images: ["images/headphones.jpg", "images/headphones-2.jpg", "images/headphones-3.jpg"],
    description: "سماعات رأس لاسلكية بعزل للضوضاء وصوت نقي وبطارية تدوم حتى 30 ساعة.",
    features: ["عزل نشط للضوضاء", "بطارية 30 ساعة", "شحن سريع USB-C"]
  },
  {
    id: 2, name: "ساعة ذكية", category: "إلكترونيات", price: 399, oldPrice: 499,
    rating: 4.6, reviews: 89, image: "images/watch.jpg",
    description: "ساعة ذكية لمتابعة نشاطك اليومي ونبضات القلب والإشعارات مع شاشة واضحة.",
    features: ["مقاومة للماء", "قياس نبض القلب", "بطارية 7 أيام"]
  },
  {
    id: 3, name: "حقيبة يد جلدية", category: "أزياء", price: 320, oldPrice: null,
    rating: 4.9, reviews: 54, image: "images/bag.jpg",
    description: "حقيبة يد من الجلد الطبيعي بتصميم أنيق يناسب العمل والمناسبات.",
    features: ["جلد طبيعي", "جيوب داخلية متعددة", "حزام كتف قابل للتعديل"]
  },
  {
    id: 4, name: "حذاء رياضي أبيض", category: "أزياء", price: 189, oldPrice: 240,
    rating: 4.5, reviews: 210, image: "images/sneakers.jpg",
    description: "حذاء رياضي خفيف ومريح للمشي اليومي بتصميم عصري بسيط.",
    features: ["نعل مريح", "خامة قابلة للتنفس", "مقاسات من 38 إلى 46"]
  },
  {
    id: 5, name: "عطر العود الفاخر", category: "عطور", price: 275, oldPrice: null,
    rating: 4.9, reviews: 77, image: "images/perfume.jpg",
    description: "عطر شرقي فاخر بمزيج من العود والعنبر والمسك بثبات يدوم طوال اليوم.",
    features: ["حجم 100 مل", "ثبات عالٍ", "مناسب للرجال والنساء"]
  },
  {
    id: 6, name: "دلّة قهوة نحاسية", category: "المنزل", price: 145, oldPrice: 175,
    rating: 4.7, reviews: 63, image: "images/dallah.jpg",
    description: "دلّة قهوة عربية أصيلة من النحاس المصقول تزيّن مجلسك وتحفظ الحرارة.",
    features: ["نحاس مصقول", "سعة 1 لتر", "صناعة يدوية"]
  },
  {
    id: 7, name: "مصباح مكتبي", category: "المنزل", price: 119, oldPrice: null,
    rating: 4.4, reviews: 41, image: "images/lamp.jpg",
    description: "مصباح مكتبي بإضاءة دافئة مريحة للعين وقاعدة خشبية ثابتة.",
    features: ["إضاءة LED موفّرة", "ذراع قابل للتعديل", "قاعدة خشبية"]
  },
  {
    id: 8, name: "حقيبة ظهر", category: "أزياء", price: 159, oldPrice: 199,
    rating: 4.6, reviews: 98, image: "images/backpack.jpg",
    description: "حقيبة ظهر عملية للجامعة والسفر بجيب مبطّن للحاسوب المحمول.",
    features: ["جيب لابتوب 15 بوصة", "قماش مقاوم للماء", "أحزمة مبطّنة"]
  },
  {
    id: 9, name: "مكبّر صوت محمول", category: "إلكترونيات", price: 179, oldPrice: 219,
    rating: 4.7, reviews: 142, image: "images/speaker.jpg",
    description: "مكبّر صوت بلوتوث صغير الحجم بصوت قوي وواضح، مناسب للرحلات والجلسات.",
    features: ["بلوتوث 5.3", "بطارية 12 ساعة", "مقاوم لرذاذ الماء"]
  },
  {
    id: 10, name: "شاحن متنقل", category: "إلكترونيات", price: 129, oldPrice: null,
    rating: 4.5, reviews: 187, image: "images/powerbank.jpg",
    description: "شاحن متنقل نحيف بسعة عالية يشحن جوالك أكثر من مرة أثناء التنقل.",
    features: ["سعة 10000 مللي أمبير", "شحن سريع USB-C", "كابل مدمج"]
  },
  {
    id: 11, name: "نظارة شمسية", category: "أزياء", price: 139, oldPrice: 169,
    rating: 4.6, reviews: 72, image: "images/sunglasses.jpg",
    description: "نظارة شمسية بإطار كلاسيكي وعدسات تحمي عينيك من أشعة الشمس.",
    features: ["حماية من الأشعة فوق البنفسجية", "إطار خفيف ومتين", "تأتي مع علبة حفظ"]
  },
  {
    id: 12, name: "محفظة جلدية", category: "أزياء", price: 95, oldPrice: null,
    rating: 4.8, reviews: 115, image: "images/wallet.jpg",
    description: "محفظة رجالية من الجلد الطبيعي بخياطة متقنة وتصميم نحيف يناسب الجيب.",
    features: ["جلد طبيعي", "8 فتحات للبطاقات", "جيب للعملات الورقية"]
  },
  {
    id: 13, name: "مبخرة نحاسية", category: "عطور", price: 165, oldPrice: 199,
    rating: 4.8, reviews: 58, image: "images/mabkhara.jpg",
    description: "مبخرة تقليدية من النحاس والخشب بنقوش هندسية تضفي أصالة على مجلسك.",
    features: ["نحاس منقوش", "قاعدة خشبية", "صناعة يدوية"]
  },
  {
    id: 14, name: "عطر المسك الأبيض", category: "عطور", price: 210, oldPrice: null,
    rating: 4.7, reviews: 93, image: "images/musk.jpg",
    description: "عطر ناعم برائحة المسك الأبيض والزهور، مناسب للاستخدام اليومي.",
    features: ["حجم 75 مل", "رائحة ناعمة وهادئة", "ثبات جيد"]
  },
  {
    id: 15, name: "طقم فناجين قهوة", category: "المنزل", price: 89, oldPrice: 110,
    rating: 4.6, reviews: 134, image: "images/cups.jpg",
    description: "طقم من ستة فناجين قهوة عربية من البورسلان بحافة ذهبية أنيقة.",
    features: ["6 فناجين", "بورسلان عالي الجودة", "حافة مذهّبة"]
  },
  {
    id: 16, name: "شمعة معطّرة", category: "المنزل", price: 65, oldPrice: null,
    rating: 4.5, reviews: 49, image: "images/candle.jpg",
    description: "شمعة معطّرة في وعاء زجاجي بغطاء خشبي تمنح الغرفة رائحة دافئة.",
    features: ["رائحة العنبر والفانيلا", "اشتعال حتى 40 ساعة", "غطاء خشبي"]
  },
  {
    id: 17, name: "لوحة مفاتيح ميكانيكية", category: "إلكترونيات", price: 229, oldPrice: 279,
    rating: 4.7, reviews: 84, image: "images/keyboard.jpg",
    description: "لوحة مفاتيح ميكانيكية لاسلكية بحجم مدمج وضغطات مريحة للكتابة والألعاب.",
    features: ["اتصال لاسلكي وبلوتوث", "مفاتيح ميكانيكية هادئة", "بطارية تدوم أسابيع"]
  },
  {
    id: 18, name: "فأرة لاسلكية", category: "إلكترونيات", price: 79, oldPrice: null,
    rating: 4.5, reviews: 156, image: "images/mouse.jpg",
    description: "فأرة لاسلكية بتصميم مريح لليد ونقرات صامتة، مناسبة للعمل والدراسة.",
    features: ["نقرات صامتة", "حساسية قابلة للتعديل", "تعمل على أغلب الأسطح"]
  },
  {
    id: 19, name: "سماعات أذن لاسلكية", category: "إلكترونيات", price: 199, oldPrice: 249,
    rating: 4.6, reviews: 203, image: "images/earbuds.jpg",
    description: "سماعات أذن صغيرة بصوت واضح وعلبة شحن تحملها في جيبك أينما ذهبت.",
    features: ["عزل للضوضاء", "علبة شحن محمولة", "مقاومة للعرق"]
  },
  {
    id: 20, name: "كاميرا رقمية", category: "إلكترونيات", price: 1899, oldPrice: 2199,
    rating: 4.8, reviews: 37, image: "images/camera.jpg",
    description: "كاميرا رقمية مدمجة بعدسة واضحة لتوثيق رحلاتك ولحظاتك بجودة عالية.",
    features: ["دقة 24 ميجابكسل", "تصوير فيديو 4K", "اتصال واي فاي"]
  },
  {
    id: 21, name: "جهاز لوحي", category: "إلكترونيات", price: 1299, oldPrice: null,
    rating: 4.7, reviews: 68, image: "images/tablet.jpg",
    description: "جهاز لوحي نحيف بشاشة واسعة وقلم للكتابة والرسم، مثالي للدراسة والترفيه.",
    features: ["شاشة 11 بوصة", "قلم مرفق", "ذاكرة 128 جيجابايت"]
  },
  {
    id: 22, name: "حاسوب محمول", category: "إلكترونيات", price: 3299, oldPrice: 3699,
    rating: 4.8, reviews: 52, image: "images/laptop.jpg",
    description: "حاسوب محمول خفيف الوزن بأداء سريع وبطارية تكفي يوماً دراسياً كاملاً.",
    features: ["شاشة 14 بوصة", "ذاكرة 16 جيجابايت", "تخزين 512 جيجابايت SSD"]
  },
  {
    id: 23, name: "ذراع ألعاب لاسلكي", category: "إلكترونيات", price: 189, oldPrice: 229,
    rating: 4.6, reviews: 119, image: "images/gamepad.jpg",
    description: "ذراع تحكم لاسلكي بقبضة مريحة واستجابة سريعة لساعات لعب طويلة.",
    features: ["اتصال بلوتوث", "اهتزاز تفاعلي", "بطارية 20 ساعة"]
  },
  {
    id: 24, name: "شاحن لاسلكي", category: "إلكترونيات", price: 99, oldPrice: null,
    rating: 4.4, reviews: 91, image: "images/charger.jpg",
    description: "قاعدة شحن لاسلكية أنيقة تشحن جوالك بمجرد وضعه عليها دون كابلات.",
    features: ["شحن سريع 15 واط", "سطح قماشي مانع للانزلاق", "حماية من الحرارة الزائدة"]
  }
];
