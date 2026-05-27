// ========== ТОВАРЫ ==========
const products = [
    { id: 1, name: "Золотой браслет", category: "bracelet", price: 15990, image: "images/Золотой браслет.jpg", desc: "585 проба" },
    { id: 2, name: "Серебряный браслет", category: "bracelet", price: 8990, image: "images/серебристый браслет .jpg", desc: "925 проба" },
    { id: 3, name: "Браслет с фианитами", category: "bracelet", price: 12990, image: "images/Браслет с фианитами.jpg", desc: "26 камней" },
    { id: 4, name: "Теннисный браслет", category: "bracelet", price: 24990, image: "images/Теннисный браслет.jpg", desc: "С бриллиантами" },
    { id: 5, name: "Браслет-цепочка", category: "bracelet", price: 6990, image: "images/Браслет-цепочка.jpg", desc: "Плетение \"Панцирь\"" },
    { id: 6, name: "Браслет с сердечками", category: "bracelet", price: 9990, image: "images/Браслет с сердечками.jpg", desc: "Романтичный" },
    { id: 7, name: "Обручальное кольцо", category: "ring", price: 18990, image: "images/Обручальное кольцо.jpg", desc: "Золото 750" },
    { id: 8, name: "Кольцо с бриллиантом", category: "ring", price: 45990, image: "images/Кольцо с бриллиантом.jpg", desc: "0.5 карата" },
    { id: 9, name: "Серебряное кольцо", category: "ring", price: 5990, image: "images/Серебряное кольцо.jpg", desc: "С родированием" },
    { id: 10, name: "Кольцо с сапфиром", category: "ring", price: 35990, image: "images/Кольцо с сапфиром.jpg", desc: "Синий сапфир" },
    { id: 11, name: "Кольцо-печатка", category: "ring", price: 12990, image: "images/Кольцо-печатка.jpg", desc: "Мужское" },
    { id: 12, name: "Кольцо с топазом", category: "ring", price: 14990, image: "images/Кольцо с топазом.jpg", desc: "Голубой топаз" },
    { id: 13, name: "Жемчужное ожерелье", category: "necklace", price: 29990, image: "images/Жемчужное ожерелье.jpg", desc: "Натуральный жемчуг" },
    { id: 14, name: "Золотая цепь", category: "necklace", price: 15990, image: "images/Золотая цепь.jpg", desc: "585 проба" },
    { id: 15, name: "Ожерелье с кулоном", category: "necklace", price: 19990, image: "images/Ожерелье с кулоном.jpg", desc: "Сердце" },
    { id: 16, name: "Колье с камнями", category: "necklace", price: 39990, image: "images/Колье с камнями.jpg", desc: "Премиум" },
    { id: 17, name: "Серебряное ожерелье", category: "necklace", price: 8990, image: "images/Серебряное ожерелье.jpg", desc: "925 проба" },
    { id: 18, name: "Ожерелье-чокер", category: "necklace", price: 11990, image: "images/Ожерелье-чокер.jpg", desc: "С кристаллами" },
    { id: 19, name: "Золотые серьги", category: "earring", price: 12990, image: "images/Золотые серьги.jpg", desc: "Классика" },
    { id: 20, name: "Серьги-гвоздики", category: "earring", price: 7990, image: "images/Серьги-гвоздики.jpg", desc: "С фианитами" },
    { id: 21, name: "Длинные серьги", category: "earring", price: 15990, image: "images/Длинные серьги.jpg", desc: "Подвесные" },
    { id: 22, name: "Серьги-кольца", category: "earring", price: 9990, image: "images/Серьги-кольца.jpg", desc: "Трендовые" },
    { id: 23, name: "Серебряные серьги", category: "earring", price: 5990, image: "images/Серебряные серьги.jpg", desc: "С камнями" },
    { id: 24, name: "Серьги с жемчугом", category: "earring", price: 18990, image: "images/Серьги с жемчугом.jpg", desc: "Элегантные" },
    { id: 25, name: "Подвеска-сердце", category: "pendant", price: 8990, image: "images/Подвеска-сердце.jpg", desc: "Золото" },
    { id: 26, name: "Подвеска ангел", category: "pendant", price: 6990, image: "images/Подвеска ангел.jpg", desc: "Серебро" },
    { id: 27, name: "Кулон с бриллиантом", category: "pendant", price: 39990, image: "images/Кулон с бриллиантом.jpg", desc: "Люкс" },
    { id: 28, name: "Подвеска-ключ", category: "pendant", price: 7990, image: "images/Подвеска-ключ.jpg", desc: "Символ" },
    { id: 29, name: "Кулон с лунным камнем", category: "pendant", price: 11990, image: "images/Кулон с лунным камнем.jpg", desc: "Магия" },
    { id: 30, name: "Подвеска имя", category: "pendant", price: 5990, image: "images/Подвеска имя.jpg", desc: "Гравировка" }
];

// ========== КОРЗИНА ==========
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const el = document.getElementById("cart-count");
    if (el) el.textContent = count;
}

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    alert(`${product.name} добавлен в корзину 💎`);
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

