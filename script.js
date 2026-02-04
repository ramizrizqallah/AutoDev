// Cart management system
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCartUI();
    }

    setupEventListeners() {
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.addToCart(e));
        });

        // Cart menu controls
        const cartIcon = document.getElementById('cartIcon');
        const closeCartBtn = document.getElementById('closeCartBtn');
        const cartMenu = document.getElementById('cartMenu');

        cartIcon.addEventListener('click', () => this.toggleCartMenu());
        closeCartBtn.addEventListener('click', () => this.closeCartMenu());

        // Close cart when clicking outside
        document.addEventListener('click', (e) => {
            if (!cartMenu.contains(e.target) && !cartIcon.contains(e.target)) {
                this.closeCartMenu();
            }
        });

        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        checkoutBtn.addEventListener('click', () => this.checkout());
    }

    addToCart(e) {
        const btn = e.target;
        const productId = btn.getAttribute('data-product-id');
        const productName = btn.getAttribute('data-product-name');
        const productPrice = parseFloat(btn.getAttribute('data-product-price'));

        const existingProduct = this.cart.find(item => item.id === productId);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            this.cart.push({
                id: productId,
                name: this.sanitizeText(productName),
                price: productPrice,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartUI();
        this.showAddedNotification(btn);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartUI();
    }

    updateQuantity(productId, change) {
        const product = this.cart.find(item => item.id === productId);
        if (product) {
            product.quantity += change;
            if (product.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    updateCartUI() {
        this.updateCartBadge();
        this.renderCartItems();
        this.updateCartTotal();
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        
        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
            return;
        }

        cartItemsContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" data-product-id="${item.id}" data-action="increase">+</button>
                </div>
                <button class="remove-btn" data-product-id="${item.id}">Remove</button>
            </div>
        `).join('');

        // Add event listeners to quantity and remove buttons
        cartItemsContainer.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.getAttribute('data-product-id');
                const action = e.target.getAttribute('data-action');
                const change = action === 'increase' ? 1 : -1;
                this.updateQuantity(productId, change);
            });
        });

        cartItemsContainer.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.getAttribute('data-product-id');
                this.removeFromCart(productId);
            });
        });
    }

    updateCartTotal() {
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        document.getElementById('cartTotal').textContent = `Total: $${total.toFixed(2)}`;
    }

    toggleCartMenu() {
        const cartMenu = document.getElementById('cartMenu');
        cartMenu.classList.toggle('open');
        cartMenu.setAttribute('aria-hidden', cartMenu.classList.contains('open') ? 'false' : 'true');
    }

    closeCartMenu() {
        const cartMenu = document.getElementById('cartMenu');
        cartMenu.classList.remove('open');
        cartMenu.setAttribute('aria-hidden', 'true');
    }

    checkout() {
        if (this.cart.length === 0) {
            alert('Your cart is empty');
            return;
        }
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`Proceeding to checkout. Total: $${total.toFixed(2)}`);
        this.clearCart();
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
        this.closeCartMenu();
    }

    saveCart() {
        sessionStorage.setItem('cart', JSON.stringify(this.cart));
    }

    loadCart() {
        const saved = sessionStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    sanitizeText(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showAddedNotification(btn) {
        const originalText = btn.textContent;
        btn.textContent = 'Added! ✓';
        btn.style.backgroundColor = '#27ae60';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 1500);
    }
}

// Initialize cart manager
const cartManager = new CartManager();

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

// Add scroll animation for project cards
const projectCards = document.querySelectorAll('.project-card');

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

projectCards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});
