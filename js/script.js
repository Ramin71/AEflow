// داده‌های نمونه با ۱۰ کارت
const sampleApps = [
            {
                id: 1,
                name: "نرم‌افزار مدیریت پروژه هوشمند",
                description: "ابزار قدرتمند برای مدیریت و پیگیری پیشرفت پروژه‌های تیمی با قابلیت‌های پیشرفته هوش مصنوعی.",
                price: "۱,۲۰۰,۰۰۰",
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "business",
                features: ["مدیریت کارها و وظایف", "پیگیری پیشرفت پروژه", "همکاری تیمی آنلاین", "گزارش‌گیری پیشرفته", "پشتیبانی از چندین پروژه"],
                pdfUrl: "https://example.com/project-management.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 2,
                name: "ویرایشگر عکس مبتنی بر هوش مصنوعی",
                description: "ویرایش و بهبود تصاویر با ابزارهای پیشرفته و فیلترهای زیبا برای عکاسان حرفه‌ای.",
                price: "۸۵۰,۰۰۰",
                image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "graphic",
                features: ["ابزارهای ویرایش پیشرفته", "فیلترهای زیبا و متنوع", "پشتیبانی از فرمت‌های مختلف", "کار با لایه‌ها", "ابزارهای روتوش حرفه‌ای"],
                pdfUrl: "https://example.com/photo-editor.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 3,
                name: "نرم‌افزار حسابداری هوشمند",
                description: "سیستم جامع حسابداری برای کسب و کارهای کوچک و متوسط با گزارش‌های تحلیلی.",
                price: "۱,۵۰۰,۰۰۰",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "business",
                features: ["مدیریت حساب‌ها و تراکنش‌ها", "گزارش‌های مالی تحلیلی", "پشتیبانی از صورتحساب‌ها", "مدیریت موجودی کالا", "پشتیبانی از مالیات و عوارض"],
                pdfUrl: "https://example.com/accounting-software.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 4,
                name: "چارتباشی هوشمند",
                description: "تحلیل و بصری‌سازی داده‌ها با نمودارهای تعاملی و گزارش‌های هوشمند مبتنی بر هوش مصنوعی.",
                price: "۱,۸۰۰,０００",
                image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "ai",
                features: ["تحلیل داده‌های پیچیده", "نمودارهای تعاملی", "گزارش‌های هوشمند", "پشتیبانی از داده‌های بزرگ", "پیش‌بینی روندها"],
                pdfUrl: "https://example.com/dashboard-ai.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 5,
                name: "سیستم مدیریت محتوای هوشمند",
                description: "مدیریت و انتشار محتوای وبسایت با رابط کاربری ساده و امکانات پیشرفته هوش مصنوعی.",
                price: "۱,۱۰０,۰۰۰",
                image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "development",
                features: ["مدیریت محتوای هوشمند", "پیشنهاد محتوای خودکار", "بهینه‌سازی سئو", "پشتیبانی چندزبانه", "آنالیز رفتار کاربران"],
                pdfUrl: "https://example.com/cms-guide.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 6,
                name: "نرم‌افزار تشخیص چهره",
                description: "سیستم پیشرفته تشخیص چهره با دقت بالا برای امنیت و احراز هویت.",
                price: "۲,５００,۰۰۰",
                image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "ai",
                features: ["تشخیص چهره با دقت بالا", "احراز هویت بیومتریک", "پشتیبانی از پایگاه داده بزرگ", "آنالیز احساسات", "امنیت پیشرفته"],
                pdfUrl: "https://example.com/face-recognition.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 7,
                name: "پلتفرم آموزش آنلاین",
                description: "سیستم جامع آموزش آنلاین با قابلیت‌های پیشرفته برای مدارس و دانشگاه‌ها.",
                price: "１,７００,０００",
                image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "education",
                features: ["کلاس‌های آنلاین زنده", "مدیریت محتوای آموزشی", "ارزیابی و آزمون آنلاین", "گزارش‌گیری پیشرفته", "پشتیبانی از ویدیو و صوت"],
                pdfUrl: "https://example.com/elearning-platform.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 8,
                name: "نرم‌افزار امنیت سایبری",
                description: "حفاظت پیشرفته از سیستم‌ها در برابر تهدیدات سایبری با الگوریتم‌های هوشمند.",
                price: "２,２００,００۰",
                image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "security",
                features: ["حفاظت در برابر بدافزارها", "فایروال هوشمند", "تشخیص نفوذ پیشرفته", "امنیت شبکه", "گزارش‌گیری امنیتی"],
                pdfUrl: "https://example.com/cybersecurity.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 9,
                name: "نرم‌افزار بهره‌وری شخصی",
                description: "مدیریت زمان و وظایف شخصی با قابلیت‌های هوشمند برای افزایش بهره‌وری.",
                price: "۶５０,００۰",
                image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "productivity",
                features: ["مدیریت وظایف شخصی", "برنامه‌ریزی زمان‌بندی", "تحلیل عادات کاری", "یادآوری هوشمند", "گزارش‌گیری عملکرد"],
                pdfUrl: "https://example.com/productivity-tool.pdf",
                demoUrl: "https://example.com/demo"
            },
            {
                id: 10,
                name: "چارتباشی سازمانی",
                description: "پلتفرم تحلیل داده‌های سازمانی با قابلیت‌های پیشرفته گزارش‌گیری و بصری‌سازی.",
                price: "３,００۰,０００",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                category: "business",
                features: ["تحلیل داده‌های سازمانی", "داشبوردهای تعاملی", "گزارش‌گیری پیشرفته", "پشتیبانی از منابع داده متنوع", "همکاری تیمی"],
                pdfUrl: "https://example.com/enterprise-dashboard.pdf",
                demoUrl: "https://example.com/demo"
            }
        ];

        let selectedAppId = null;
        let apps = [];
        let isEditing = false;
        let currentSort = 'name';
        let cart = [];
        let currentLanguage = 'fa';

        // بارگذاری برنامه‌ها
        function loadApps() {
            const savedApps = localStorage.getItem('astralSoftApps');
            apps = savedApps ? JSON.parse(savedApps) : sampleApps;

            if (!savedApps) {
                localStorage.setItem('astralSoftApps', JSON.stringify(sampleApps));
            }

            // بارگذاری سبد خرید از localStorage
            const savedCart = localStorage.getItem('astralSoftAppsCart');
            cart = savedCart ? JSON.parse(savedCart) : [];

            // بارگذاری زبان از localStorage
            const savedLanguage = localStorage.getItem('astralSoftLanguage');
            currentLanguage = savedLanguage ? savedLanguage : 'fa';

            updateLanguageUI();
            updateCartUI();
            sortApps(currentSort);
            generateAppCards();
            updateResultsCount();
        }

        // تولید کارت‌ها
        function generateAppCards() {
            const appsGrid = document.getElementById('appsGrid');
            const featuredAppsGrid = document.getElementById('featuredAppsGrid');
            appsGrid.innerHTML = '';
            featuredAppsGrid.innerHTML = '';

            apps.forEach(app => {
                const appCard = document.createElement('div');
                appCard.className = 'app-card';
                appCard.setAttribute('data-app-id', app.id);
                appCard.setAttribute('data-category', app.category);

                appCard.innerHTML = `
                    <div class="app-image-container">
                        <div class="app-image" style="background-image: url('${app.image}')"></div>
                        <div class="app-badge">${getCategoryName(app.category)}</div>
                        <button class="delete-btn" data-app-id="${app.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="app-info">
                        <h3 class="app-name">${app.name}</h3>
                        <p class="app-description">${app.description}</p>
                        <div class="app-price">${formatPrice(app.price)} تومان</div>
                        <div class="app-actions">
                            <button class="details-btn" data-app-id="${app.id}"><i class="fas fa-info-circle"></i> توضیحات بیشتر</button>
                            <button class="cart-btn" data-app-id="${app.id}"><i class="fas fa-shopping-cart"></i></button>
                        </div>
                    </div>
                `;

                appsGrid.appendChild(appCard);

                // اضافه کردن محصولات ویژه (اولین ۴ محصول)
                if (app.id <= 4) {
                    const featuredCard = appCard.cloneNode(true);
                    featuredAppsGrid.appendChild(featuredCard);
                }
            });

            attachEventListeners();
        }

        function getCategoryName(category) {
            const categories = {
                'ai': 'هوش مصنوعی',
                'business': 'کسب و کار',
                'graphic': 'گرافیک',
                'development': 'توسعه',
                'productivity': 'بهره‌وری',
                'security': 'امنیت',
                'education': 'آموزش'
            };
            return categories[category] || 'سایر';
        }

        // نمایش مودال انتخاب کارت
        function showCardSelectionModal() {
            const modal = document.getElementById('cardSelectionModal');
            const grid = document.getElementById('cardSelectionGrid');

            grid.innerHTML = '';

            apps.forEach(app => {
                const cardItem = document.createElement('div');
                cardItem.className = 'card-selection-item';
                cardItem.setAttribute('data-app-id', app.id);

                cardItem.innerHTML = `
                    <div class="card-selection-image" style="background-image: url('${app.image}')"></div>
                    <div class="card-selection-name">${app.name}</div>
                    <div class="app-price">${formatPrice(app.price)} تومان</div>
                `;

                cardItem.addEventListener('click', function() {
                    document.querySelectorAll('.card-selection-item').forEach(item => {
                        item.classList.remove('selected');
                    });
                    this.classList.add('selected');
                    selectedAppId = app.id;
                });

                grid.appendChild(cardItem);
            });

            modal.classList.add('active');
        }

        // پر کردن فرم با اطلاعات کارت انتخاب شده
        function fillFormWithAppData() {
            const app = apps.find(a => a.id === selectedAppId);
            if (!app) return;

            document.getElementById('appName').value = app.name;
            document.getElementById('appDescription').value = app.description;
            document.getElementById('appPrice').value = app.price;
            document.getElementById('appCategory').value = app.category;
            document.getElementById('appFeatures').value = app.features.join('\n');
            document.getElementById('demoUrl').value = app.demoUrl || '';

            // نمایش اطلاعات کارت انتخاب شده
            const currentAppInfo = document.getElementById('currentAppInfo');
            currentAppInfo.innerHTML = `
                <div class="current-app-name">در حال ویرایش: ${app.name}</div>
                <div>قیمت: ${formatPrice(app.price)} تومان</div>
                <div>دسته‌بندی: ${getCategoryName(app.category)}</div>
                <button class="change-app-btn" id="changeAppBtn">تغییر نرم‌افزار</button>
            `;

            // نمایش فرم
            document.getElementById('appForm').style.display = 'block';
            isEditing = true;

            // event listener برای دکمه تغییر
            document.getElementById('changeAppBtn').addEventListener('click', showCardSelectionModal);
        }

        // اعتبارسنجی فرم
        function validateForm(name, description, price) {
            if (!name.trim()) {
                showNotification('لطفاً نام نرم‌افزار را وارد کنید', true);
                return false;
            }

            if (!description.trim()) {
                showNotification('لطفاً توضیحات نرم‌افزار را وارد کنید', true);
                return false;
            }

            if (!price.trim() || isNaN(price.replace(/,/g, ''))) {
                showNotification('لطفاً قیمت معتبر وارد کنید', true);
                return false;
            }

            return true;
        }

        // ذخیره تغییرات
        function saveAppChanges() {
            const name = document.getElementById('appName').value;
            const description = document.getElementById('appDescription').value;
            const price = document.getElementById('appPrice').value;
            const category = document.getElementById('appCategory').value;
            const featuresText = document.getElementById('appFeatures').value;
            const demoUrl = document.getElementById('demoUrl').value;

            if (!validateForm(name, description, price)) {
                return;
            }

            const features = featuresText.split('\n').filter(f => f.trim() !== '');
            const imageUpload = document.getElementById('imageUpload');
            const pdfFile = document.getElementById('pdfFile');

            if (isEditing && selectedAppId) {
                // ویرایش کارت موجود
                const appIndex = apps.findIndex(app => app.id === selectedAppId);

                if (appIndex === -1) {
                    showNotification('نرم‌افزار مورد نظر یافت نشد', true);
                    return;
                }

                if (imageUpload.files && imageUpload.files[0]) {
                    const reader = new FileReader();

                    reader.onload = function(event) {
                        apps[appIndex] = {
                            ...apps[appIndex],
                            name,
                            description,
                            price,
                            category,
                            features,
                            demoUrl,
                            image: event.target.result
                        };

                        localStorage.setItem('astralSoftApps', JSON.stringify(apps));
                        loadApps();
                        showNotification('نرم‌افزار با موفقیت ویرایش شد');
                        resetForm();
                    };

                    reader.readAsDataURL(imageUpload.files[0]);
                } else {
                    apps[appIndex] = {
                        ...apps[appIndex],
                        name,
                        description,
                        price,
                        category,
                        features,
                        demoUrl
                    };

                    localStorage.setItem('astralSoftApps', JSON.stringify(apps));
                    loadApps();
                    showNotification('نرم‌افزار با موفقیت ویرایش شد');
                    resetForm();
                }
            } else {
                // ایجاد کارت جدید
                if (!imageUpload.files || !imageUpload.files[0]) {
                    showNotification('لطفاً یک تصویر برای نرم‌افزار انتخاب کنید', true);
                    return;
                }

                const reader = new FileReader();

                reader.onload = function(event) {
                    const newApp = {
                        id: Date.now(),
                        name,
                        description,
                        price,
                        category,
                        features,
                        demoUrl,
                        image: event.target.result
                    };

                    apps.push(newApp);
                    localStorage.setItem('astralSoftApps', JSON.stringify(apps));
                    loadApps();
                    showNotification('نرم‌افزار جدید با موفقیت اضافه شد');
                    resetForm();
                };

                reader.readAsDataURL(imageUpload.files[0]);
            }
        }

        // حذف کارت
        function deleteApp(appId) {
            if (confirm('آیا از حذف این نرم‌افزار اطمینان دارید؟')) {
                apps = apps.filter(app => app.id !== appId);
                localStorage.setItem('astralSoftApps', JSON.stringify(apps));
                loadApps();
                showNotification('نرم‌افزار با موفقیت حذف شد');
            }
        }

        function resetForm() {
            document.getElementById('appForm').style.display = 'none';
            document.getElementById('appForm').reset();
            document.getElementById('imagePreview').style.display = 'none';
            document.getElementById('pdfFilePath').textContent = 'هیچ فایلی انتخاب نشده است';
            document.getElementById('demoUrlPath').textContent = 'آدرس دمو وارد نشده است';
            selectedAppId = null;
            isEditing = false;
        }

        function setupNewAppForm() {
            document.getElementById('appForm').style.display = 'block';
            document.getElementById('appForm').reset();
            document.getElementById('imagePreview').style.display = 'none';
            document.getElementById('pdfFilePath').textContent = 'هیچ فایلی انتخاب نشده است';
            document.getElementById('demoUrlPath').textContent = 'آدرس دمو وارد نشده است';
            selectedAppId = null;
            isEditing = false;

            // پاک کردن اطلاعات کارت انتخاب شده
            const currentAppInfo = document.getElementById('currentAppInfo');
            currentAppInfo.innerHTML = `
                <div class="current-app-name">در حال افزودن نرم‌افزار جدید</div>
                <div>لطفاً اطلاعات نرم‌افزار جدید را وارد کنید</div>
            `;
        }

        // فیلتر دسته‌بندی
        function filterAppsByCategory(category) {
            const appCards = document.querySelectorAll('.app-card');
            let visibleCount = 0;

            appCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            updateResultsCount(visibleCount);
        }

        // مرتب‌سازی برنامه‌ها
        function sortApps(criteria) {
            currentSort = criteria;

            switch(criteria) {
                case 'name':
                    apps.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'price':
                    apps.sort((a, b) => {
                        const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
                        const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
                        return priceA - priceB;
                    });
                    break;
                case 'category':
                    apps.sort((a, b) => a.category.localeCompare(b.category));
                    break;
            }

            localStorage.setItem('astralSoftApps', JSON.stringify(apps));
            generateAppCards();

            // به‌روزرسانی دکمه‌های مرتب‌سازی
            document.querySelectorAll('.sort-btn').forEach(btn => {
                if (btn.getAttribute('data-sort') === criteria) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        // نمایش جزئیات نرم‌افزار
        function showAppDetails(appId) {
            const app = apps.find(a => a.id === appId);
            if (!app) return;

            document.getElementById('modalAppName').textContent = app.name;
            document.getElementById('modalAppDescription').textContent = app.description;
            document.getElementById('modalAppPrice').textContent = `قیمت: ${formatPrice(app.price)} تومان`;
            document.getElementById('modalAppImage').style.backgroundImage = `url('${app.image}')`;

            const featuresList = document.getElementById('modalAppFeatures');
            featuresList.innerHTML = '';

            app.features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });

            // تنظیم event listener برای دکمه خرید
            const purchaseBtn = document.getElementById('modalPurchaseBtn');
            purchaseBtn.onclick = function() {
                addToCart(app);
            };

            // نمایش بخش PDF اگر URL وجود دارد
            const pdfSection = document.getElementById('pdfSection');
            const pdfBtn = document.getElementById('modalPdfBtn');

            if (app.pdfUrl && app.pdfUrl.trim() !== '') {
                pdfSection.style.display = 'block';
                pdfBtn.onclick = function() {
                    window.open(app.pdfUrl, '_blank');
                };
            } else {
                pdfSection.style.display = 'none';
            }

            // نمایش بخش دمو اگر URL وجود دارد
            const demoSection = document.getElementById('demoSection');
            const demoBtn = document.getElementById('modalDemoBtn');

            if (app.demoUrl && app.demoUrl.trim() !== '') {
                demoSection.style.display = 'block';
                demoBtn.onclick = function() {
                    window.open(app.demoUrl, '_blank');
                };
            } else {
                demoSection.style.display = 'none';
            }

            document.getElementById('appModal').classList.add('active');
        }

        // افزودن به سبد خرید
        function addToCart(app) {
            // بررسی آیا محصول قبلاً در سبد خرید وجود دارد
            const existingItem = cart.find(item => item.id === app.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: app.id,
                    name: app.name,
                    price: app.price,
                    image: app.image,
                    quantity: 1
                });
            }

            // ذخیره سبد خرید در localStorage
            localStorage.setItem('astralSoftAppsCart', JSON.stringify(cart));

            updateCartUI();
            showNotification(`"${app.name}" به سبد خرید اضافه شد`);
            document.getElementById('appModal').classList.remove('active');
        }

        // به‌روزرسانی UI سبد خرید
        function updateCartUI() {
            const cartCount = document.getElementById('cartCount');
            const cartSummaryItems = document.getElementById('cartSummaryItems');
            const cartSummaryTotal = document.getElementById('cartSummaryTotal');

            // به‌روزرسانی تعداد آیتم‌ها
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;

            // به‌روزرسانی خلاصه سبد خرید
            cartSummaryItems.innerHTML = '';

            if (cart.length === 0) {
                cartSummaryItems.innerHTML = '<p style="text-align: center; color: #718096; font-size: 0.9rem;">سبد خرید شما خالی است</p>';
                cartSummaryTotal.textContent = '۰ تومان';
            } else {
                let total = 0;

                cart.forEach(item => {
                    const price = parseInt(item.price.replace(/[^0-9]/g, ''));
                    const itemTotal = price * item.quantity;
                    total += itemTotal;

                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-summary-item';
                    cartItem.innerHTML = `
                        <span>${item.name}</span>
                        <span>${formatPrice(item.price)} × ${item.quantity}</span>
                    `;

                    cartSummaryItems.appendChild(cartItem);
                });

                cartSummaryTotal.textContent = `${formatPrice(total.toString())} تومان`;
            }
        }

        // نمایش سبد خرید
        function showCart() {
            const cartModal = document.getElementById('cartModal');
            const cartItems = document.getElementById('cartItems');
            const cartTotalPrice = document.getElementById('cartTotalPrice');

            cartItems.innerHTML = '';

            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; color: #718096;">سبد خرید شما خالی است</p>';
                cartTotalPrice.textContent = '۰ تومان';
            } else {
                let total = 0;

                cart.forEach(item => {
                    const price = parseInt(item.price.replace(/[^0-9]/g, ''));
                    const itemTotal = price * item.quantity;
                    total += itemTotal;

                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-info">
                            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
                            <div class="cart-item-details">
                                <h4>${item.name}</h4>
                                <div class="cart-item-price">${formatPrice(item.price)} تومان × ${item.quantity}</div>
                            </div>
                        </div>
                        <button class="remove-from-cart" data-app-id="${item.id}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;

                    cartItems.appendChild(cartItem);
                });

                cartTotalPrice.textContent = `${formatPrice(total.toString())} تومان`;
            }

            cartModal.classList.add('active');
        }

        // حذف از سبد خرید
        function removeFromCart(appId) {
            cart = cart.filter(item => item.id !== appId);
            localStorage.setItem('astralSoftAppsCart', JSON.stringify(cart));
            updateCartUI();
            showCart();
            showNotification('محصول از سبد خرید حذف شد');
        }

        // پرداخت با زرین پال
        function proceedToPayment() {
            if (cart.length === 0) {
                showNotification('سبد خرید شما خالی است', true);
                return;
            }

            // محاسبه مبلغ کل
            const total = cart.reduce((sum, item) => {
                const price = parseInt(item.price.replace(/[^0-9]/g, ''));
                return sum + (price * item.quantity);
            }, 0);

            // نمایش پیام پرداخت تست
            showNotification(`پرداخت تستی با مبلغ ${formatPrice(total.toString())} تومان از طریق زرین‌پال شبیه‌سازی شد`);

            // در حالت واقعی، اینجا باید API زرین‌پال فراخوانی شود
            // کد واقعی اتصال به زرین‌پال:
            /*
            fetch('https://api.zarinpal.com/pg/v4/payment/request.json', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    MerchantID: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
                    Amount: total,
                    Description: 'خرید از آسترال سافت',
                    CallbackURL: 'https://yourwebsite.com/verify',
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.data && data.data.authority) {
                    window.location.href = `https://www.zarinpal.com/pg/StartPay/${data.data.authority}`;
                } else {
                    showNotification('خطا در اتصال به درگاه پرداخت', true);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('خطا در اتصال به درگاه پرداخت', true);
            });
            */

            // برای تست، فرآیند پرداخت را شبیه‌سازی می‌کنیم
            setTimeout(() => {
                cart = [];
                localStorage.setItem('astralSoftAppsCart', JSON.stringify(cart));
                updateCartUI();
                document.getElementById('cartModal').classList.remove('active');
                showNotification('پرداخت با موفقیت انجام شد و سبد خرید خالی شد');
            }, 2000);
        }

        // نمایش نوتیفیکیشن
        function showNotification(message, isError = false) {
            const notification = document.getElementById('notification');
            const notificationText = document.getElementById('notificationText');

            notificationText.textContent = message;

            if (isError) {
                notification.classList.add('error');
            } else {
                notification.classList.remove('error');
            }

            notification.classList.add('show');

            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // به‌روزرسانی تعداد نتایج
        function updateResultsCount(count) {
            const resultsCount = document.getElementById('resultsCount');
            const totalCount = count !== undefined ? count : apps.length;
            resultsCount.textContent = `${totalCount} محصول یافت شد`;
        }

        // تغییر زبان
        function changeLanguage(lang) {
            currentLanguage = lang;
            localStorage.setItem('astralSoftLanguage', lang);
            updateLanguageUI();
            showNotification('زبان تغییر کرد');
        }

        // به‌روزرسانی UI زبان
        function updateLanguageUI() {
            const currentLanguageElement = document.getElementById('currentLanguage');
            const languageNames = {
                'fa': 'فارسی',
                'en': 'English',
                'ar': 'العربية'
            };

            currentLanguageElement.textContent = languageNames[currentLanguage];

            // تغییر جهت صفحه بر اساس زبان
            if (currentLanguage === 'fa' || currentLanguage === 'ar') {
                document.documentElement.dir = 'rtl';
            } else {
                document.documentElement.dir = 'ltr';
            }
        }

        // فرمت قیمت
        function formatPrice(price) {
            return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        // تغییر صفحه
        function changePage(page) {
            // پنهان کردن تمام بخش‌ها
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });

            // نمایش بخش مربوطه
            const targetSection = document.getElementById(`${page}-page`);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // به‌روزرسانی منوهای فعال
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-page') === page) {
                    link.classList.add('active');
                }
            });
        }

        function attachEventListeners() {
            // دکمه انتخاب کارت برای ویرایش
            document.getElementById('selectAppBtn').addEventListener('click', showCardSelectionModal);

            // دکمه افزودن کارت جدید
            document.getElementById('addNewAppBtn').addEventListener('click', setupNewAppForm);
            document.getElementById('addNewCardBtn').addEventListener('click', setupNewAppForm);

            // تایید انتخاب
            document.getElementById('confirmSelection').addEventListener('click', function() {
                if (!selectedAppId) {
                    showNotification('لطفاً یک نرم‌افزار انتخاب کنید', true);
                    return;
                }
                fillFormWithAppData();
                document.getElementById('cardSelectionModal').classList.remove('active');
            });

            // انصراف از انتخاب
            document.getElementById('cancelSelection').addEventListener('click', function() {
                document.getElementById('cardSelectionModal').classList.remove('active');
            });

            // بستن مودال
            document.querySelectorAll('.modal-close').forEach(btn => {
                btn.addEventListener('click', function() {
                    this.closest('.modal').classList.remove('active');
                    this.closest('.card-selection-modal').classList.remove('active');
                    this.closest('.cart-modal').classList.remove('active');
                });
            });

            // بستن مودال با کلیک خارج از آن
            document.querySelectorAll('.modal, .card-selection-modal, .cart-modal').forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        this.classList.remove('active');
                    }
                });
            });

            // ذخیره تغییرات
            document.getElementById('saveApp').addEventListener('click', saveAppChanges);

            // دکمه Browse برای PDF
            document.getElementById('pdfBrowseBtn').addEventListener('click', function() {
                document.getElementById('pdfFile').click();
            });

            // نمایش مسیر فایل PDF
            document.getElementById('pdfFile').addEventListener('change', function(e) {
                const filePath = e.target.files.length > 0 ? e.target.files[0].name : 'هیچ فایلی انتخاب نشده است';
                document.getElementById('pdfFilePath').textContent = filePath;
            });

            // دکمه Browse برای دمو
            document.getElementById('demoBrowseBtn').addEventListener('click', function() {
                document.getElementById('demoUrl').focus();
            });

            // نمایش مسیر دمو URL
            document.getElementById('demoUrl').addEventListener('input', function(e) {
                const url = e.target.value.trim();
                document.getElementById('demoUrlPath').textContent = url || 'آدرس دمو وارد نشده است';
            });

            // حذف کارت
            document.addEventListener('click', function(e) {
                if (e.target.closest('.delete-btn')) {
                    const appId = parseInt(e.target.closest('.delete-btn').getAttribute('data-app-id'));
                    deleteApp(appId);
                }
            });

            // فیلتر دسته‌بندی
            document.querySelectorAll('#categoryList li').forEach(item => {
                item.addEventListener('click', function() {
                    document.querySelectorAll('#categoryList li').forEach(i => i.classList.remove('active'));
                    this.classList.add('active');
                    const category = this.getAttribute('data-category');
                    filterAppsByCategory(category);
                });
            });

            // جستجو
            document.getElementById('searchInput').addEventListener('input', function(e) {
                const searchTerm = e.target.value.toLowerCase();
                const appCards = document.querySelectorAll('.app-card');
                let visibleCount = 0;

                appCards.forEach(card => {
                    const appName = card.querySelector('.app-name').textContent.toLowerCase();
                    const appDesc = card.querySelector('.app-description').textContent.toLowerCase();

                    if (appName.includes(searchTerm) || appDesc.includes(searchTerm)) {
                        card.style.display = 'flex';
                        visibleCount++;
                    } else {
                        card.style.display = 'none';
                    }
                });

                updateResultsCount(visibleCount);
            });

            // مرتب‌سازی
            document.querySelectorAll('.sort-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const sortCriteria = this.getAttribute('data-sort');
                    sortApps(sortCriteria);
                });
            });

            // نمایش جزئیات نرم‌افزار
            document.addEventListener('click', function(e) {
                if (e.target.closest('.details-btn')) {
                    const appId = parseInt(e.target.closest('.details-btn').getAttribute('data-app-id'));
                    showAppDetails(appId);
                }
            });

            // افزودن به سبد خرید از کارت
            document.addEventListener('click', function(e) {
                if (e.target.closest('.cart-btn')) {
                    const appId = parseInt(e.target.closest('.cart-btn').getAttribute('data-app-id'));
                    const app = apps.find(a => a.id === appId);

                    if (app) {
                        addToCart(app);
                    }
                }
            });

            // نمایش سبد خرید
            document.getElementById('viewCartBtn').addEventListener('click', showCart);

            // نمایش سبد خرید از آیکون سبد خرید
            document.getElementById('miniCart').addEventListener('click', showCart);

            // حذف از سبد خرید
            document.addEventListener('click', function(e) {
                if (e.target.closest('.remove-from-cart')) {
                    const appId = parseInt(e.target.closest('.remove-from-cart').getAttribute('data-app-id'));
                    removeFromCart(appId);
                }
            });

            // ادامه خرید
            document.getElementById('continueShopping').addEventListener('click', function() {
                document.getElementById('cartModal').classList.remove('active');
            });

            // پرداخت با زرین پال
            document.getElementById('proceedToPayment').addEventListener('click', proceedToPayment);

            // پیش‌نمایش تصویر
            document.getElementById('imageUpload').addEventListener('change', function(e) {
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();

                    reader.onload = function(event) {
                        const preview = document.getElementById('imagePreview');
                        preview.src = event.target.result;
                        preview.style.display = 'block';
                    };

                    reader.readAsDataURL(e.target.files[0]);
                }
            });

            // منوهای بالای صفحه
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.getAttribute('data-page');
                    changePage(page);
                });
            });

            // انتخاب زبان
            document.getElementById('languageSelector').addEventListener('click', function(e) {
                e.stopPropagation();
                const dropdown = document.getElementById('languageDropdown');
                dropdown.classList.toggle('show');
            });

            document.querySelectorAll('.language-option').forEach(option => {
                option.addEventListener('click', function(e) {
                    e.preventDefault();
                    const lang = this.getAttribute('data-lang');
                    changeLanguage(lang);
                    document.getElementById('languageDropdown').classList.remove('show');
                });
            });

            // بستن منوی زبان با کلیک خارج از آن
            document.addEventListener('click', function() {
                document.getElementById('languageDropdown').classList.remove('show');
            });

            // نمایش خلاصه سبد خرید (آیکون سبد خرید کوچک)
            document.getElementById('miniCart').addEventListener('click', function(e) {
                e.stopPropagation();
                const summary = document.getElementById('cartSummary');
                summary.classList.toggle('show');
            });

            // بستن خلاصه سبد خرید با کلیک خارج از آن
            document.addEventListener('click', function() {
                document.getElementById('cartSummary').classList.remove('show');
            });
        }

        // راه‌اندازی اولیه
        document.addEventListener('DOMContentLoaded', function() {
            loadApps();
        });
