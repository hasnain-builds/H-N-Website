// ========== Data =========
const productsData = [
    {
        id: 1,
        name: 'Chocolate Cookies',
        price: 18,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=300&fit=crop',
        desc: 'Classic chocolate chip cookies with premium cocoa',
        rating: 4.8
    },
    {
        id: 2,
        name: 'Berry Croissant',
        price: 12,
        image: 'https://www.sidechef.com/recipe/158433bc-828a-4483-bc46-fe135ea4c7e4.jpeg?d=1408x1120',
        desc: 'Crispy croissant filled with fresh berries',
        rating: 4.6
    },
    {
        id: 3,
        name: 'Velvet Cake',
        price: 23,
        image: 'https://www.warmoven.in/cdn/shop/files/heartfelt_red_velvet_cake.jpg?v=1749833349&width=1080',
        desc: 'Rich and creamy red velvet cake',
        rating: 4.9
    },
    {
        id: 4,
        name: 'Chocolate Crown',
        price: 23,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop',
        desc: 'Decadent chocolate crown on sale',
        rating: 4.7
    },
    {
        id: 5,
        name: 'Vanilla Cupcakes',
        price: 15,
        image: 'https://www.allrecipes.com/thmb/i9KCEbxUGQ1Sa4F7Gts7SGBOpoM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/157877-vanilla-cupcakes-ddmfs-4X3-0397-59653731be1d4769969698e427d7f5bc.jpg',
        desc: 'Assorted flavored gourmet cupcakes',
        rating: 4.5
    },
    {
        id: 6,
        name: 'Strawberry Tart',
        price: 16,
        image: 'https://www.pamperedchef.com/iceberg/com/recipe/39470-lg.jpg',
        desc: 'Fresh strawberry artisan tart',
        rating: 4.7
    }
];

const recipesData = [
    {
        id: 1,
        title: 'Homemade Chocolate Doughnuts',
        time: '45 minutes',
        difficulty: 'Easy',
        icon: '🍫',
        image: 'https://i2.wp.com/www.penniesintopearls.com/wp-content/uploads/2015/12/Triple-Chocolate-Brownie-Bundt-Cakes-2.jpg',
        desc: 'Learn to make delicious Chocolate Doughnuts'
    },
    {
        id: 2,
        title: 'French Macarons',
        time: '2 hours',
        difficulty: 'Hard',
        icon: '🎨',
        image: 'https://cloudykitchen.com/wp-content/uploads/2020/08/img_5f3f97fb341f4.jpg',
        desc: 'Master the art of delicate macarons'
    },
    {
        id: 3,
        title: 'Cheesecake Paradise',
        time: '3 hours',
        difficulty: 'Medium',
        icon: '🍰',
        image: 'https://cheesecake-paradise-v1771535503.websitepro-cdn.com/wp-content/uploads/2024/07/cake-06-3-2.png',
        desc: 'Creamy NY style cheesecake recipe'
    },
    {
        id: 4,
        title: 'Crème Brûlée',
        time: '1 hour',
        difficulty: 'Medium',
        icon: '✨',
        image: 'https://barefeetinthekitchen.com/wp-content/uploads/2025/04/Creme-Brulee-BFK-9-1-of-1.jpg',
        desc: 'Classic French custard dessert'
    }
];

// ========== Cart Management =========
let cart = [];

class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateUI();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.qty += 1;
        } else {
            this.items.push({
                ...product,
                qty: 1
            });
        }

        this.save();
        this.updateUI();
        this.showNotification(`${product.name} added to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateUI();
    }

    updateQty(productId, qty) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.qty = Math.max(1, qty);
            this.save();
            this.updateUI();
        }
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    }

    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateUI() {
        const cartCount = this.items.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById('cartCount').textContent = cartCount;
        this.renderCart();
    }

    renderCart() {
        const cartItemsContainer = document.getElementById('cartItems');

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            document.getElementById('cartTotal').textContent = '$0.00';
            return;
        }

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" style="width:60px; height:60px; object-fit:cover; border-radius:8px;">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="cartManager.updateQty(${item.id}, ${item.qty - 1})">−</button>
                        <span style="min-width: 30px; text-align: center;">${item.qty}</span>
                        <button class="qty-btn" onclick="cartManager.updateQty(${item.id}, ${item.qty + 1})">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="cartManager.removeItem(${item.id})">Remove</button>
            </div>
        `).join('');

        document.getElementById('cartTotal').textContent = `$${this.getTotal().toFixed(2)}`;
    }

    checkout() {
        if (this.items.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const total = this.getTotal().toFixed(2);
        alert(`Order placed successfully! Total: $${total}\n\nThank you for ordering from Sweet Heavens!`);
        this.items = [];
        this.save();
        this.updateUI();
        this.closeCart();
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background-color: var(--primary-green);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    openCart() {
        document.getElementById('cartModal').classList.add('active');
    }

    closeCart() {
        document.getElementById('cartModal').classList.remove('active');
    }
}

// ========== Initialize Cart =========
const cartManager = new Cart();

// ========== DOM Elements =========
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const productsGrid = document.getElementById('productsGrid');
const recipesGrid = document.getElementById('recipesGrid');
const cartModal = document.getElementById('cartModal');

// ========== Event Listeners =========
cartBtn.addEventListener('click', () => {
    cartManager.openCart();
});

closeCartBtn.addEventListener('click', () => {
    cartManager.closeCart();
});

checkoutBtn.addEventListener('click', () => {
    cartManager.checkout();
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartManager.closeCart();
    }
});

// ========== Render Products =========
function renderProducts() {
    productsGrid.innerHTML = productsData.map(product => `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-rating">⭐ ${product.rating}</div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="cartManager.addItem({
                    id: ${product.id},
                    name: '${product.name}',
                    price: ${product.price},
                    image: '${product.image}'
                })">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// ========== Render Recipes =========
function renderRecipes() {
    recipesGrid.innerHTML = recipesData.map(recipe => `
        <div class="recipe-card">
            <div class="recipe-image">${recipe.image ? `<img src="${recipe.image}" alt="${recipe.title}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">` : recipe.icon}</div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-time">⏱️ ${recipe.time}</p>
                <p class="recipe-desc">${recipe.desc}</p>
                <span class="recipe-difficulty">${recipe.difficulty}</span>
            </div>
        </div>
    `).join('');
    const recipe={
        title:"🍫 Homemade Chocolate Brownies"
    };
    const title =recipe.title.replace('🍫',"<img src='https://simply-delicious-food.com/wp-content/uploads/2016/01/Triple-chocolate-coconut-brownies-4.jpg.webp' alt='Chocolate Brownies'>");
    document.getElementById('title').innerHTML=title;
}

// ========== Navigation Active State =========
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 50) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== Animations =========
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Mobile Menu =========
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// ========== Smooth Scroll for Navigation =========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            navMenu.style.display = 'none';
        }
    });
});

// ========== Initialize on Page Load =========
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderRecipes();
});
