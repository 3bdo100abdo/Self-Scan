// بيانات الفئات والمنتجات
const appData = {
    categories: [
        {
            id: 1,
            name: "الخضروات والفاكهة",
            icon: "fas fa-carrot",
            products: [
                { id: 101, name: "تفاح فوجي مستورد 1 كجم", price: 25.00, oldPrice: 30.00, description: "تفاح فوجي طازج مستورد من أفضل المزارع، حلو المذاق ومقرمش", brand: "فوجي", weight: "1 كجم", image: "fas fa-apple-alt", badge: "عرض", nutrition: { calories: 52, carbs: 14, protein: 0.3, fat: 0.2 } },
                { id: 102, name: "موز أصفر ناضج 1 كجم", price: 18.00, description: "موز أصفر ناضج طازج، غني بالبوتاسيوم والطاقة", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 89, carbs: 23, protein: 1.1, fat: 0.3 } },
                { id: 103, name: "برتقال بلدي 1 كجم", price: 15.00, description: "برتقال بلدي حلو المذاق، غني بفيتامين سي", brand: "بلدي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 47, carbs: 12, protein: 0.9, fat: 0.1 } },
                { id: 104, name: "طماطم طازجة 1 كجم", price: 12.00, description: "طماطم طازجة محلية، مثالية للسلطات والطبخ", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 18, carbs: 3.9, protein: 0.9, fat: 0.2 } },
                { id: 105, name: "خيار أخضر طازج 1 كجم", price: 10.00, description: "خيار أخضر طازج مقرمش، مثالي للسلطات", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 15, carbs: 3.6, protein: 0.7, fat: 0.1 } },
                { id: 106, name: "جزر محلي طازج 1 كجم", price: 14.00, description: "جزر محلي طازج، غني بفيتامين أ", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 41, carbs: 10, protein: 0.9, fat: 0.2 } },
                { id: 107, name: "بطاطس بيضاء 1 كجم", price: 8.00, description: "بطاطس بيضاء طازجة، مثالية للقلي والسلق", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 77, carbs: 17, protein: 2, fat: 0.1 } },
                { id: 108, name: "بصل أحمر 1 كجم", price: 9.00, description: "بصل أحمر طازج، يضيف نكهة مميزة للأطباق", brand: "محلي", weight: "1 كجم", image: "fas fa-apple-alt", nutrition: { calories: 40, carbs: 9, protein: 1.1, fat: 0.1 } },
                { id: 109, name: "ثوم صيني 500 جم", price: 25.00, description: "ثوم صيني عالي الجودة، نكهة قوية", brand: "صيني", weight: "500 جم", image: "fas fa-apple-alt", nutrition: { calories: 149, carbs: 33, protein: 6.4, fat: 0.5 } },
                { id: 110, name: "فلفل ألوان 500 جم", price: 18.00, description: "فلفل ألوان طازج، أخضر وأحمر وأصفر", brand: "محلي", weight: "500 جم", image: "fas fa-apple-alt", nutrition: { calories: 31, carbs: 6, protein: 1, fat: 0.3 } },
                { id: 111, name: "خس روماني 1 حبة", price: 8.00, description: "خس روماني طازج، مثالي للسلطات", brand: "محلي", weight: "1 حبة", image: "fas fa-apple-alt", nutrition: { calories: 17, carbs: 3.3, protein: 1.2, fat: 0.3 } },
                { id: 112, name: "ليمون بلدي 500 جم", price: 12.00, description: "ليمون بلدي طازج، غني بفيتامين سي", brand: "بلدي", weight: "500 جم", image: "fas fa-apple-alt", nutrition: { calories: 29, carbs: 9, protein: 1.1, fat: 0.3 } }
            ]
        },
        {
            id: 2,
            name: "منتجات الألبان والبيض",
            icon: "fas fa-cheese",
            products: [
                { id: 201, name: "لبن زبادي كامل الدسم", price: 8.00, description: "لبن زبادي طبيعي كامل الدسم، غني بالبروتين", brand: "جولد", weight: "500 جم", image: "fas fa-cheese", nutrition: { calories: 61, carbs: 4.7, protein: 3.5, fat: 3.3 } },
                { id: 202, name: "جبنة شيدر 200 جم", price: 25.00, description: "جبنة شيدر صفراء، نكهة قوية ومميزة", brand: "بريطانية", weight: "200 جم", image: "fas fa-cheese", nutrition: { calories: 404, carbs: 1.3, protein: 25, fat: 33 } },
                { id: 203, name: "حليب كامل الدسم 1 لتر", price: 15.00, description: "حليب طازج معقم كامل الدسم، غني بالكالسيوم", brand: "جولد", weight: "1 لتر", image: "fas fa-cheese", nutrition: { calories: 61, carbs: 4.8, protein: 3.2, fat: 3.3 } },
                { id: 204, name: "زبدة طازجة 250 جم", price: 30.00, description: "زبدة طازجة، مثالية للخبز والطبخ", brand: "نستله", weight: "250 جم", image: "fas fa-cheese", nutrition: { calories: 717, carbs: 0.1, protein: 0.9, fat: 81 } },
                { id: 205, name: "بيض مائدة طازج 12 حبة", price: 22.00, description: "بيض مائدة طازج، غني بالبروتين", brand: "البلاد", weight: "12 حبة", image: "fas fa-egg", nutrition: { calories: 155, carbs: 1.1, protein: 13, fat: 11 } },
                { id: 206, name: "قشطة طازجة 200 جم", price: 18.00, description: "قشطة طازجة، نكهة كريمية لذيذة", brand: "جولد", weight: "200 جم", image: "fas fa-cheese", nutrition: { calories: 342, carbs: 4.1, protein: 7.9, fat: 34 } },
                { id: 207, name: "جبنة فيتا 200 جم", price: 28.00, description: "جبنة فيتا بيضاء، مالحة ومنعشة", brand: "يونانية", weight: "200 جم", image: "fas fa-cheese", nutrition: { calories: 264, carbs: 4.1, protein: 14, fat: 21 } },
                { id: 208, name: "لبنة بلدية 200 جم", price: 12.00, description: "لبنة بلدية، نكهة تقليدية لذيذة", brand: "محلي", weight: "200 جم", image: "fas fa-cheese", nutrition: { calories: 203, carbs: 4.1, protein: 11, fat: 16 } },
                { id: 209, name: "جبنة موتزاريلا 200 جم", price: 32.00, description: "جبنة موتزاريلا، مثالية للبيتزا", brand: "إيطالية", weight: "200 جم", image: "fas fa-cheese", nutrition: { calories: 280, carbs: 3.1, protein: 28, fat: 17 } },
                { id: 210, name: "زبادي بالفواكه 150 جم", price: 6.00, description: "زبادي بالفواكه، نكهات متنوعة", brand: "جولد", weight: "150 جم", image: "fas fa-cheese", nutrition: { calories: 120, carbs: 20, protein: 4, fat: 2.5 } },
                { id: 211, name: "حليب منكه بالشوكولاتة 1 لتر", price: 18.00, description: "حليب منكه بالشوكولاتة، لذيذ ومنعش", brand: "نستله", weight: "1 لتر", image: "fas fa-cheese", nutrition: { calories: 85, carbs: 12, protein: 3.5, fat: 2.5 } },
                { id: 212, name: "جبنة ريكفورد 150 جم", price: 45.00, description: "جبنة ريكفورد، نكهة قوية ومميزة", brand: "فرنسية", weight: "150 جم", image: "fas fa-cheese", nutrition: { calories: 369, carbs: 2.3, protein: 21, fat: 31 } }
            ]
        },
        {
            id: 3,
            name: "اللحوم والدواجن",
            icon: "fas fa-drumstick-bite",
            products: [
                { id: 301, name: "لحم بتلو طازج 1 كجم", price: 180.00, description: "لحم بتلو طازج، عالي الجودة", brand: "محلي", weight: "1 كجم", image: "fas fa-drumstick-bite", nutrition: { calories: 250, carbs: 0, protein: 26, fat: 15 } },
                { id: 302, name: "فراخ كاملة طازجة 1 كجم", price: 45.00, description: "فراخ طازجة، من أفضل المزارع", brand: "الوطن", weight: "1 كجم", image: "fas fa-drumstick-bite", nutrition: { calories: 239, carbs: 0, protein: 27, fat: 14 } },
                { id: 303, name: "كبدة طازجة 500 جم", price: 60.00, description: "كبدة طازجة، غنية بالحديد", brand: "محلي", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 135, carbs: 1.1, protein: 20, fat: 5 } },
                { id: 304, name: "لحم مفروم طازج 500 جم", price: 90.00, description: "لحم مفروم طازج، مثالي للبرجر والكفتة", brand: "محلي", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 254, carbs: 0, protein: 26, fat: 16 } },
                { id: 305, name: "سجق بلدي 500 جم", price: 55.00, description: "سجق بلدي، نكهة مدخنة لذيذة", brand: "محلي", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 301, carbs: 1.9, protein: 18, fat: 25 } },
                { id: 306, name: "برجر لحم 500 جم", price: 65.00, description: "برجر لحم، جاهز للشوي", brand: "الوطن", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 295, carbs: 2.1, protein: 20, fat: 23 } },
                { id: 307, name: "أرانب طازجة 1 كجم", price: 70.00, description: "أرانب طازجة، لحم صحي قليل الدهون", brand: "محلي", weight: "1 كجم", image: "fas fa-drumstick-bite", nutrition: { calories: 173, carbs: 0, protein: 33, fat: 3.5 } },
                { id: 308, name: "كفتة لحم 500 جم", price: 75.00, description: "كفتة لحم، مخلوطة بالبصل والتوابل", brand: "محلي", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 285, carbs: 3.2, protein: 22, fat: 21 } },
                { id: 309, name: "صدور دجاج 1 كجم", price: 60.00, description: "صدور دجاج، لحم صحي قليل الدهون", brand: "الوطن", weight: "1 كجم", image: "fas fa-drumstick-bite", nutrition: { calories: 165, carbs: 0, protein: 31, fat: 3.6 } },
                { id: 310, name: "لحم ضأن 1 كجم", price: 220.00, description: "لحم ضأن طازج، نكهة مميزة", brand: "محلي", weight: "1 كجم", image: "fas fa-drumstick-bite", nutrition: { calories: 294, carbs: 0, protein: 25, fat: 21 } },
                { id: 311, name: "نقانق 500 جم", price: 50.00, description: "نقانق، مثالية للشوي والإفطار", brand: "الوطن", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 290, carbs: 2.5, protein: 16, fat: 24 } },
                { id: 312, name: "لحم بقري مشوي 500 جم", price: 120.00, description: "لحم بقري مشوي، جاهز للتسخين", brand: "محلي", weight: "500 جم", image: "fas fa-drumstick-bite", nutrition: { calories: 275, carbs: 0, protein: 28, fat: 17 } }
            ]
        },
        {
            id: 4,
            name: "المخبوزات والمعجنات",
            icon: "fas fa-bread-slice",
            products: [
                { id: 401, name: "خبز توست طري 400 جم", price: 12.00, description: "خبز توست طري، مثالي للإفطار", brand: "سناء", weight: "400 جم", image: "fas fa-bread-slice", nutrition: { calories: 265, carbs: 49, protein: 9, fat: 3.2 } },
                { id: 402, name: "كرواسون بالزبدة 6 حبات", price: 25.00, description: "كرواسون بالزبدة، طري ومقرمش", brand: "فرنسية", weight: "6 حبات", image: "fas fa-bread-slice", nutrition: { calories: 406, carbs: 45, protein: 8, fat: 21 } },
                { id: 403, name: "خبز بلدي طازج 10 رغيف", price: 8.00, description: "خبز بلدي طازج، من الفرن مباشرة", brand: "محلي", weight: "10 رغيف", image: "fas fa-bread-slice", nutrition: { calories: 265, carbs: 49, protein: 9, fat: 3.2 } },
                { id: 404, name: "كيك الشوكولاتة الطري", price: 35.00, description: "كيك شوكولاتة طري، غني بالنكهة", brand: "دولتشي", weight: "500 جم", image: "fas fa-birthday-cake", nutrition: { calories: 370, carbs: 55, protein: 5, fat: 15 } },
                { id: 405, name: "دونات محلاة 6 حبات", price: 30.00, description: "دونات محلاة، مغطاة بالشوكولاتة", brand: "دونات تايم", weight: "6 حبات", image: "fas fa-bread-slice", nutrition: { calories: 452, carbs: 51, protein: 5.3, fat: 25 } },
                { id: 406, name: "بسكويت شاي 400 جم", price: 18.00, description: "بسكويت شاي، مقرمش ولذيذ", brand: "ماري", weight: "400 جم", image: "fas fa-cookie", nutrition: { calories: 480, carbs: 70, protein: 6, fat: 20 } },
                { id: 407, name: "فطيرة تفاح محلاة", price: 22.00, description: "فطيرة تفاح محلاة، حشوة فواكه طازجة", brand: "دولتشي", weight: "400 جم", image: "fas fa-pie-chart", nutrition: { calories: 265, carbs: 37, protein: 2.4, fat: 12 } },
                { id: 408, name: "خبز برجر طري 6 حبات", price: 15.00, description: "خبز برجر طري، مثالي للبرجر", brand: "سناء", weight: "6 حبات", image: "fas fa-bread-slice", nutrition: { calories: 283, carbs: 49, protein: 9.2, fat: 4.4 } },
                { id: 409, name: "كعك بالتمر 500 جم", price: 40.00, description: "كعك بالتمر، حلويات تقليدية", brand: "محلي", weight: "500 جم", image: "fas fa-bread-slice", nutrition: { calories: 350, carbs: 65, protein: 5, fat: 8 } },
                { id: 410, name: "خبز صاج 5 رغيف", price: 10.00, description: "خبز صاج، رقيق وطري", brand: "محلي", weight: "5 رغيف", image: "fas fa-bread-slice", nutrition: { calories: 265, carbs: 49, protein: 9, fat: 3.2 } },
                { id: 411, name: "كيك الجبن 400 جم", price: 45.00, description: "كيك الجبن، كريمي ولذيذ", brand: "دولتشي", weight: "400 جم", image: "fas fa-birthday-cake", nutrition: { calories: 321, carbs: 25, protein: 5.5, fat: 23 } },
                { id: 412, name: "معمول بالتمر 500 جم", price: 50.00, description: "معمول بالتمر، حلويات عربية تقليدية", brand: "محلي", weight: "500 جم", image: "fas fa-bread-slice", nutrition: { calories: 420, carbs: 60, protein: 6, fat: 18 } }
            ]
        },
        {
            id: 5,
            name: "مشروبات غازية ومياه",
            icon: "fas fa-wine-bottle",
            products: [
                { id: 501, name: "مياه معدنية طبيعية 1.5 لتر", price: 5.00, description: "مياه معدنية طبيعية، نقية ومنعشة", brand: "باربي", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 0, carbs: 0, protein: 0, fat: 0 } },
                { id: 502, name: "بيبسي كولا 1.5 لتر", price: 12.00, description: "بيبسي كولا، مشروب غازي منعش", brand: "بيبسي", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 41, carbs: 11, protein: 0, fat: 0 } },
                { id: 503, name: "سفن أب 1.5 لتر", price: 12.00, description: "سفن أب، مشروب غازي بنكهة الليمون", brand: "سفن أب", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 41, carbs: 11, protein: 0, fat: 0 } },
                { id: 504, name: "ميرندا برتقال 1.5 لتر", price: 12.00, description: "ميرندا برتقال، مشروب غازي بنكهة البرتقال", brand: "بيبسي", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 43, carbs: 11, protein: 0, fat: 0 } },
                { id: 505, name: "ريد بول مشروب طاقة 250 مل", price: 25.00, description: "ريد بول، مشروب طاقة منعش", brand: "ريد بول", weight: "250 مل", image: "fas fa-wine-bottle", nutrition: { calories: 45, carbs: 11, protein: 0, fat: 0 } },
                { id: 506, name: "مشروب غازي برتقال 1.5 لتر", price: 10.00, description: "مشروب غازي بنكهة البرتقال، منعش ولذيذ", brand: "فانتا", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 43, carbs: 11, protein: 0, fat: 0 } },
                { id: 507, name: "مشروب غازي ليمون 1.5 لتر", price: 10.00, description: "مشروب غازي بنكهة الليمون، منعش ولذيذ", brand: "سبرايت", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 40, carbs: 10, protein: 0, fat: 0 } },
                { id: 508, name: "مياه غازية 1 لتر", price: 8.00, description: "مياه غازية، فوارة ومنعشة", brand: "بيرييه", weight: "1 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 0, carbs: 0, protein: 0, fat: 0 } },
                { id: 509, name: "كوكا كولا زيرو 1.5 لتر", price: 12.00, description: "كوكا كولا زيرو، خالية من السكر", brand: "كوكا كولا", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 0, carbs: 0, protein: 0, fat: 0 } },
                { id: 510, name: "مشروب غازي عنب 1.5 لتر", price: 10.00, description: "مشروب غازي بنكهة العنب، منعش ولذيذ", brand: "فانتا", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 45, carbs: 11, protein: 0, fat: 0 } },
                { id: 511, name: "مشروب غازي فراولة 1.5 لتر", price: 10.00, description: "مشروب غازي بنكهة الفراولة، منعش ولذيذ", brand: "ميرندا", weight: "1.5 لتر", image: "fas fa-wine-bottle", nutrition: { calories: 44, carbs: 11, protein: 0, fat: 0 } },
                { id: 512, name: "مشروب طاقة بور هورس 250 مل", price: 20.00, description: "بور هورس، مشروب طاقة منعش", brand: "بور هورس", weight: "250 مل", image: "fas fa-wine-bottle", nutrition: { calories: 47, carbs: 12, protein: 0, fat: 0 } }
            ]
        }
    ],
    
    // بيانات إضافية للفئات الأخرى
    otherCategories: [
        { id: 6, name: "الأسماك والمأكولات البحرية", icon: "fas fa-fish" },
        { id: 7, name: "المعلبات والصلصات", icon: "fas fa-cube" },
        { id: 8, name: "عصائر ومشروبات طبيعية", icon: "fas fa-glass-whiskey" },
        { id: 9, name: "مكونات الطبخ", icon: "fas fa-mortar-pestle" },
        { id: 10, name: "منتجات الأطفال", icon: "fas fa-baby" },
        { id: 11, name: "السكاكر والشوكولاتة", icon: "fas fa-candy-cane" },
        { id: 12, name: "الشاي والقهوة", icon: "fas fa-coffee" },
        { id: 13, name: "الوجبات الجاهزة", icon: "fas fa-utensils" },
        { id: 14, name: "منتجات التنظيف", icon: "fas fa-pump-soap" },
        { id: 15, name: "العناية الشخصية", icon: "fas fa-soap" },
        { id: 16, name: "الأطعمة الصحية", icon: "fas fa-leaf" },
        { id: 17, name: "الأرز والبقوليات", icon: "fas fa-seedling" },
        { id: 18, name: "الوجبات السريعة", icon: "fas fa-hamburger" },
        { id: 19, name: "الأغذية المجمدة", icon: "fas fa-snowflake" },
        { id: 20, name: "أغذية الحيوانات", icon: "fas fa-paw" },
        { id: 21, name: "أدوات المطبخ", icon: "fas fa-utensil-spoon" },
        { id: 22, name: "الأدوات المكتبية", icon: "fas fa-pencil-alt" }
    ],
    
    // بيانات العروض
    offers: [
        { id: 1, title: "خصم 20% على منتجات الألبان", description: "عرض ساري حتى نهاية الشهر", code: "A111" },
        { id: 2, title: "خصم 15% على الخضروات والفاكهة", description: "عرض لمدة أسبوع فقط", code: "B222" },
        { id: 3, title: "شراء 2 واحصل على 1 مجاناً", description: "على منتجات العصائر", code: "C333" }
    ],
    
    // بيانات المتاجر
    stores: [
        { id: 1, name: "سوبر ماركت المدينة", distance: "1.5 كم", hours: "مفتوح حتى 11 مساءً", rating: 4.5 },
        { id: 2, name: "هايبر ماركت التوفير", distance: "2.3 كم", hours: "مفتوح 24 ساعة", rating: 4.2 },
        { id: 3, name: "سوق الخضار المركزي", distance: "0.8 كم", hours: "مفتوح حتى 10 مساءً", rating: 4.7 }
    ]
};

