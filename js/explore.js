// IMPROVED MOBILE MENU TOGGLE - Consistent with ourstory.js
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const body = document.body;

hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    
    // Toggle menu state
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', !isExpanded);
    
    // Toggle body scroll lock and overlay
    body.classList.toggle('menu-open');
    
    // Add subtle vibration effect to hamburger
    if (!hamburger.classList.contains('active')) {
        hamburger.style.animation = 'vibrate 0.3s ease';
        setTimeout(() => {
            hamburger.style.animation = '';
        }, 300);
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        // Only close if it's not the current page link
        if (!link.classList.contains('current')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            body.classList.remove('menu-open');
        }
    });
});

// Close menu when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
        const isClickInsideNav = navLinks.contains(e.target) || hamburger.contains(e.target);
        
        if (!isClickInsideNav && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            body.classList.remove('menu-open');
        }
    }
});

// Close menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        body.classList.remove('menu-open');
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        // Ensure menu is closed and body scroll is restored on desktop
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        body.classList.remove('menu-open');
    }
});

// Add vibration animation to CSS via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes vibrate {
        0%, 100% { transform: rotate(0); }
        25% { transform: rotate(-5deg); }
        75% { transform: rotate(5deg); }
    }
`;
document.head.appendChild(style);

// Cart Management
let cart = JSON.parse(localStorage.getItem('wellwithavril_cart')) || [];
const cartIndicator = document.getElementById('cartIndicator');
const cartCount = document.querySelector('.cart-count');
const cartCountText = document.querySelector('.cart-count-text');
const viewCartBtn = document.getElementById('viewCartBtn');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartModal = document.getElementById('closeCartModal');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const cartEmpty = document.getElementById('cartEmpty');
const cartItems = document.getElementById('cartItems');
const cartSummary = document.getElementById('cartSummary');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTax = document.getElementById('cartTax');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Booking Modal Elements
const bookingModal = document.getElementById('bookingModal');
const bookingOverlay = document.getElementById('bookingOverlay');
const closeBookingModal = document.getElementById('closeBookingModal');
const bookingForm = document.getElementById('bookingForm');
const bookingDetails = document.getElementById('bookingDetails');

// Filtering Functionality
const filterTabs = document.querySelectorAll('.filter-tab');
const offeringCategories = document.querySelectorAll('.offering-category');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        
        const category = tab.dataset.category;
        
        // Show/hide categories based on filter
        offeringCategories.forEach(categoryElement => {
            if (category === 'all') {
                categoryElement.classList.remove('hidden');
                categoryElement.style.display = 'block';
            } else if (categoryElement.dataset.category === category) {
                categoryElement.classList.remove('hidden');
                categoryElement.style.display = 'block';
            } else {
                categoryElement.classList.add('hidden');
                categoryElement.style.display = 'none';
            }
        });
        
        // Scroll to the first visible category
        const firstVisible = document.querySelector('.offering-category:not(.hidden)');
        if (firstVisible && category !== 'all') {
            setTimeout(() => {
                firstVisible.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);
        }
    });
});

// Package Tabs Functionality
const packageTabs = document.querySelectorAll('.package-tab');
const packageContents = document.querySelectorAll('.packages-content');

packageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const packageType = tab.dataset.packageType;
        
        // Update active tab
        packageTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show selected content
        packageContents.forEach(content => {
            if (content.classList.contains(packageType)) {
                content.classList.add('active');
                content.style.display = 'block';
            } else {
                content.classList.remove('active');
                content.style.display = 'none';
            }
        });
    });
});

// Expandable Content Functionality
function initializeReadMoreButtons() {
    document.querySelectorAll('.read-more-btn').forEach(button => {
        // Remove existing event listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.dataset.target;
            const targetElement = document.getElementById(targetId);
            const textSpan = this.querySelector('.read-more-text');
            
            if (targetElement.classList.contains('expanded')) {
                targetElement.classList.remove('expanded');
                this.classList.remove('expanded');
                textSpan.textContent = 'Show More';
            } else {
                targetElement.classList.add('expanded');
                this.classList.add('expanded');
                textSpan.textContent = 'Show Less';
                
                // Smooth scroll to show more content
                setTimeout(() => {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }, 300);
            }
        });
    });
}

// Initialize read more buttons
initializeReadMoreButtons();

// Cart Management Functions
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCountText.textContent = totalItems;
    
    // Show/hide cart indicator
    if (totalItems > 0) {
        cartIndicator.style.display = 'inline-flex';
    } else {
        cartIndicator.style.display = 'none';
    }
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.style.display = 'none';
        cartSummary.style.display = 'none';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.cursor = 'not-allowed';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'block';
    cartSummary.style.display = 'block';
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';
    checkoutBtn.style.cursor = 'pointer';
    
    // Clear current items
    cartItems.innerHTML = '';
    
    let subtotal = 0;
    
    // Add each item to display
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="item-details">
                <h4>${item.name}</h4>
                <span class="item-price">$${item.price.toFixed(2)}</span>
            </div>
            <button class="remove-item" data-index="${index}" aria-label="Remove item">
                <i class="fas fa-times"></i>
            </button>
        `;
        cartItems.appendChild(itemElement);
        
        subtotal += item.price * item.quantity;
    });
    
    // Calculate tax (assuming 8.5% for example)
    const tax = subtotal * 0.085;
    const total = subtotal + tax;
    
    // Update summary
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            removeFromCart(index);
        });
    });
}

