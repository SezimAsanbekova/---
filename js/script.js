// ========== ТОВАРЫ ==========
const products = [
    // БРАСЛЕТЫ (6 штук)
    { id: 1, name: "Золотой браслет", category: "bracelet", price: 15990, image: "images/золотой браслет.jpg", desc: "585 проба" },
    { id: 2, name: "Серебряный браслет", category: "bracelet", price: 8990, image: "images/серебристый браслет .jpg", desc: "925 проба" },
    { id: 3, name: "Браслет с фианитами", category: "bracelet", price: 12990, image: "images/браслет с фианитами.jpg", desc: "26 камней" },
    { id: 4, name: "Теннисный браслет", category: "bracelet", price: 24990, image: "images/теннисный браслет.jpg", desc: "С бриллиантами" },
    { id: 5, name: "Браслет-цепочка", category: "bracelet", price: 6990, image: "images/браслет-цепочка.jpg", desc: "Плетение \"Панцирь\"" },
    { id: 6, name: "Браслет с сердечками", category: "bracelet", price: 9990, image: "images/браслет с сердечками.jpg", desc: "Романтичный" },
    
    // КОЛЬЦА (6 штук)
    { id: 7, name: "Обручальное кольцо", category: "ring", price: 18990, image: "images/обручальное кольцо.jpg", desc: "Золото 750" },
    { id: 8, name: "Кольцо с бриллиантом", category: "ring", price: 45990, image: "images/кольцо с бриллиантом.jpg", desc: "0.5 карата" },
    { id: 9, name: "Серебряное кольцо", category: "ring", price: 5990, image: "images/серебряное кольцо.jpg", desc: "С родированием" },
    { id: 10, name: "Кольцо с сапфиром", category: "ring", price: 35990, image: "images/кольцо с сапфиром.jpg", desc: "Синий сапфир" },
    { id: 11, name: "Кольцо-печатка", category: "ring", price: 12990, image: "images/кольцо-печатка.jpg", desc: "Мужское" },
    { id: 12, name: "Кольцо с топазом", category: "ring", price: 14990, image: "images/кольцо с топазом.jpg", desc: "Голубой топаз" },
    
    // ОЖЕРЕЛЬЯ (6 штук)
    { id: 13, name: "Жемчужное ожерелье", category: "necklace", price: 29990, image: "images/жемчужное ожерелье.jpg", desc: "Натуральный жемчуг" },
    { id: 14, name: "Золотая цепь", category: "necklace", price: 15990, image: "images/золотая цепь.jpg", desc: "585 проба" },
    { id: 15, name: "Ожерелье с кулоном", category: "necklace", price: 19990, image: "images/ожерелье с кулоном.jpg", desc: "Сердце" },
    { id: 16, name: "Колье с камнями", category: "necklace", price: 39990, image: "images/колье с камнями.jpg", desc: "Премиум" },
    { id: 17, name: "Серебряное ожерелье", category: "necklace", price: 8990, image: "images/серебряное ожерелье.jpg", desc: "925 проба" },
    { id: 18, name: "Ожерелье-чокер", category: "necklace", price: 11990, image: "images/ожерелье-чокер.jpg", desc: "С кристаллами" },
    
    // СЕРЬГИ (6 штук)
    { id: 19, name: "Золотые серьги", category: "earring", price: 12990, image: "images/золотые серьги.jpg", desc: "Классика" },
    { id: 20, name: "Серьги-гвоздики", category: "earring", price: 7990, image: "images/серьги-гвоздики.jpg", desc: "С фианитами" },
    { id: 21, name: "Длинные серьги", category: "earring", price: 15990, image: "images/длинные серьги.jpg", desc: "Подвесные" },
    { id: 22, name: "Серьги-кольца", category: "earring", price: 9990, image: "images/серьги-кольца.jpg", desc: "Трендовые" },
    { id: 23, name: "Серебряные серьги", category: "earring", price: 5990, image: "images/серебряные серьги.jpg", desc: "С камнями" },
    { id: 24, name: "Серьги с жемчугом", category: "earring", price: 18990, image: "images/серьги с жемчугом.jpg", desc: "Элегантные" },
    
    // ПОДВЕСКИ (6 штук)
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

// ========== ФОРМА ОФОРМЛЕНИЯ ==========
function showCheckoutForm() {
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const submitBtn = document.getElementById("submitOrderBtn");
    
    if (checkoutForm) checkoutForm.style.display = "block";
    if (checkoutBtn) checkoutBtn.style.display = "none";
    if (submitBtn) submitBtn.style.display = "block";
}

function submitOrder() {
    const firstName = document.getElementById("firstName")?.value.trim();
    const lastName = document.getElementById("lastName")?.value.trim();
    let phone = document.getElementById("phone")?.value.trim();
    
    if (!firstName) { alert("Пожалуйста, введите ваше имя!"); return; }
    if (!lastName) { alert("Пожалуйста, введите вашу фамилию!"); return; }
    if (!phone) { alert("Пожалуйста, введите номер телефона!"); return; }
    
    // Очищаем телефон от пробелов
    phone = phone.replace(/\s/g, "");
    
    // Форматирование: если начинается с 0, добавляем +996
    if (phone.length === 10 && phone.startsWith("0")) {
        phone = "+996" + phone;
    } else if (phone.length === 9 && !phone.startsWith("+")) {
        phone = "+996" + phone;
    } else if (phone.length === 12 && phone.startsWith("996")) {
        phone = "+" + phone;
    } else if (phone.length === 13 && phone.startsWith("+996")) {
        // уже правильно
    } else if (phone.length === 9) {
        phone = "+996" + phone;
    } else if (!phone.startsWith("+")) {
        phone = "+996" + phone;
    }
    
    // Проверка формата +996XXXXXXXXX (13 символов)
    const phoneRegex = /^\+996\d{9}$/;
    if (!phoneRegex.test(phone)) {
        alert("Пожалуйста, введите номер в формате: +996 707 000 000");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const itemsList = cart.map(item => `${item.name} - ${item.quantity} шт. (${(item.price * (item.quantity || 1)).toLocaleString()} сом)`).join("\n");
    
    alert(`✅ ЗАКАЗ ОФОРМЛЕН!\n\n📋 Данные клиента:\n👤 Имя: ${firstName}\n👤 Фамилия: ${lastName}\n📞 Телефон: ${phone}\n\n🛍 Товары:\n${itemsList}\n\n💰 Итог: ${total.toLocaleString()} сом\n\n📞 Наши менеджеры свяжутся с вами в ближайшее время!`);
    
    cart = [];
    saveCart();
    
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("phone").value = "";
    
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const submitBtn = document.getElementById("submitOrderBtn");
    
    if (checkoutForm) checkoutForm.style.display = "none";
    if (checkoutBtn) checkoutBtn.style.display = "block";
    if (submitBtn) submitBtn.style.display = "none";
    
    const cartModal = document.getElementById("cartModal");
    if (cartModal) cartModal.classList.remove("active");
    renderCart();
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
const cartModal = document.getElementById("cartModal");
const cartIcon = document.getElementById("cartIcon");
const closeCart = document.getElementById("closeCart");

if (cartIcon) {
    cartIcon.addEventListener("click", () => {
        const checkoutForm = document.getElementById("checkoutForm");
        const checkoutBtn = document.getElementById("checkoutBtn");
        const submitBtn = document.getElementById("submitOrderBtn");
        if (checkoutForm) checkoutForm.style.display = "none";
        if (checkoutBtn) checkoutBtn.style.display = "block";
        if (submitBtn) submitBtn.style.display = "none";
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
    });
}

if (cartModal) {
    cartModal.addEventListener("click", (e) => {
        if (e.target === cartModal) cartModal.classList.remove("active");
    });
}

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Корзина пуста! Добавьте товары для оформления заказа.");
        } else {
            showCheckoutForm();
        }
    });
}

const submitOrderBtn = document.getElementById("submitOrderBtn");
if (submitOrderBtn) {
    submitOrderBtn.addEventListener("click", () => {
        submitOrder();
    });
}

// ========== BURGER ==========
const burger = document.getElementById("burger");
const nav = document.querySelector(".nav");

if (burger) {
    burger.addEventListener("click", () => {
        if (nav) nav.classList.toggle("active");
    });
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
renderHorizontalRows();
updateCartCount();
setupPhoneFormatter();