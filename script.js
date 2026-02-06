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

// Cart state management
const cart = {
    items: [],
    
    addItem(productId, productName, productPrice) {
        const existingItem = this.items.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push({
                id: productId,
                name: productName,
                price: parseFloat(productPrice),
                quantity: 1
            });
        }
        this.updateUI();
    },
    
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updateUI();
    },
    
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.updateUI();
        }
    },
    
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },
    
    updateUI() {
        this.updateBadge();
        this.updateCartMenu();
    },
    
    updateBadge() {
        const badge = document.getElementById('cartBadge');
        const count = this.getItemCount();
        badge.textContent = count;
    },
    
    updateCartMenu() {
        const cartItemsDiv = document.getElementById('cartItems');
        const cartTotalSpan = document.getElementById('cartTotal');
        
        if (this.items.length === 0) {
            cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotalSpan.textContent = '$0.00';
            return;
        }
        
        cartItemsDiv.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${this.escapeHtml(item.name)}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="cart-item-qty-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span>${item.quantity}</span>
                    <button class="cart-item-qty-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="cart-item-remove" onclick="cart.removeItem(${item.id})">✕</button>
                </div>
            </div>
        `).join('');
        
        cartTotalSpan.textContent = '$' + this.getTotal().toFixed(2);
    },
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// Add to Cart button event listeners
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const productId = parseInt(this.dataset.productId);
        const productName = this.dataset.productName;
        const productPrice = this.dataset.productPrice;
        
        cart.addItem(productId, productName, productPrice);
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = 'Added!';
        this.style.backgroundColor = '#27ae60';
        setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = '';
        }, 1500);
    });
});

// Cart menu toggle
const cartBtn = document.getElementById('cartBtn');
const cartMenu = document.getElementById('cartMenu');
const closeCartBtn = document.getElementById('closeCartBtn');

cartBtn.addEventListener('click', function() {
    cartMenu.classList.toggle('open');
});

closeCartBtn.addEventListener('click', function() {
    cartMenu.classList.remove('open');
});

// Close cart menu when clicking outside
document.addEventListener('click', function(e) {
    if (!cartMenu.contains(e.target) && !cartBtn.contains(e.target)) {
        cartMenu.classList.remove('open');
    }
});

// Checkout button
document.querySelector('.checkout-btn').addEventListener('click', function() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Total: $' + cart.getTotal().toFixed(2));
    cart.items = [];
    cart.updateUI();
    cartMenu.classList.remove('open');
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