function addToCart(item) {
    // Check if item already exists in cart
    const existingIndex = cart.findIndex(cartItem => 
        cartItem.name === item.name && cartItem.type === item.type
    );
    
    if (existingIndex > -1) {
        // Update quantity
        cart[existingIndex].quantity += 1;
    } else {
        // Add new item
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('wellwithavril_cart', JSON.stringify(cart));
    
    // Update display
    updateCartCount();
    updateCartDisplay();
    
    // Show success feedback
    showNotification('Added to cart successfully!', 'success');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('wellwithavril_cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    showNotification('Item removed from cart', 'info');
}

function clearCart() {
    cart = [];
    localStorage.removeItem('wellwithavril_cart');
    updateCartCount();
    updateCartDisplay();
}

// Add to Cart Button Event Listeners
function initializeAddToCartButtons() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        // Remove existing event listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            const offeringName = this.dataset.package;
            const price = parseFloat(this.dataset.price);
            const type = this.dataset.type;
            const months = this.dataset.months || 1;
            
            addToCart({
                name: offeringName,
                price: price,
                type: type,
                months: parseInt(months)
            });
        });
    });
}

// Book Button Event Listeners
function initializeBookButtons() {
    document.querySelectorAll('.book-btn').forEach(button => {
        // Remove existing event listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            const offeringName = this.dataset.offering;
            const price = parseFloat(this.dataset.price);
            const duration = this.dataset.duration;
            const type = this.dataset.type;
            
            openBookingModal({
                name: offeringName,
                price: price,
                duration: duration,
                type: type
            });
        });
    });
}

// Initialize buttons
initializeAddToCartButtons();
initializeBookButtons();

// Booking Modal Functions
function openBookingModal(offering) {
    bookingDetails.innerHTML = `
        <h4>${offering.name}</h4>
        <div class="booking-meta">
            <span class="booking-duration">${offering.duration} minutes</span>
            <span class="booking-price">${offering.price === 0 ? 'Complimentary' : `$${offering.price.toFixed(2)}`}</span>
        </div>
    `;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingDate').min = today;
    
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('bookingDate').value = tomorrow.toISOString().split('T')[0];
    
    // Reset form
    bookingForm.reset();
    
    // Show modal
    bookingModal.classList.add('active');
    body.classList.add('modal-open');
}

function closeBookingModalFunc() {
    bookingModal.classList.remove('active');
    body.classList.remove('modal-open');
}

// Cart Modal Functions
function openCartModal() {
    updateCartDisplay();
    cartModal.classList.add('active');
    body.classList.add('modal-open');
}

function closeCartModalFunc() {
    cartModal.classList.remove('active');
    body.classList.remove('modal-open');
}

// Modal Event Listeners
viewCartBtn.addEventListener('click', openCartModal);
closeCartModal.addEventListener('click', closeCartModalFunc);
cartOverlay.addEventListener('click', closeCartModalFunc);
continueShoppingBtn.addEventListener('click', closeCartModalFunc);

closeBookingModal.addEventListener('click', closeBookingModalFunc);
bookingOverlay.addEventListener('click', closeBookingModalFunc);

// Booking Form Submission
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const bookingData = Object.fromEntries(formData);
    
    // Validate required fields
    if (!bookingData.name || !bookingData.email || !bookingData.date || !bookingData.time) {
        showNotification('Please fill in all required fields', 'info');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.email)) {
        showNotification('Please enter a valid email address', 'info');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Booking submission:', bookingData);
    
    // Show success message
    showNotification('Booking request submitted successfully! We will contact you soon to confirm.', 'success');
    
    // Close modal and reset form
    closeBookingModalFunc();
    this.reset();
});

