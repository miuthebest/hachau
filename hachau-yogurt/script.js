// Product Data - 6 Items (1 Available + 5 Unavailable)
const products = [
    {
        id: 1,
        name: "Sữa Chua Nguyên Bản (Lốc 3 Lọ Nhỏ)",
        description: "100% lên men tự nhiên từ sữa tươi, ngậy béo vị nguyên bản. An toàn vệ sinh, giữ trọn vị ngon.",
        price: 32000,
        image: "assets/images/mascot-box.png",
        badge: "BÁN CHẠY",
        available: true
    },
    {
        id: 2,
        name: "Chưa có mặt hàng",
        description: "Đội ngũ Hạ Châu đang tích cực nghiên cứu và sáng tạo thêm hương vị mới.",
        priceText: "???",
        image: "assets/images/mascot-hero.png",
        badge: "SẮP RA MẮT",
        available: false
    },
    {
        id: 3,
        name: "Chưa có mặt hàng",
        description: "Đội ngũ Hạ Châu đang tích cực nghiên cứu và sáng tạo thêm hương vị mới.",
        priceText: "???",
        image: "assets/images/mascot-hero.png",
        badge: "SẮP RA MẮT",
        available: false
    },
    {
        id: 4,
        name: "Chưa có mặt hàng",
        description: "Đội ngũ Hạ Châu đang tích cực nghiên cứu và sáng tạo thêm hương vị mới.",
        priceText: "???",
        image: "assets/images/mascot-hero.png",
        badge: "SẮP RA MẮT",
        available: false
    },
    {
        id: 5,
        name: "Chưa có mặt hàng",
        description: "Đội ngũ Hạ Châu đang tích cực nghiên cứu và sáng tạo thêm hương vị mới.",
        priceText: "???",
        image: "assets/images/mascot-hero.png",
        badge: "SẮP RA MẮT",
        available: false
    },
    {
        id: 6,
        name: "Chưa có mặt hàng",
        description: "Đội ngũ Hạ Châu đang tích cực nghiên cứu và sáng tạo thêm hương vị mới.",
        priceText: "???",
        image: "assets/images/mascot-hero.png",
        badge: "SẮP RA MẮT",
        available: false
    }
];

// State
let cart = [];

// DOM Elements
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const checkoutTotalPrice = document.getElementById('checkout-total-price');
const successMessage = document.getElementById('success-message');
const closeSuccessBtn = document.getElementById('close-success');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');

// Format Currency
const formatMoney = (amount) => {
    return amount.toLocaleString('vi-VN') + 'đ';
};

// Render 6-Card Product Grid
const renderProducts = () => {
    const productGrid = document.getElementById('product-grid-6');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('grid-product-card');
        if (!product.available) {
            card.classList.add('unavailable-card');
        }
        
        card.innerHTML = `
            <div class="grid-card-top-badge">${product.badge}</div>
            <div class="grid-card-img-wrap">
                <img src="${product.image}" alt="${product.name}" class="grid-card-img">
            </div>
            <div class="grid-card-body">
                <div class="grid-card-dashed-box">
                    <h3 class="grid-card-title">${product.name}</h3>
                    <p class="grid-card-desc">${product.description}</p>
                </div>
                ${product.available ? 
                    `<button class="grid-card-price-btn" onclick="addToCart(${product.id})">
                        <span class="price-val">${formatMoney(product.price)}</span>
                        <span class="btn-action-text">Thêm vào giỏ</span>
                     </button>` : 
                    `<div class="grid-card-price-btn disabled">
                        <span class="price-val">???</span>
                        <span class="btn-action-text">Chưa ra mắt</span>
                     </div>`
                }
            </div>
        `;
        
        productGrid.appendChild(card);
    });
};

// Add to Cart
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId && p.available);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    openCart();
};

// Update Cart UI
const updateCartUI = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Giỏ hàng của bạn đang trống.</p>';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            
            itemEl.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${formatMoney(item.price)}</div>
                    <div class="cart-item-controls">
                        <div class="cart-item-qty">
                            <button onclick="updateCartItemQty(${item.id}, -1)">-</button>
                            <input type="text" value="${item.quantity}" readonly>
                            <button onclick="updateCartItemQty(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Xóa</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }
    
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = formatMoney(totalAmount);
    checkoutTotalPrice.textContent = formatMoney(totalAmount);
};

// Update Item Quantity in Cart
window.updateCartItemQty = (productId, change) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQty = item.quantity + change;
        if (newQty > 0) {
            item.quantity = newQty;
        } else {
            removeFromCart(productId);
            return;
        }
        updateCartUI();
    }
};

// Remove Item from Cart
window.removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// Open & Close Cart
const openCart = () => {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeCart = () => {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
};

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Checkout Flow
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        closeCart();
        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
});

closeCheckoutBtn.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    checkoutModal.classList.remove('active');
    successMessage.classList.add('active');
    
    cart = [];
    updateCartUI();
    checkoutForm.reset();
});

closeSuccessBtn.addEventListener('click', () => {
    successMessage.classList.remove('active');
    document.body.style.overflow = '';
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
});

closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Category Tab Switching Interaction
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-item')) {
        document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
        e.target.classList.add('active');
    }
});

// Story Card Collapsible Toggle Interaction
const storyCard = document.getElementById('story-toggle-card');
const storyBtnText = document.getElementById('story-btn-text');
const storyChevron = document.getElementById('story-chevron');

if (storyCard) {
    storyCard.addEventListener('click', () => {
        storyCard.classList.toggle('expanded');
        const isExpanded = storyCard.classList.contains('expanded');
        if (storyBtnText) {
            storyBtnText.textContent = isExpanded ? 'Thu Gọn Câu Chuyện' : 'Khám Phá Câu Chuyện';
        }
        if (storyChevron) {
            storyChevron.style.transform = isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
        }
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});
