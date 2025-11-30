// Modern E-Commerce JavaScript for Precision Printers
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavigation();
    initAnimations();
    initCart();
    initForms();
    initProductsPage();
    addDynamicStyles();
    
    // ============================================
    // NAVIGATION
    // ============================================
    function initNavigation() {
        const navbar = document.querySelector('.navbar');
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ============================================
    // ANIMATIONS
    // ============================================
    function initAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements for scroll animation
        document.querySelectorAll('.feature-card, .info-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
        
        // Parallax effect for hero background
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.hero-bg');
            if (parallax) {
                const speed = scrolled * -0.5;
                parallax.style.transform = `translateY(${speed}px)`;
            }
        });
    }
    
    // ============================================
    // SHOPPING CART
    // ============================================
    function initCart() {
        let cart = JSON.parse(localStorage.getItem('precision-cart')) || [];
        
        // Complete product database
        const products = {
            'gear-set': { name: 'Precision Gear Set', price: 24.99, image: 'gear-set.jpg' },
            'phone-stand': { name: 'Adjustable Phone Stand', price: 19.99, image: 'phone-stand.jpg' },
            'tool-organizer': { name: 'Tool Organizer Tray', price: 14.99, image: 'tool-organizer.jpg' },
            'custom-figurine': { name: 'Custom Miniature', price: 29.99, image: 'custom-figurine.jpg' },
            'bearing-holder': { name: 'Bearing Holder Set', price: 34.99, image: 'bearing-holder.jpg' },
            'cable-manager': { name: 'Cable Management Kit', price: 16.99, image: 'cable-manager.jpg' },
            'desk-organizer': { name: 'Modular Desk Organizer', price: 22.99, image: 'desk-organizer.jpg' },
            'headphone-stand': { name: 'Headphone Stand', price: 12.99, image: 'headphone-stand.jpg' }
        };
        
        // Add to cart buttons
        document.querySelectorAll('.btn-add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.dataset.product;
                const product = products[productId];
                
                if (product) {
                    // Animate button
                    this.classList.add('added');
                    setTimeout(() => this.classList.remove('added'), 1000);
                    
                    // Add to cart
                    const existingItem = cart.find(item => item.id === productId);
                    if (existingItem) {
                        existingItem.quantity += 1;
                    } else {
                        cart.push({
                            id: productId,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image
                        });
                    }
                    
                    // Update storage
                    localStorage.setItem('precision-cart', JSON.stringify(cart));
                    updateCartUI();
                    showNotification(`${product.name} added to cart!`, 'success');
                    
                    // Particle effect
                    createParticles(this);
                }
            });
        });
        
        // Cart modal controls
        const cartModal = document.getElementById('cart-modal');
        const cartIcon = document.querySelector('.cart-icon a');
        const modalClose = document.querySelector('.modal-close');
        const modalBackdrop = document.querySelector('.modal-backdrop');
        
        if (cartIcon) {
            cartIcon.addEventListener('click', (e) => {
                e.preventDefault();
                cartModal.style.display = 'block';
                updateCartModal();
                document.body.style.overflow = 'hidden';
            });
        }
        
        const closeModal = () => {
            cartModal.style.display = 'none';
            document.body.style.overflow = '';
        };
        
        if (modalClose) modalClose.addEventListener('click', closeModal);
        if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
        
        // Continue shopping button
        const continueBtn = document.querySelector('.cart-actions .btn-secondary');
        if (continueBtn) {
            continueBtn.addEventListener('click', closeModal);
        }
        
        // Update cart UI
        function updateCartUI() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const cartCount = document.querySelector('.cart-count');
            
            if (cartCount) {
                cartCount.textContent = totalItems;
                if (totalItems > 0) {
                    cartCount.style.display = 'flex';
                } else {
                    cartCount.style.display = 'none';
                }
                
                // Animate count change
                cartCount.classList.add('pulse');
                setTimeout(() => cartCount.classList.remove('pulse'), 300);
            }
        }
        
        // Update cart modal
        function updateCartModal() {
            const cartItemsContainer = document.querySelector('.cart-items');
            const cartTotal = document.getElementById('cart-total');
            
            if (!cartItemsContainer || !cartTotal) return;
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-bag"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartTotal.textContent = '0.00';
                return;
            }
            
            // Render cart items
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="images/${item.image}" alt="${item.name}" onerror="this.style.display='none'">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button onclick="updateQuantity('${item.id}', -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
            
            // Calculate total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = total.toFixed(2);
        }
        
        // Global cart functions
        window.updateQuantity = function(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== productId);
                }
                localStorage.setItem('precision-cart', JSON.stringify(cart));
                updateCartUI();
                updateCartModal();
            }
        };
        
        window.removeFromCart = function(productId) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('precision-cart', JSON.stringify(cart));
            updateCartUI();
            updateCartModal();
            showNotification('Item removed from cart', 'info');
        };
        
        // Initialize cart on page load
        updateCartUI();
    }
    
    // ============================================
    // PRODUCTS PAGE FUNCTIONALITY
    // ============================================
    function initProductsPage() {
        // Only run on products page
        const productsGrid = document.getElementById('all-products-grid');
        if (!productsGrid) return;
        
        const searchInput = document.getElementById('product-search');
        const filterTabs = document.querySelectorAll('.filter-tab');
        const sortSelect = document.getElementById('sort-select');
        const noResults = document.getElementById('no-results');
        
        let currentFilter = 'all';
        let currentSort = 'featured';
        let searchTerm = '';
        
        // Search functionality
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchTerm = e.target.value.toLowerCase();
                filterAndSortProducts();
            });
        }
        
        // Filter functionality
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Update active tab
                filterTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                currentFilter = tab.dataset.filter;
                filterAndSortProducts();
            });
        });
        
        // Sort functionality
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                currentSort = e.target.value;
                filterAndSortProducts();
            });
        }
        
        function filterAndSortProducts() {
            const productCards = Array.from(productsGrid.querySelectorAll('.product-card'));
            let visibleCount = 0;
            
            // First, filter products
            productCards.forEach(card => {
                const category = card.dataset.category;
                const title = card.querySelector('.product-title').textContent.toLowerCase();
                const description = card.querySelector('.product-description').textContent.toLowerCase();
                
                const matchesFilter = currentFilter === 'all' || category === currentFilter;
                const matchesSearch = searchTerm === '' || 
                                    title.includes(searchTerm) || 
                                    description.includes(searchTerm);
                
                if (matchesFilter && matchesSearch) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Then, sort visible products
            const visibleProducts = productCards.filter(card => card.style.display !== 'none');
            
            visibleProducts.sort((a, b) => {
                switch(currentSort) {
                    case 'price-low':
                        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
                    case 'price-high':
                        return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
                    case 'rating':
                        return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
                    case 'newest':
                        return 0; // Keep original order for newest
                    default:
                        return 0; // Featured - keep original order
                }
            });
            
            // Re-append sorted products
            visibleProducts.forEach(card => {
                productsGrid.appendChild(card);
            });
            
            // Stagger animation for visible products
            visibleProducts.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            });
            
            // Show/hide no results message
            if (noResults) {
                noResults.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        }
    }
    
    // ============================================
    // FORMS
    // ============================================
    function initForms() {
        // Contact form
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(this);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                
                if (name && email && message) {
                    // Animate button
                    const button = this.querySelector('.btn-primary');
                    const originalHTML = button.innerHTML;
                    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                    button.disabled = true;
                    
                    // Simulate sending (replace with actual backend call)
                    setTimeout(() => {
                        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                        this.reset();
                        button.innerHTML = originalHTML;
                        button.disabled = false;
                    }, 1500);
                }
            });
        }
        
        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input[type="email"]').value;
                
                if (email) {
                    showNotification('Thanks for subscribing! Check your inbox for confirmation.', 'success');
                    this.reset();
                }
            });
        }
    }
    
    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content ${type}">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
    
    // ============================================
    // PARTICLE EFFECT
    // ============================================
    function createParticles(element) {
        const rect = element.getBoundingClientRect();
        const particles = 10;
        
        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            
            const angle = (Math.PI * 2 * i) / particles;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            
            document.body.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }
    
    // ============================================
    // DYNAMIC STYLES
    // ============================================
    function addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* Notification Styles */
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 10000;
                animation: slideInRight 0.3s ease;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem 1.5rem;
                background: rgba(255, 255, 255, 0.05);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 1rem;
                box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
                min-width: 300px;
                color: white;
            }
            
            .notification-content.success {
                border-color: rgba(16, 185, 129, 0.3);
                background: rgba(16, 185, 129, 0.1);
            }
            
            .notification-content.success i {
                color: #10b981;
            }
            
            .notification-content.info i {
                color: #6366f1;
            }
            
            .notification-content button {
                background: none;
                border: none;
                color: rgba(255, 255, 255, 0.5);
                cursor: pointer;
                margin-left: auto;
                font-size: 1.2rem;
                transition: color 0.3s ease;
            }
            
            .notification-content button:hover {
                color: white;
            }
            
            .notification.fade-out {
                animation: slideOutRight 0.3s ease;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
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
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            /* Particle Styles */
            .particle {
                position: fixed;
                width: 8px;
                height: 8px;
                background: linear-gradient(135deg, #6366f1, #a855f7);
                border-radius: 50%;
                pointer-events: none;
                animation: particle 1s ease-out forwards;
                z-index: 9999;
            }
            
            @keyframes particle {
                to {
                    transform: translate(var(--tx), var(--ty));
                    opacity: 0;
                }
            }
            
            /* Button Animation */
            .btn-add-to-cart.added {
                animation: addToCart 0.6s ease;
            }
            
            @keyframes addToCart {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.2);
                }
            }
            
            /* Cart Count Pulse */
            .cart-count.pulse {
                animation: pulse-anim 0.3s ease;
            }
            
            @keyframes pulse-anim {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.3);
                }
            }
            
            /* Cart Item Styles */
            .cart-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }
            
            .cart-item img {
                width: 60px;
                height: 60px;
                object-fit: cover;
                border-radius: 0.5rem;
                background: rgba(255, 255, 255, 0.05);
            }
            
            .cart-item-info {
                flex: 1;
            }
            
            .cart-item-info h4 {
                font-size: 1rem;
                margin-bottom: 0.25rem;
                color: white;
            }
            
            .cart-item-price {
                color: rgba(255, 255, 255, 0.6);
                font-size: 0.9rem;
            }
            
            .cart-item-quantity {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 0.5rem;
                padding: 0.25rem;
            }
            
            .cart-item-quantity button {
                background: none;
                border: none;
                color: rgba(255, 255, 255, 0.6);
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1.2rem;
            }
            
            .cart-item-quantity button:hover {
                color: #6366f1;
            }
            
            .cart-item-quantity span {
                min-width: 30px;
                text-align: center;
                color: white;
            }
            
            .cart-item-remove {
                background: none;
                border: none;
                color: rgba(255, 255, 255, 0.4);
                cursor: pointer;
                transition: color 0.3s ease;
                padding: 0.5rem;
            }
            
            .cart-item-remove:hover {
                color: #ef4444;
            }
        `;
        document.head.appendChild(style);
    }
});

// Console welcome message
console.log('%c🚀 Precision Printers ', 'background: linear-gradient(135deg, #6366f1, #a855f7); color: white; padding: 10px 20px; border-radius: 8px; font-size: 16px; font-weight: bold;');
console.log('%cWebsite loaded successfully! Made with ❤️ in Kansas City, Kansas', 'color: #6366f1; font-size: 12px;');