window.updateQuantity = function(productId, newQuantity) {
    const item = cart.find(p => p.id === productId);
    if (!item) return;
    if (newQuantity <= 0) {
        window.removeFromCart(productId);
    } else {
        item.quantity = newQuantity;
        saveCart();
    }
}

// ========== ОТРИСОВКА ТОВАРОВ ==========
function renderHorizontalRows() {
    const categories = [
        { id: 'bracelet-row', category: 'bracelet' },
        { id: 'ring-row', category: 'ring' },
        { id: 'necklace-row', category: 'necklace' },
        { id: 'earring-row', category: 'earring' },
        { id: 'pendant-row', category: 'pendant' }
    ];
    categories.forEach(cat => {
        const container = document.getElementById(cat.id);
        if (!container) return;
        const filtered = products.filter(p => p.category === cat.category);
        container.innerHTML = filtered.map(p => `
            <div class="product-card-horizontal">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/300x300?text=Jewelry'">
                <div class="product-info-horizontal">
                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>
                    <p class="product-price">${p.price.toLocaleString()} сом</p>
                    <button onclick="addToCart(${p.id})">🛒 В корзину</button>
                </div>
            </div>
        `).join("");
    });
}

// ========== RENDER КОРЗИНЫ ==========
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const totalPriceSpan = document.getElementById("totalPrice");
    if (!cartItems) return;
    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='text-align:center; padding:20px;'>Корзина пуста</p>";
        if (totalPriceSpan) totalPriceSpan.textContent = "0";
        const checkoutForm = document.getElementById("checkoutForm");
        const checkoutBtn = document.getElementById("checkoutBtn");
        const submitBtn = document.getElementById("submitOrderBtn");
        if (checkoutForm) checkoutForm.style.display = "none";
        if (checkoutBtn) checkoutBtn.style.display = "block";
        if (submitBtn) submitBtn.style.display = "none";
        return;
    }
    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const qty = item.quantity || 1;
        total += item.price * qty;
        return `
            <div class="cart-item">
                <div style="flex:2">
                    <strong>${item.name}</strong><br>
                    ${item.price.toLocaleString()} сом × ${qty}
                </div>
                <div style="display:flex; gap:5px; align-items:center;">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${qty - 1})">−</button>
                    <span style="min-width:30px; text-align:center;">${qty}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${qty + 1})">+</button>
                    <button class="delete-btn" onclick="removeFromCart(${item.id})">🗑</button>
                </div>
            </div>
        `;
    }).join("");
    if (totalPriceSpan) totalPriceSpan.textContent = total.toLocaleString();
}

// ========== ФОРМА ОФОРМЛЕНИЯ ЗАКАЗА ==========
function showCheckoutForm() {
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const submitBtn = document.getElementById("submitOrderBtn");
    if (checkoutForm) checkoutForm.style.display = "block";
    if (checkoutBtn) checkoutBtn.style.display = "none";
    if (submitBtn) submitBtn.style.display = "block";
}

function hideCheckoutForm() {
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const submitBtn = document.getElementById("submitOrderBtn");
    if (checkoutForm) checkoutForm.style.display = "none";
    if (checkoutBtn) checkoutBtn.style.display = "block";
    if (submitBtn) submitBtn.style.display = "none";
}

