// حالة التطبيق
const appState = {
    currentScreen: 'splash-screen',
    cart: [],
    currentCategory: null,
    currentProduct: null,
    user: null,
    selectedPaymentMethod: null,
    discountApplied: false,
    discountAmount: 0,
    settings: {
        voiceMode: false,
        highContrast: false,
        largeText: false
    }
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    renderHomeCategories();
    renderOffers();
    renderStores();
});

// تهيئة التطبيق
function initializeApp() {
    // تحميل الإعدادات من localStorage إن وجدت
    const savedSettings = localStorage.getItem('selfScanSettings');
    if (savedSettings) {
        appState.settings = { ...appState.settings, ...JSON.parse(savedSettings) };
        applySettings();
    }
    
    // تحميل السلة من localStorage إن وجدت
    const savedCart = localStorage.getItem('selfScanCart');
    if (savedCart) {
        appState.cart = JSON.parse(savedCart);
        updateCartUI();
    }
    
    // تحميل المستخدم من localStorage إن وجد
    const savedUser = localStorage.getItem('selfScanUser');
    if (savedUser) {
        appState.user = JSON.parse(savedUser);
        document.getElementById('user-name').textContent = appState.user.name;
        document.getElementById('user-email').textContent = appState.user.email;
    }
}

// تطبيق الإعدادات
function applySettings() {
    const body = document.body;
    
    if (appState.settings.highContrast) {
        body.classList.add('high-contrast');
    } else {
        body.classList.remove('high-contrast');
    }
    
    if (appState.settings.largeText) {
        body.classList.add('large-text');
    } else {
        body.classList.remove('large-text');
    }
    
    // حفظ الإعدادات
    localStorage.setItem('selfScanSettings', JSON.stringify(appState.settings));
}

// إعداد المستمعين للأحداث
function setupEventListeners() {
    // أزرار التنقل
    document.getElementById('start-btn').addEventListener('click', function() {
        showScreen('login-screen');
    });
    
    document.getElementById('login-btn').addEventListener('click', function() {
        // محاكاة تسجيل الدخول
        const phone = document.getElementById('phone').value;
        if (phone) {
            appState.user = { name: "محمد أحمد", email: "mohamed@example.com", phone: phone };
            localStorage.setItem('selfScanUser', JSON.stringify(appState.user));
            document.getElementById('user-name').textContent = appState.user.name;
            document.getElementById('user-email').textContent = appState.user.email;
            showScreen('home-screen');
            updateNav('home-screen');
        } else {
            alert('يرجى إدخال رقم الهاتف');
        }
    });
    
    document.getElementById('google-login').addEventListener('click', function() {
        // محاكاة تسجيل الدخول بـ Google
        appState.user = { name: "أحمد محمد", email: "ahmed@example.com" };
        localStorage.setItem('selfScanUser', JSON.stringify(appState.user));
        document.getElementById('user-name').textContent = appState.user.name;
        document.getElementById('user-email').textContent = appState.user.email;
        showScreen('home-screen');
        updateNav('home-screen');
    });
    
    // التنقل السفلي
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const screenId = this.getAttribute('data-screen');
            if (screenId) {
                showScreen(screenId);
                updateNav(screenId);
                
                if (screenId === 'categories-screen') {
                    renderCategories();
                } else if (screenId === 'cart-screen') {
                    renderCart();
                } else if (screenId === 'profile-screen') {
                    renderPreviousOrders();
                }
            }
        });
    });
    
    // أزرار الرأس
    document.getElementById('menu-btn').addEventListener('click', function() {
        alert('قائمة التطبيق');
    });
    
    document.getElementById('notifications-btn').addEventListener('click', function() {
        alert('الإشعارات');
    });
    
    document.getElementById('profile-btn').addEventListener('click', function() {
        showScreen('profile-screen');
        updateNav('profile-screen');
        renderPreviousOrders();
    });
    
    // شاشة المنتج
    document.getElementById('add-to-cart-btn').addEventListener('click', function() {
        if (appState.currentProduct) {
            addToCart(appState.currentProduct);
            alert('تمت إضافة المنتج إلى السلة');
        }
    });
    
    document.getElementById('buy-now-btn').addEventListener('click', function() {
        if (appState.currentProduct) {
            addToCart(appState.currentProduct);
            showScreen('cart-screen');
            renderCart();
            updateNav('cart-screen');
        }
    });
    
    document.getElementById('voice-read-btn').addEventListener('click', function() {
        if (appState.settings.voiceMode && appState.currentProduct) {
            speakProductDetails(appState.currentProduct);
        } else {
            alert('تفعيل الوضع الصوتي من الإعدادات أولاً');
        }
    });
    
    // شاشة السلة
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (appState.cart.length > 0) {
            showScreen('code-screen');
        } else {
            alert('السلة فارغة');
        }
    });
    
    // شاشة الكود
    document.getElementById('apply-code-btn').addEventListener('click', function() {
        const code = document.getElementById('discount-code').value.toUpperCase();
        const message = document.getElementById('code-message');
        
        if (code === 'A111') {
            appState.discountApplied = true;
            appState.discountAmount = calculateCartTotal() * 0.1; // خصم 10%
            message.textContent = 'تم تطبيق الكود بنجاح! خصم 10% على طلبك';
            message.className = 'code-success';
            message.style.display = 'block';
            
            // تحديث واجهة الدفع
            updatePaymentSummary();
        } else {
            message.textContent = 'كود غير صحيح، يرجى المحاولة مرة أخرى';
            message.className = 'code-error';
            message.style.display = 'block';
        }
    });
    
    document.getElementById('skip-code-btn').addEventListener('click', function() {
        appState.discountApplied = false;
        appState.discountAmount = 0;
        showScreen('payment-screen');
        updatePaymentSummary();
    });
    
    // شاشة الدفع
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function() {
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('selected');
            });
            this.classList.add('selected');
            appState.selectedPaymentMethod = this.getAttribute('data-method');
        });
    });
    
    document.getElementById('confirm-payment').addEventListener('click', function() {
        if (!appState.selectedPaymentMethod) {
            alert('يرجى اختيار طريقة الدفع');
            return;
        }
        
        const total = calculateFinalTotal();
        document.getElementById('confirmation-amount').textContent = ${total.toFixed(2)} جنيه;
        document.getElementById('confirmation-method').textContent = getPaymentMethodName(appState.selectedPaymentMethod);
        showScreen('confirmation-screen');
        
        // حفظ الطلب
        saveOrder();
        
        // تفريغ السلة بعد الدفع
        appState.cart = [];
        localStorage.setItem('selfScanCart', JSON.stringify(appState.cart));
        updateCartUI();
        
        // إعادة تعيين الخصم
        appState.discountApplied = false;
        appState.discountAmount = 0;
    });
    
    // شاشة التأكيد
    document.getElementById('back-to-home-btn').addEventListener('click', function() {
        showScreen('home-screen');
        updateNav('home-screen');
    });
    
    document.getElementById('download-receipt').addEventListener('click', function() {
        alert('جارٍ تحميل الإيصال...');
    });
    
    document.getElementById('share-receipt').addEventListener('click', function() {
        alert('جارٍ مشاركة الإيصال...');
    });
    
    // شاشة الملف الشخصي
    document.getElementById('voice-mode').addEventListener('change', function() {
        appState.settings.voiceMode = this.checked;
        applySettings();
    });
    
    document.getElementById('high-contrast').addEventListener('change', function() {
        appState.settings.highContrast = this.checked;
        applySettings();
    });
    
    document.getElementById('large-text').addEventListener('change', function() {
        appState.settings.largeText = this.checked;
        applySettings();
    });
    
    document.getElementById('logout-btn').addEventListener('click', function() {
        appState.user = null;
        localStorage.removeItem('selfScanUser');
        showScreen('login-screen');
    });
    
    // تهيئة حالات التبديل
    document.getElementById('voice-mode').checked = appState.settings.voiceMode;
    document.getElementById('high-contrast').checked = appState.settings.highContrast;
    document.getElementById('large-text').checked = appState.settings.largeText;
}