// Checkout Button
checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) return;
    
    // In a real application, this would redirect to a checkout page
    showNotification('Proceeding to checkout...', 'info');
    
    // Simulate checkout process
    setTimeout(() => {
        // For demo purposes, just clear the cart
        clearCart();
        closeCartModalFunc();
        showNotification('Thank you for your purchase! You will receive a confirmation email shortly.', 'success');
    }, 1500);
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const notificationStyle = document.createElement('style');
        notificationStyle.id = 'notification-styles';
        notificationStyle.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                display: flex;
                align-items: center;
                gap: 1rem;
                z-index: 9999;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
                border-left: 4px solid;
            }
            
            .notification-success {
                border-left-color: #6b8e23;
            }
            
            .notification-info {
                border-left-color: #3498db;
            }
            
            .notification i {
                font-size: 1.2rem;
            }
            
            .notification-success i {
                color: #6b8e23;
            }
            
            .notification-info i {
                color: #3498db;
            }
            
            .notification span {
                flex: 1;
                color: #5a4c3a;
                font-weight: 500;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: #7a6c4a;
                cursor: pointer;
                padding: 0.3rem;
                transition: color 0.3s ease;
            }
            
            .notification-close:hover {
                color: #5a4c3a;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
        `;
        document.head.appendChild(notificationStyle);
    }
    
    // Close notification button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Prevent modal content clicks from closing modal
document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (cartModal.classList.contains('active')) {
            closeCartModalFunc();
        }
        if (bookingModal.classList.contains('active')) {
            closeBookingModalFunc();
        }
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            body.classList.remove('menu-open');
        }
    }
});

// Enhanced mobile modal handling
function handleMobileModal() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                const isModalOpen = cartModal.classList.contains('active') || bookingModal.classList.contains('active');
                if (isModalOpen) {
                    document.documentElement.style.overflow = 'hidden';
                    document.body.style.overflow = 'hidden';
                    document.body.style.position = 'fixed';
                    document.body.style.width = '100%';
                } else {
                    document.documentElement.style.overflow = '';
                    document.body.style.overflow = '';
                    document.body.style.position = '';
                    document.body.style.width = '';
                }
            }
        });
    });
    
    observer.observe(cartModal, {
        attributes: true,
        attributeFilter: ['class']
    });
    
    observer.observe(bookingModal, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Image Loading Enhancement
function preloadImages() {
    const images = [
        '../img/explore-hero.jpg',
        '../img/logo.webp'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Equalize card heights
function equalizeCardHeights() {
    const cards = document.querySelectorAll('.offering-card, .package-card');
    
    // Reset heights
    cards.forEach(card => {
        card.style.height = 'auto';
    });
    
    // Group cards by row
    const rows = [];
    let currentRow = [];
    let previousTop = null;
    
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardTop = rect.top;
        
        if (previousTop === null || Math.abs(cardTop - previousTop) < 10) {
            currentRow.push(card);
        } else {
            rows.push([...currentRow]);
            currentRow = [card];
        }
        
        previousTop = cardTop;
        
        // Last card
        if (index === cards.length - 1) {
            rows.push(currentRow);
        }
    });
    
    // Set equal heights for each row
    rows.forEach(row => {
        let maxHeight = 0;
        
        // Find max height in row
        row.forEach(card => {
            card.style.height = 'auto';
            const height = card.offsetHeight;
            if (height > maxHeight) {
                maxHeight = height;
            }
        });
        
        // Apply max height to all cards in row
        row.forEach(card => {
            card.style.height = maxHeight + 'px';
        });
    });
}

// Fix badge positioning
function fixBadgeOverlap() {
    document.querySelectorAll('.package-badge').forEach(badge => {
        const card = badge.closest('.package-card');
        const cardHeader = card.querySelector('.card-header');
        
        if (cardHeader) {
            const badgeHeight = badge.offsetHeight;
            const headerPadding = parseFloat(window.getComputedStyle(cardHeader).paddingTop);
            
            // Adjust badge position if it overlaps with header content
            const badgeTop = headerPadding + 8; // 8px extra spacing
            badge.style.top = `${badgeTop}px`;
        }
    });
}

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count on load
    updateCartCount();
    updateCartDisplay();
    
    // Initialize modal handling
    handleMobileModal();
    
    // Preload images
    preloadImages();
    
    // Add loaded class to images when they load
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.parentElement?.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                this.parentElement?.classList.add('loaded');
            });
        }
    });
    
    // Smooth scroll for section transitions
    const sections = document.querySelectorAll('section, .offering-category');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        // Close modals on orientation change for better UX
        setTimeout(() => {
            if (cartModal.classList.contains('active')) {
                closeCartModalFunc();
            }
            if (bookingModal.classList.contains('active')) {
                closeBookingModalFunc();
            }
        }, 300);
        
        // Recalculate card heights and fix badges
        setTimeout(() => {
            equalizeCardHeights();
            fixBadgeOverlap();
        }, 500);
    });
    
    // Handle window resize for responsive adjustments
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            equalizeCardHeights();
            fixBadgeOverlap();
            
            // Reinitialize buttons after resize (for dynamic content)
            initializeReadMoreButtons();
            initializeAddToCartButtons();
            initializeBookButtons();
        }, 250);
    });
    
    // Equalize card heights on load and fix badges
    setTimeout(() => {
        equalizeCardHeights();
        fixBadgeOverlap();
    }, 100);
    
    setTimeout(() => {
        equalizeCardHeights();
        fixBadgeOverlap();
    }, 500); // Second call after images load
    
    console.log('🚀 Explore Offerings page loaded successfully');
});

// Make functions available globally for manual calls if needed
window.equalizeCardHeights = equalizeCardHeights;
window.fixBadgeOverlap = fixBadgeOverlap;