function submitOrder() {
    const firstName = document.getElementById("firstName")?.value.trim();
    const lastName = document.getElementById("lastName")?.value.trim();
    let phone = document.getElementById("phone")?.value.trim();
    
    if (!firstName) { alert("Пожалуйста, введите ваше имя!"); return; }
    if (!lastName) { alert("Пожалуйста, введите вашу фамилию!"); return; }
    if (!phone) { alert("Пожалуйста, введите номер телефона!"); return; }
    
    phone = phone.replace(/\s/g, "");
    if (phone.length === 10 && phone.startsWith("0")) {
        phone = "+996" + phone;
    } else if (phone.length === 9 && !phone.startsWith("+")) {
        phone = "+996" + phone;
    } else if (phone.length === 12 && phone.startsWith("996")) {
        phone = "+" + phone;
    } else if (!phone.startsWith("+")) {
        phone = "+996" + phone;
    }
    
    const phoneRegex = /^\+996\d{9}$/;
    if (!phoneRegex.test(phone)) {
        alert("Пожалуйста, введите номер в формате: +996 707 000 000");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const itemsList = cart.map(item => `${item.name} - ${item.quantity} шт. (${(item.price * (item.quantity || 1)).toLocaleString()} сом)`).join("\n");
    
    // Очищаем корзину
    cart = [];
    saveCart();
    
    // Очищаем поля формы
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("phone").value = "";
    
    // Скрываем форму оформления
    hideCheckoutForm();
    
    // Закрываем модальное окно корзины
    const cartModal = document.getElementById("cartModal");
    if (cartModal) cartModal.classList.remove("active");
    
    // Обновляем отображение корзины
    renderCart();

    // Открываем To-Do List модалку вместо alert
    openTodoModal();
}

// ========== АВТОФОРМАТ ТЕЛЕФОНА ==========
function setupPhoneFormatter() {
    const phoneInput = document.getElementById("phone");
    if (!phoneInput) return;
    phoneInput.addEventListener("input", function(e) {
        let value = this.value.replace(/\D/g, "");
        if (value.length > 9) value = value.slice(0, 9);
        if (value.length >= 7) {
            this.value = `+996 ${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6, 9)}`;
        } else if (value.length >= 4) {
            this.value = `+996 ${value.slice(0, 3)} ${value.slice(3)}`;
        } else if (value.length > 0) {
            this.value = `+996 ${value}`;
        } else {
            this.value = "";
        }
    });
}

// ========== MODAL КОРЗИНЫ ==========
function initCartModal() {
    const cartModal = document.getElementById("cartModal");
    const cartIcon = document.getElementById("cartIcon");
    const closeCart = document.getElementById("closeCart");
    
    if (cartIcon) {
        cartIcon.addEventListener("click", () => {
            hideCheckoutForm();
            if (document.getElementById("firstName")) document.getElementById("firstName").value = "";
            if (document.getElementById("lastName")) document.getElementById("lastName").value = "";
            if (document.getElementById("phone")) document.getElementById("phone").value = "";
            renderCart();
            if (cartModal) cartModal.classList.add("active");
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener("click", () => {
            if (cartModal) cartModal.classList.remove("active");
            hideCheckoutForm();
        });
    }
    
    if (cartModal) {
        cartModal.addEventListener("click", (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove("active");
                hideCheckoutForm();
            }
        });
    }
}

// ========== КНОПКИ ОФОРМЛЕНИЯ ==========
function initCheckoutButtons() {
    const checkoutBtn = document.getElementById("checkoutBtn");
    const submitOrderBtn = document.getElementById("submitOrderBtn");

    if (checkoutBtn) {
        checkoutBtn.onclick = function () {
            if (cart.length === 0) {
                alert("Корзина пуста! Добавьте товары для оформления заказа.");
            } else {
                showCheckoutForm();
            }
        };
    }

    if (submitOrderBtn) {
        submitOrderBtn.onclick = function () {
            submitOrder();
        };
    }
}
// ========== BURGER ==========
const burger = document.getElementById("burger");
const nav = document.querySelector(".nav");
if (burger) {
    burger.addEventListener("click", () => {
        if (nav) nav.classList.toggle("active");
    });
}

// ========== ЗАДАНИЕ 1.1: ОБРАБОТКА СОБЫТИЙ ==========
const discountBtn = document.getElementById("discountBtn");
const specialBlock = document.getElementById("specialBlock");
if (discountBtn && specialBlock) {
    discountBtn.addEventListener("click", () => {
        specialBlock.textContent = "🎉 ВАША СКИДКА 15%! 🎉";
        specialBlock.style.color = "#fff";
        specialBlock.classList.add("highlight");
    });
}

// ========== ЗАДАНИЕ 1.2: ВСПЛЫТИЕ СОБЫТИЙ ==========
const parentBlock = document.getElementById("parentBlock");
const childBtn = document.getElementById("childBtn");
const eventLog = document.getElementById("eventLog");
if (parentBlock && childBtn && eventLog) {
    parentBlock.addEventListener("click", () => {
        eventLog.innerHTML = "🔵 Родитель: событие всплыло! (Нажат родительский блок)";
        setTimeout(() => {
            if (eventLog.innerHTML.includes("всплыло")) eventLog.innerHTML = "";
        }, 2000);
    });
    childBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        eventLog.innerHTML = "🟢 Кнопка: событие НЕ всплыло (stopPropagation)";
        setTimeout(() => {
            if (eventLog.innerHTML.includes("НЕ всплыло")) eventLog.innerHTML = "";
        }, 2000);
    });
}

// ========== РЕГИСТРАЦИЯ И АВТОРИЗАЦИЯ ==========
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function showError(id, message) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = message;
        el.style.display = "block";
        const input = el.previousElementSibling;
        if (input) input.classList.add("error");
    }
}

function hideError(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.display = "none";
        const input = el.previousElementSibling;
        if (input) input.classList.remove("error");
    }
}

function updateAuthButtons() {
    const authContainer = document.querySelector(".auth-buttons");
    if (!authContainer) return;
    
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
    } else {
        currentUser = null;
    }
    
    if (currentUser) {
        authContainer.innerHTML = `
            <div class="user-info" id="profileBtn">
                <div class="user-avatar-small">👤</div>
                <span class="user-name">${escapeHtml(currentUser.name)}</span>
            </div>
        `;
        const profileBtn = document.getElementById("profileBtn");
        if (profileBtn) {
            profileBtn.addEventListener("click", openProfileModal);
        }
    } else {
        authContainer.innerHTML = `
            <button id="loginBtn" class="auth-btn">Вход</button>
            <button id="registerBtn" class="auth-btn">Регистрация</button>
        `;
        const newLoginBtn = document.getElementById("loginBtn");
        const newRegisterBtn = document.getElementById("registerBtn");
        if (newLoginBtn) newLoginBtn.addEventListener("click", () => openAuthModal("login"));
        if (newRegisterBtn) newRegisterBtn.addEventListener("click", () => openAuthModal("register"));
    }
}