// عرض شاشة معينة
function showScreen(screenId) {
    // إخفاء جميع الشاشات
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // عرض الشاشة المطلوبة
    document.getElementById(screenId).classList.add('active');
    appState.currentScreen = screenId;
    
    // تحديث عنوان الشاشة
    updateScreenTitle(screenId);
}

// تحديث عنوان الشاشة
function updateScreenTitle(screenId) {
    const titles = {
        'splash-screen': 'Self Scan',
        'login-screen': 'تسجيل الدخول',
        'home-screen': 'Self Scan',
        'categories-screen': 'الفئات',
        'products-screen': 'المنتجات',
        'product-detail-screen': 'تفاصيل المنتج',
        'cart-screen': 'سلة التسوق',
        'code-screen': 'كود الخصم',
        'payment-screen': 'الدفع',
        'confirmation-screen': 'تأكيد',
        'profile-screen': 'حسابي'
    };
    
    document.getElementById('screen-title').textContent = titles[screenId] || 'Self Scan';
}

// تحديث التنقل السفلي
function updateNav(screenId) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNav = document.querySelector(.nav-item[data-screen="${screenId}"]);
    if (activeNav) {
        activeNav.classList.add('active');
    }
}

// عرض الفئات في الصفحة الرئيسية
function renderHomeCategories() {
    const container = document.getElementById('home-categories');
    const categories = getAllCategories().slice(0, 6);
    
    container.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.id}">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <div>${category.name}</div>
        </div>
    `).join('');
    
    // إضافة مستمعي الأحداث للفئات في الصفحة الرئيسية
    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const categoryId = this.getAttribute('data-category');
            showCategoryProducts(categoryId);
        });
    });
}

// عرض العروض في الصفحة الرئيسية
function renderOffers() {
    const container = document.querySelector('.offers-container');
    const offers = getOffers();
    
    container.innerHTML = offers.map(offer => `
        <div class="offer-card">
            <h4>${offer.title}</h4>
            <p>${offer.description}</p>
            <small>الكود: ${offer.code}</small>
        </div>
    `).join('');
}

// عرض المتاجر في الصفحة الرئيسية
function renderStores() {
    const container = document.querySelector('.stores-container');
    const stores = getStores();
    
    container.innerHTML = stores.map(store => `
        <div class="store-card" data-store="${store.id}">
            <h4>${store.name}</h4>
            <p>${store.distance} - ${store.hours}</p>
            <div class="store-rating">
                ${renderStars(store.rating)}
                <span>(${store.rating})</span>
            </div>
            <button class="btn btn-accent" style="margin-top: 10px; padding: 8px 15px;">اختر هذا المتجر</button>
        </div>
    `).join('');
    
    // إضافة مستمعي الأحداث للمتاجر
    container.querySelectorAll('.store-card button').forEach(button => {
        button.addEventListener('click', function() {
            const storeId = this.parentElement.getAttribute('data-store');
            const store = getStores().find(s => s.id === parseInt(storeId));
            alert(تم اختيار ${store.name});
            showScreen('categories-screen');
            renderCategories();
            updateNav('categories-screen');
        });
    });
}

// عرض النجوم للتقييم
function renderStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star" style="color: #f0ad4e;"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt" style="color: #f0ad4e;"></i>';
    }
    
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star" style="color: #f0ad4e;"></i>';
    }
    
    return stars;
}

// عرض جميع الفئات
function renderCategories() {
    const container = document.getElementById('categories-container');
    const categories = getAllCategories();
    
    container.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.id}">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <div>${category.name}</div>
        </div>
    `).join('');
    
    // إضافة مستمعي الأحداث للفئات
    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const categoryId = this.getAttribute('data-category');
            showCategoryProducts(categoryId);
        });
    });
}

