// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CART SYSTEM =====
class CartManager {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.cartIcon = document.getElementById('cartIcon');
        this.cartMenu = document.getElementById('cartMenu');
        this.cartBadge = document.getElementById('cartBadge');
        this.cartItemsList = document.getElementById('cartItemsList');
        this.closeCartBtn = document.getElementById('closeCartBtn');
        this.checkoutBtn = document.getElementById('checkoutBtn');
        this.cartTotalPrice = document.getElementById('cartTotalPrice');

        this.setupEventListeners();
        this.renderCart();
    }

    setupEventListeners() {
        // Cart icon toggle
        this.cartIcon.addEventListener('click', () => this.toggleCart());
        this.closeCartBtn.addEventListener('click', () => this.toggleCart());

        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.addToCart(e));
        });

        // Checkout button
        this.checkoutBtn.addEventListener('click', () => this.checkout());
    }

    addToCart(e) {
        const btn = e.target;
        const productId = btn.getAttribute('data-product-id');
        const productName = btn.getAttribute('data-product-name');
        const productPrice = parseFloat(btn.getAttribute('data-product-price'));

        // Sanitize product name to prevent XSS
        const sanitizedName = this.sanitizeInput(productName);

        const existingItem = this.cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: productId,
                name: sanitizedName,
                price: productPrice,
                quantity: 1
            });
        }

        this.renderCart();
        this.updateBadge();
        
        // Visual feedback
        btn.textContent = 'Added!';
        setTimeout(() => { btn.textContent = 'Add to Cart'; }, 1500);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.renderCart();
        this.updateBadge();
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            const newQuantity = parseInt(quantity, 10);
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = newQuantity;
                this.renderCart();
                this.updateBadge();
            }
        }
    }

    renderCart() {
        if (this.cart.length === 0) {
            this.cartItemsList.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
            this.checkoutBtn.disabled = true;
        } else {
            this.cartItemsList.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <p class="cart-item-name">${item.name}</p>
                        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease">−</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" data-product-id="${item.id}" min="1">
                        <button class="quantity-btn" data-product-id="${item.id}" data-action="increase">+</button>
                    </div>
                    <button class="remove-item-btn" data-product-id="${item.id}">Remove</button>
                </div>
            `).join('');

            // Setup quantity controls
            document.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = e.target.getAttribute('data-product-id');
                    const action = e.target.getAttribute('data-action');
                    const item = this.cart.find(i => i.id === productId);
                    const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
                    this.updateQuantity(productId, newQuantity);
                });
            });

            document.querySelectorAll('.quantity-input').forEach(input => {
                input.addEventListener('change', (e) => {
                    const productId = e.target.getAttribute('data-product-id');
                    this.updateQuantity(productId, e.target.value);
                });
            });

            document.querySelectorAll('.remove-item-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const productId = e.target.getAttribute('data-product-id');
                    this.removeFromCart(productId);
                });
            });

            this.checkoutBtn.disabled = false;
        }

        this.updateTotal();
    }

    updateBadge() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        this.cartBadge.textContent = totalItems;
    }

    updateTotal() {
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        this.cartTotalPrice.textContent = `$${total.toFixed(2)}`;
    }

    toggleCart() {
        this.cartMenu.classList.toggle('active');
    }

    checkout() {
        if (this.cart.length === 0) return;
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`Thank you for your purchase! Total: $${total.toFixed(2)}`);
        this.cart = [];
        this.renderCart();
        this.updateBadge();
        this.toggleCart();
    }

    sanitizeInput(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }
}

// Initialize cart manager
const cartManager = new CartManager();


// CTA Button interaction
const ctaButton = document.getElementById('ctaButton');
ctaButton.addEventListener('click', function() {
    const projectsSection = document.getElementById('projects');
    projectsSection.scrollIntoView({ behavior: 'smooth' });
    alert('Ready to explore? Check out our featured projects!');
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.children[0].value;
    const email = contactForm.children[1].value;
    const message = contactForm.children[2].value;
    
    // Simple validation
    if (name && email && message) {
        // Simulate form submission
        formMessage.textContent = `Thanks ${name}! Your message has been sent. We'll get back to you soon.`;
        formMessage.classList.add('success');
        formMessage.classList.remove('error');
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    } else {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
    }
});

// Add scroll animation for project and product cards
const projectCards = document.querySelectorAll('.project-card');
const productCards = document.querySelectorAll('.product-card');
const allCards = [...projectCards, ...productCards];

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

allCards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});