// توليد منتجات عشوائية للفئات الأخرى
function generateProductsForCategory(categoryId, count = 12) {
    const products = [];
    const basePrice = Math.floor(Math.random() * 50) + 10;
    
    for (let i = 1; i <= count; i++) {
        const hasOffer = Math.random() > 0.7;
        const oldPrice = hasOffer ? basePrice + (i * 5) + 10 : null;
        
        products.push({
            id: categoryId * 100 + i,
            name: `منتج ${categoryId}-${i}`,
            price: basePrice + (i * 5),
            oldPrice: oldPrice,
            description: `وصف المنتج ${categoryId}-${i}. هذا المنتج عالي الجودة ومن أفضل الأنواع المتاحة في السوق.`,
            brand: "علامة تجارية",
            weight: `${Math.floor(Math.random() * 1000) + 100} جم`,
            image: "fas fa-box",
            badge: hasOffer ? "عرض" : null,
            nutrition: { 
                calories: Math.floor(Math.random() * 500) + 50, 
                carbs: Math.floor(Math.random() * 50) + 5, 
                protein: Math.floor(Math.random() * 30) + 2, 
                fat: Math.floor(Math.random() * 20) + 1 
            }
        });
    }
    
    return products;
}

// دالة للحصول على جميع الفئات
function getAllCategories() {
    const allCategories = [...appData.categories];
    
    appData.otherCategories.forEach(category => {
        allCategories.push({
            ...category,
            products: generateProductsForCategory(category.id)
        });
    });
    
    return allCategories;
}

// دالة للحصول على فئة معينة
function getCategoryById(id) {
    const allCategories = getAllCategories();
    return allCategories.find(cat => cat.id === parseInt(id));
}

// دالة للحصول على العروض
function getOffers() {
    return appData.offers;
}

// دالة للحصول على المتاجر
function getStores() {
    return appData.stores;
}