// عرض منتجات الفئة
function showCategoryProducts(categoryId) {
    const category = getCategoryById(categoryId);
    if (!category) return;
    
    appState.currentCategory = category;
    document.getElementById('category-name').textContent = category.name;
    
    const container = document.getElementById('products-container');
    container.innerHTML = category.products.map(product => `
        <div class="product-card" data-product="${product.id}">
            <div class="product-image">
                ${product.badge ? <div class="product-badge">${product.badge}</div> : ''}
                <i class="${product.image}"></i>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">
                    ${product.oldPrice ? <span class="product-old-price">${product.oldPrice.toFixed(2)} جنيه</span> : ''}
                    ${product.price.toFixed(2)} جنيه
                </div>
            </div>
        </div>
    `).join('');
    
    // إضافة مستمعي الأحداث للمنتجات
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            showProductDetails(productId);
        });
    });
    
    showScreen('products-screen');
}

// عرض تفاصيل المنتج
function showProductDetails(productId) {
    if (!appState.currentCategory) return;
    
    const product = appState.currentCategory.products.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    appState.currentProduct = product;
    
    document.getElementById('detail-product-name').textContent = product.name;
    document.getElementById('detail-product-price').textContent = ${product.price.toFixed(2)} جنيه;
    document.getElementById('detail-product-brand').textContent = product.brand;
    document.getElementById('detail-product-weight').textContent = product.weight;
    document.getElementById('detail-product-description').textContent = product.description;
    
    // عرض المعلومات الغذائية
    const nutritionHtml = `
        <h4>المعلومات الغذائية (لكل 100 جم)</h4>
        <div class="nutrition-item">
            <span>السعرات الحرارية</span>
            <span>${product.nutrition.calories} سعرة</span>
        </div>
        <div class="nutrition-item">
            <span>الكربوهيدرات</span>
            <span>${product.nutrition.carbs} جم</span>
        </div>
        <div class="nutrition-item">
            <span>البروتين</span>
            <span>${product.nutrition.protein} جم</span>
        </div>
        <div class="nutrition-item">
            <span>الدهون</span>
            <span>${product.nutrition.fat} جم</span>
        </div>
    `;
    document.getElementById('detail-nutrition').innerHTML = nutritionHtml;
    
    showScreen('product-detail-screen');
}

// إضافة منتج إلى السلة
function addToCart(product, quantity = 1) {
    const existingItem = appState.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        appState.cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    // حفظ السلة في localStorage
    localStorage.setItem('selfScanCart', JSON.stringify(appState.cart));
    
    // تحديث واجهة السلة
    updateCartUI();
}

// تحديث واجهة السلة
function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = appState.cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// عرض محتويات السلة
function renderCart() {
    const container = document.getElementById('cart-items');
    
    if (appState.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>سلة التسوق فارغة</p>
            </div>
        `;
    } else {
        container.innerHTML = appState.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="${item.image}"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)} جنيه</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">إزالة</button>
                </div>
            </div>
        `).join('');
        
        // إضافة مستمعي الأحداث للكمية والإزالة
        container.querySelectorAll('.increase').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                updateCartItemQuantity(productId, 1);
            });
        });
        
        container.querySelectorAll('.decrease').forEach(btn => {
            btn.addEventListener('click', fu