function closeAuthModalFunc() {
    const modal = document.getElementById("authModal");
    if (modal) modal.classList.remove("active");
    document.querySelectorAll(".error-message").forEach(el => el.style.display = "none");
    document.querySelectorAll(".auth-input").forEach(el => el.classList.remove("error"));
}

function closeProfileModal() {
    const modal = document.getElementById("profileModal");
    if (modal) modal.classList.remove("active");
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    updateAuthButtons();
    closeProfileModal();
    alert("✅ Вы вышли из аккаунта");
    // Обновляем страницу для сброса состояния
    location.reload();
}

function openProfileModal() {
    if (!currentUser) {
        openAuthModal("login");
        return;
    }
    
    let modal = document.getElementById("profileModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.className = "profile-modal";
        modal.id = "profileModal";
        modal.innerHTML = `
            <div class="profile-modal-content">
                <span class="close-profile" id="closeProfileModal">&times;</span>
                <h2>👤 Личный кабинет</h2>
                <div id="profileInfo"></div>
                <button id="logoutFromProfile" class="logout-profile-btn">Выйти из аккаунта</button>
            </div>
        `;
        document.body.appendChild(modal);
        
        document.getElementById("closeProfileModal")?.addEventListener("click", closeProfileModal);
    }
    
    const profileInfo = document.getElementById("profileInfo");
    if (profileInfo && currentUser) {
        profileInfo.innerHTML = `
            <div class="profile-avatar">👤</div>
            <div class="profile-field">
                <span class="profile-field-label">Имя:</span>
                <span class="profile-field-value">${escapeHtml(currentUser.name)}</span>
            </div>
            <div class="profile-field">
                <span class="profile-field-label">Email:</span>
                <span class="profile-field-value">${escapeHtml(currentUser.email)}</span>
            </div>
            <div class="profile-field">
                <span class="profile-field-label">ID:</span>
                <span class="profile-field-value">${currentUser.id}</span>
            </div>
            <div class="profile-field">
                <span class="profile-field-label">Дата регистрации:</span>
                <span class="profile-field-value">${new Date(currentUser.id).toLocaleDateString()}</span>
            </div>
            <button id="editProfileBtn" class="profile-edit-btn">✏️ Редактировать профиль</button>
        `;
        
        // Добавляем обработчик для кнопки редактирования профиля
        const editBtn = document.getElementById("editProfileBtn");
        if (editBtn) {
            editBtn.addEventListener("click", () => {
                alert("Редактирование профиля\n\nВы можете изменить данные в localStorage");
            });
        }
    }
    
    // Добавляем обработчик для кнопки выхода (гарантированно после создания DOM)
    const logoutBtn = document.getElementById("logoutFromProfile");
    if (logoutBtn) {
        // Убираем старые обработчики, чтобы не дублировались
        const newLogoutBtn = logoutBtn.cloneNode(true);
        logoutBtn.parentNode.replaceChild(newLogoutBtn, logoutBtn);
        newLogoutBtn.addEventListener("click", logoutUser);
    }
    
    modal.classList.add("active");
}

function openAuthModal(formType) {
    let modal = document.getElementById("authModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.className = "auth-modal";
        modal.id = "authModal";
        modal.innerHTML = `
            <div class="auth-modal-content">
                <span class="close-auth" id="closeAuthModal">&times;</span>
                <div id="loginForm">
                    <h2>🔐 Вход</h2>
                    <input type="email" id="loginEmail" class="auth-input" placeholder="Email">
                    <div class="error-message" id="loginEmailError"></div>
                    <input type="password" id="loginPassword" class="auth-input" placeholder="Пароль">
                    <div class="error-message" id="loginPasswordError"></div>
                    <button id="submitLogin" class="auth-submit-btn">Войти</button>
                    <div class="auth-switch">
                        Нет аккаунта? <a id="switchToRegister">Зарегистрироваться</a>
                    </div>
                </div>
                <div id="registerForm" style="display:none;">
                    <h2>📝 Регистрация</h2>
                    <input type="text" id="regName" class="auth-input" placeholder="Имя">
                    <div class="error-message" id="regNameError"></div>
                    <input type="email" id="regEmail" class="auth-input" placeholder="Email">
                    <div class="error-message" id="regEmailError"></div>
                    <input type="password" id="regPassword" class="auth-input" placeholder="Пароль (мин. 6 символов)">
                    <div class="error-message" id="regPasswordError"></div>
                    <input type="password" id="regConfirmPassword" class="auth-input" placeholder="Подтвердите пароль">
                    <div class="error-message" id="regConfirmError"></div>
                    <button id="submitRegister" class="auth-submit-btn">Зарегистрироваться</button>
                    <div class="auth-switch">
                        Уже есть аккаунт? <a id="switchToLogin">Войти</a>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        document.getElementById("closeAuthModal")?.addEventListener("click", closeAuthModalFunc);
        
        document.getElementById("submitRegister")?.addEventListener("click", () => {
            const name = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value;
            const confirm = document.getElementById("regConfirmPassword").value;
            
            if (!name) { showError("regNameError", "Введите имя!"); return; }
            else { hideError("regNameError"); }
            
            if (!email.includes("@")) { showError("regEmailError", "Email должен содержать @!"); return; }
            else if (users.some(u => u.email === email)) { showError("regEmailError", "Email уже зарегистрирован!"); return; }
            else { hideError("regEmailError"); }
            
            if (password.length < 6) { showError("regPasswordError", "Пароль минимум 6 символов!"); return; }
            else { hideError("regPasswordError"); }
            
            if (password !== confirm) { showError("regConfirmError", "Пароли не совпадают!"); return; }
            else { hideError("regConfirmError"); }
            
            const newUser = { id: Date.now(), name, email, password };
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));
            alert(`✅ Регистрация успешна! Добро пожаловать, ${name}!`);
            closeAuthModalFunc();
            document.getElementById("regName").value = "";
            document.getElementById("regEmail").value = "";
            document.getElementById("regPassword").value = "";
            document.getElementById("regConfirmPassword").value = "";
        });
        
        document.getElementById("submitLogin")?.addEventListener("click", () => {
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                localStorage.setItem("currentUser", JSON.stringify(user));
                updateAuthButtons();
                closeAuthModalFunc();
                alert(`✅ Добро пожаловать, ${user.name}!`);
                document.getElementById("loginEmail").value = "";
                document.getElementById("loginPassword").value = "";
                // Обновляем страницу для отображения состояния авторизации
                location.reload();
            } else {
                showError("loginEmailError", "Неверный email или пароль!");
            }
        });
        
        document.getElementById("switchToRegister")?.addEventListener("click", () => {
            document.getElementById("loginForm").style.display = "none";
            document.getElementById("registerForm").style.display = "block";
        });
        
        document.getElementById("switchToLogin")?.addEventListener("click", () => {
            document.getElementById("loginForm").style.display = "block";
            document.getElementById("registerForm").style.display = "none";
        });
    }
    
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    if (formType === "login") {
        if (loginForm) loginForm.style.display = "block";
        if (registerForm) registerForm.style.display = "none";
    } else {
        if (loginForm) loginForm.style.display = "none";
        if (registerForm) registerForm.style.display = "block";
    }
    modal.classList.add("active");
}

// ========== FETCH API ==========
async function fetchUsersFromAPI() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Ошибка загрузки');
        const usersData = await response.json();
        console.log("📡 Данные с сервера (JSONPlaceholder):", usersData.slice(0, 5));
        return usersData;
    } catch (error) {
        console.error("❌ Ошибка fetch:", error);
        return [];
    }
}

// ========== ЛАБОРАТОРНАЯ РАБОТА 9: НОВОСТИ (с возможностью удаления) ==========
// Базовые новости (если в localStorage пусто)
const defaultNews = [
    { id: 1, title: "Новая коллекция весна-лето 2025 уже в продаже", body: "Представляем вам новую коллекцию украшений, вдохновленную весенними цветами и нежными оттенками. В коллекции: кольца с сапфирами, серьги-гвоздики с фианитами и подвески-сердца." },
    { id: 2, title: "Скидка 20% на все серебряные украшения", body: "Только до конца месяца действует специальное предложение на серебряные украшения. Успейте приобрести по выгодной цене!" },
    { id: 3, title: "Мастер-класс по уходу за украшениями", body: "Приглашаем на бесплатный мастер-класс, где наши эксперты расскажут, как правильно чистить и хранить ювелирные изделия." },
    { id: 4, title: "Новинка: браслеты с натуральным жемчугом", body: "Пополнение в ассортименте! Элегантные браслеты с жемчугом — идеальный подарок для особенных моментов." },
    { id: 5, title: "Подарочные сертификаты теперь доступны", body: "Дарите близким возможность выбрать украшение самостоятельно. Подарочные сертификаты на любую сумму уже в продаже." },
    { id: 6, title: "Лучшие украшения для свадебного образа", body: "Свадебные коллекции: нежные серьги, изящные кольца и подвески, которые подчеркнут вашу красоту в этот важный день." },
    { id: 7, title: "Как выбрать идеальное обручальное кольцо", body: "Рассказываем о главных критериях выбора обручального кольца: проба золота, размер, огранка и дизайн." },
    { id: 8, title: "Тренды ювелирных украшений 2025", body: "В этом сезоне в моде минимализм, крупные камни и винтажные украшения. Узнайте, что будет популярно." },
    { id: 9, title: "Уход за золотыми украшениями", body: "Правильный уход продлит жизнь вашим украшениям. Чистка, хранение и бережное ношение — главные правила." }
];

// Загружаем новости из localStorage или используем defaultNews
let russianNews = JSON.parse(localStorage.getItem("jewelryNews")) || defaultNews;

// Сохраняем новости в localStorage
function saveNewsToLocalStorage() {
    localStorage.setItem("jewelryNews", JSON.stringify(russianNews));
}

// Функция для удаления новости
function deleteNews(newsId) {
    if (confirm("Вы уверены, что хотите удалить эту новость?")) {
        russianNews = russianNews.filter(news => news.id !== newsId);
        saveNewsToLocalStorage();
        
        // Очищаем контейнер
        const container = document.getElementById("postsContainer");
        if (container) container.innerHTML = "";
        
        // Сбрасываем пагинацию
        newsPage = 1;
        noMoreNews = false;
        
        // Обновляем кнопку
        const loadMoreBtn = document.getElementById("loadMoreBtn");
        if (loadMoreBtn) {
            loadMoreBtn.textContent = "📥 Загрузить ещё";
            loadMoreBtn.disabled = false;
        }
        
        loadNews();
        alert("✅ Новость удалена!");
    }
}

// Переменные для пагинации
let newsPage = 1;
let newsPerPage = 3;
let isLoadingNews = false;
let noMoreNews = false;

// Загрузка новостей
async function loadNews() {
    if (isLoadingNews || noMoreNews) return;
    
    isLoadingNews = true;
    const loadingIndicator = document.getElementById("loadingIndicator");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    
    if (loadingIndicator) loadingIndicator.style.display = "block";
    if (loadMoreBtn) loadMoreBtn.disabled = true;
    
    setTimeout(() => {
        const start = (newsPage - 1) * newsPerPage;
        const end = start + newsPerPage;
        const newPosts = russianNews.slice(start, end);
        
        if (newPosts.length === 0) {
            noMoreNews = true;
            if (loadMoreBtn) {
                loadMoreBtn.textContent = "📭 Новости закончились";
                loadMoreBtn.disabled = true;
            }
            if (loadingIndicator) loadingIndicator.style.display = "none";
            isLoadingNews = false;
            return;
        }
        
        displayNews(newPosts);
        newsPage++;
        
        if (newsPage > Math.ceil(russianNews.length / newsPerPage)) {
            noMoreNews = true;
            if (loadMoreBtn) {
                loadMoreBtn.textContent = "📭 Все новости загружены";
                loadMoreBtn.disabled = true;
            }
        }
        
        isLoadingNews = false;
        if (loadingIndicator) loadingIndicator.style.display = "none";
        if (loadMoreBtn && !noMoreNews) loadMoreBtn.disabled = false;
    }, 300);
}

// Отображение новостей
function displayNews(posts) {
    const container = document.getElementById("postsContainer");
    if (!container) return;
    
    const today = new Date();
    const formattedDate = today.toLocaleDateString('ru-RU', {
        day: 'numeric', month: 'long', year: 'numeric'
    });
    
    posts.forEach(post => {
        const postCard = document.createElement("div");
        postCard.className = "post-card";
        postCard.setAttribute("data-news-id", post.id);
        postCard.innerHTML = `
            <h3 class="post-title">📰 ${escapeHtml(post.title)}</h3>
            <p class="post-body">${escapeHtml(post.body)}</p>
            <div class="post-meta">
                <span class="post-id">💎 Ювелирные новости</span>
                <div class="post-actions">
                    <span class="post-date">📅 ${formattedDate}</span>
                    <button class="delete-news-btn" data-id="${post.id}">🗑 Удалить</button>
                </div>
            </div>
        `;
        container.appendChild(postCard);
    });
    
    // Добавляем обработчики для кнопок удаления
    document.querySelectorAll(".delete-news-btn").forEach(btn => {
        btn.addEventListener("click", function(e) {
            e.stopPropagation();
            const newsId = parseInt(this.getAttribute("data-id"));
            deleteNews(newsId);
        });
    });
}

// Функция для восстановления всех новостей
function resetAllNews() {
    if (confirm("Восстановить все удалённые новости?")) {
        russianNews = [...defaultNews];
        saveNewsToLocalStorage();
        
        const container = document.getElementById("postsContainer");
        if (container) container.innerHTML = "";
        
        newsPage = 1;
        noMoreNews = false;
        
        const loadMoreBtn = document.getElementById("loadMoreBtn");
        if (loadMoreBtn) {
            loadMoreBtn.textContent = "📥 Загрузить ещё";
            loadMoreBtn.disabled = false;
        }
        
        loadNews();
        alert("✅ Все новости восстановлены!");
    }
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener("DOMContentLoaded", function() {
    renderHorizontalRows();
    updateCartCount();
    setupPhoneFormatter();
    initCartModal();
    initCheckoutButtons();
    updateAuthButtons();
    fetchUsersFromAPI();
    
    // Лабораторная работа 9
    loadNews();
    
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", loadNews);
    }
    
    const resetNewsBtn = document.getElementById("resetNewsBtn");
    if (resetNewsBtn) {
        resetNewsBtn.addEventListener("click", resetAllNews);
    }
    
    window.addEventListener("click", (e) => {
        const authModal = document.getElementById("authModal");
        const profileModal = document.getElementById("profileModal");
        const todoModal = document.getElementById("todoModal");
        if (e.target === authModal) closeAuthModalFunc();
        if (e.target === profileModal) closeProfileModal();
        if (e.target === todoModal) closeTodoModal();
    });

    initTodoList();
    initReviews();
});

// ========== TO-DO LIST ==========
let todos = JSON.parse(localStorage.getItem("luxuryTodos")) || [];

function saveTodos() {
    localStorage.setItem("luxuryTodos", JSON.stringify(todos));
}

function renderTodos() {
    const list = document.getElementById("todoList");
    const stats = document.getElementById("todoStats");
    if (!list) return;

    list.innerHTML = "";

    if (todos.length === 0) {
        list.innerHTML = "<li style='text-align:center; color:#bbb; padding:16px 0; font-size:14px;'>Список задач пуст</li>";
    } else {
        todos.forEach((task) => {
            const li = document.createElement("li");
            li.classList.add("todo-item");
            if (task.done) li.classList.add("completed");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.classList.add("todo-checkbox");
            checkbox.checked = task.done;
            checkbox.addEventListener("change", () => toggleTodo(task.id));

            const span = document.createElement("span");
            span.classList.add("todo-text");
            span.textContent = task.text;

            const delBtn = document.createElement("button");
            delBtn.classList.add("todo-delete-btn");
            delBtn.textContent = "🗑";
            delBtn.title = "Удалить задачу";
            delBtn.addEventListener("click", () => deleteTodo(task.id));

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(delBtn);
            list.appendChild(li);
        });
    }

    if (stats) {
        const done = todos.filter(t => t.done).length;
        stats.textContent = todos.length > 0
            ? `Выполнено: ${done} / ${todos.length}`
            : "";
    }
}

function addTodo(text) {
    const task = {
        id: Date.now(),
        text: text,
        done: false
    };
    todos.push(task);
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function toggleTodo(id) {
    const task = todos.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTodos();
        renderTodos();
    }
}

async function fetchSampleTasks() {
    const btn = document.getElementById("loadSampleTasksBtn");
    const loadingMsg = document.getElementById("todoLoadingMsg");
    const errorEl = document.getElementById("todoError");

    if (btn) btn.disabled = true;
    if (loadingMsg) loadingMsg.style.display = "block";
    if (errorEl) errorEl.textContent = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);

        const data = await response.json();

        const added = await new Promise((resolve) => {
            let count = 0;
            data.forEach(item => {
                const alreadyExists = todos.some(t => t.text === item.title);
                if (!alreadyExists) {
                    todos.push({ id: Date.now() + Math.random(), text: item.title, done: item.completed });
                    count++;
                }
            });
            saveTodos();
            resolve(count);
        });

        renderTodos();
        if (errorEl) {
            errorEl.style.color = "#2e7d32";
            errorEl.textContent = `✅ Загружено ${added} новых задач`;
            setTimeout(() => {
                if (errorEl) { errorEl.textContent = ""; errorEl.style.color = "#e74c3c"; }
            }, 3000);
        }
    } catch (err) {
        if (errorEl) errorEl.textContent = `❌ Ошибка загрузки: ${err.message}`;
    } finally {
        if (loadingMsg) loadingMsg.style.display = "none";
        if (btn) btn.disabled = false;
    }
}

function openTodoModal() {
    const modal = document.getElementById("todoModal");
    if (modal) {
        modal.classList.add("active");
        renderTodos();
    }
}

function closeTodoModal() {
    const modal = document.getElementById("todoModal");
    if (modal) modal.classList.remove("active");
}

function initTodoList() {
    const todoForm = document.getElementById("todoForm");
    const todoInput = document.getElementById("todoInput");
    const errorEl = document.getElementById("todoError");
    const closeTodoBtn = document.getElementById("closeTodoModal");
    const loadSampleBtn = document.getElementById("loadSampleTasksBtn");

    if (todoForm) {
        todoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const value = todoInput ? todoInput.value.trim() : "";

            if (!value) {
                if (errorEl) errorEl.textContent = "⚠️ Задача не может быть пустой!";
                if (todoInput) todoInput.classList.add("input-error");
                return;
            }
            if (value.length < 3) {
                if (errorEl) errorEl.textContent = "⚠️ Задача должна быть не менее 3 символов!";
                if (todoInput) todoInput.classList.add("input-error");
                return;
            }

            if (errorEl) errorEl.textContent = "";
            if (todoInput) {
                todoInput.classList.remove("input-error");
                todoInput.value = "";
            }
            addTodo(value);
        });

        if (todoInput) {
            todoInput.addEventListener("input", () => {
                if (errorEl) errorEl.textContent = "";
                todoInput.classList.remove("input-error");
            });
        }
    }

    if (closeTodoBtn) {
        closeTodoBtn.addEventListener("click", closeTodoModal);
    }

    if (loadSampleBtn) {
        loadSampleBtn.addEventListener("click", fetchSampleTasks);
    }

    const todoNavLink = document.getElementById("todoNavLink");
    if (todoNavLink) {
        todoNavLink.addEventListener("click", (e) => {
            e.preventDefault();
            openTodoModal();
        });
    }
}

// ========== ОТЗЫВЫ ==========
const defaultReviews = [
    { id: 1, name: "Айгерим К.", text: "Заказала золотое кольцо — просто восторг! Качество на высоте, доставили быстро. Рекомендую всем!", rating: 5, date: "12 мая 2026" },
    { id: 2, name: "Мария С.", text: "Браслет с фианитами превзошёл все ожидания. Камни сияют невероятно, упаковка была красивой.", rating: 5, date: "3 мая 2026" },
    { id: 3, name: "Алина Т.", text: "Серьги с жемчугом — элегантные и нежные. Ношу каждый день, подруги завидуют!", rating: 4, date: "28 апр 2026" },
    { id: 4, name: "Дмитрий В.", text: "Купил подвеску-сердце для жены. Она была в восторге. Хорошее соотношение цены и качества.", rating: 4, date: "20 апр 2026" }
];

let reviews = JSON.parse(localStorage.getItem("luxuryReviews")) || defaultReviews;

function saveReviews() {
    localStorage.setItem("luxuryReviews", JSON.stringify(reviews));
}

function getStars(rating) {
    return "⭐".repeat(Number(rating));
}

function renderReviews() {
    const container = document.getElementById("reviewsContainer");
    if (!container) return;

    container.innerHTML = "";

    if (reviews.length === 0) {
        container.innerHTML = "<p style='text-align:center; color:#bbb; grid-column:1/-1; padding:20px;'>Отзывов пока нет. Будьте первым!</p>";
        return;
    }

    reviews.forEach(review => {
        const card = document.createElement("div");
        card.classList.add("review-card");

        const initial = escapeHtml(review.name).charAt(0).toUpperCase();
        const isOwner = currentUser && review.userId && currentUser.id === review.userId;

        card.innerHTML = `
            ${isOwner ? `<button class="review-delete-btn" data-id="${review.id}" title="Удалить мой отзыв">✕</button>` : ""}
            <div class="review-card-top">
                <div class="review-avatar">${initial}</div>
                <div>
                    <div class="review-author">${escapeHtml(review.name)}</div>
                    <div class="review-stars">${getStars(review.rating)}</div>
                </div>
            </div>
            <p class="review-body">${escapeHtml(review.text)}</p>
            <div class="review-date">${escapeHtml(review.date)}</div>
        `;

        if (isOwner) {
            card.querySelector(".review-delete-btn").addEventListener("click", function () {
                const idToDelete = parseInt(this.getAttribute("data-id"));
                if (confirm("Удалить ваш отзыв?")) {
                    reviews = reviews.filter(r => r.id !== idToDelete);
                    saveReviews();
                    renderReviews();
                }
            });
        }

        container.appendChild(card);
    });
}

function initReviews() {
    renderReviews();

    const nameField = document.getElementById("reviewName");
    if (nameField && currentUser) {
        nameField.value = currentUser.name;
    }

    const reviewForm = document.getElementById("reviewForm");
    if (!reviewForm) return;

    reviewForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameInput = document.getElementById("reviewName");
        const textInput = document.getElementById("reviewText");
        const ratingInput = document.getElementById("reviewRating");
        const nameError = document.getElementById("reviewNameError");
        const textError = document.getElementById("reviewTextError");

        let valid = true;

        const name = nameInput ? nameInput.value.trim() : "";
        const text = textInput ? textInput.value.trim() : "";
        const rating = ratingInput ? ratingInput.value : "5";

        if (!name) {
            if (nameError) nameError.textContent = "⚠️ Введите ваше имя";
            if (nameInput) nameInput.classList.add("input-error");
            valid = false;
        } else if (name.length < 2) {
            if (nameError) nameError.textContent = "⚠️ Имя должно быть не менее 2 символов";
            if (nameInput) nameInput.classList.add("input-error");
            valid = false;
        } else {
            if (nameError) nameError.textContent = "";
            if (nameInput) nameInput.classList.remove("input-error");
        }

        if (!text) {
            if (textError) textError.textContent = "⚠️ Напишите ваш отзыв";
            if (textInput) textInput.classList.add("input-error");
            valid = false;
        } else if (text.length < 10) {
            if (textError) textError.textContent = "⚠️ Отзыв должен быть не менее 10 символов";
            if (textInput) textInput.classList.add("input-error");
            valid = false;
        } else {
            if (textError) textError.textContent = "";
            if (textInput) textInput.classList.remove("input-error");
        }

        if (!valid) return;

        const today = new Date();
        const dateStr = today.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });

        const newReview = {
            id: Date.now(),
            name: name,
            text: text,
            rating: rating,
            date: dateStr,
            userId: currentUser ? currentUser.id : null
        };

        reviews.unshift(newReview);
        saveReviews();
        renderReviews();

        if (nameInput) nameInput.value = currentUser ? currentUser.name : "";
        if (textInput) textInput.value = "";
        if (ratingInput) ratingInput.value = "5";

        const formWrap = document.querySelector(".review-form-wrap");
        if (formWrap) {
            formWrap.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        const submitBtn = document.querySelector(".review-submit-btn");
        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "✅ Отзыв отправлен!";
            submitBtn.disabled = true;
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2500);
        }
    });

    const nameInput = document.getElementById("reviewName");
    const textInput = document.getElementById("reviewText");
    if (nameInput) {
        nameInput.addEventListener("input", () => {
            document.getElementById("reviewNameError").textContent = "";
            nameInput.classList.remove("input-error");
        });
    }
    if (textInput) {
        textInput.addEventListener("input", () => {
            document.getElementById("reviewTextError").textContent = "";
            textInput.classList.remove("input-error");
        });
    }
}