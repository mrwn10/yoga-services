// IMPROVED MOBILE MENU TOGGLE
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
        const isClickOnFloatingBtn = e.target.closest('.floating-reviews-btn');
        
        if (!isClickInsideNav && !isClickOnFloatingBtn && navLinks.classList.contains('active')) {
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

// FIXED Floating Reviews Modal Functionality
const floatingBtn = document.getElementById('floatingReviewsBtn');
const reviewsModal = document.getElementById('reviewsModal');
const closeModal = document.getElementById('closeModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalReviewsContainer = document.getElementById('modalReviewsContainer');

// Open modal - FIXED: Close mobile menu first if open
floatingBtn.addEventListener('click', () => {
    // Close mobile menu if it's open
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        body.classList.remove('menu-open');
    }
    
    reviewsModal.classList.add('active');
    body.classList.add('modal-open');
    loadReviewsIntoModal();
});

// Close modal
function closeReviewsModal() {
    reviewsModal.classList.remove('active');
    body.classList.remove('modal-open');
}

closeModal.addEventListener('click', closeReviewsModal);
modalOverlay.addEventListener('click', closeReviewsModal);

// Prevent modal content click from closing modal
document.querySelector('.modal-content').addEventListener('click', (e) => {
    e.stopPropagation();
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reviewsModal.classList.contains('active')) {
        closeReviewsModal();
    }
});

// Function to load reviews into modal
async function loadReviewsIntoModal() {
    try {
        console.log('🔍 Attempting to load reviews...');
        
        // Try different possible paths
        const possiblePaths = [
            'review.html',
            './review.html',
            '/review.html',
            '../html/review.html',
            './html/review.html'
        ];
        
        let response;
        let successfulPath = '';
        
        // Try each path until one works
        for (const path of possiblePaths) {
            try {
                console.log(`Trying path: ${path}`);
                response = await fetch(path);
                if (response.ok) {
                    successfulPath = path;
                    break;
                }
            } catch (e) {
                console.log(`Path ${path} failed:`, e.message);
                continue;
            }
        }
        
        if (!response || !response.ok) {
            throw new Error(`All paths failed. Last status: ${response?.status}`);
        }
        
        console.log(`✅ Successfully loaded from: ${successfulPath}`);
        const html = await response.text();
        console.log('📄 Loaded content length:', html.length);
        
        modalReviewsContainer.innerHTML = html;
        initReviewSlider();
        
    } catch (error) {
        console.error('❌ Error loading reviews:', error);
        // Use fallback reviews
        useFallbackReviews();
    }
}

// Fallback reviews in case file loading fails
function useFallbackReviews() {
    console.log('🔄 Using fallback reviews...');
    modalReviewsContainer.innerHTML = `
        <div class="review-slider-container">
            <div class="review-slider">
                <div class="review-slide">
                    <div class="review-content">
                        <div class="stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p class="review-text">Avril has such a charming and grounding energy to her. I really enjoy her yoga classes and all the intention she puts into any event she curates!</p>
                        <div class="review-author">
                            <span class="author-name">Paola Alvarez</span>
                            <span class="author-location">August 02, 2025</span>
                        </div>
                    </div>
                </div>
                
                <div class="review-slide">
                    <div class="review-content">
                        <div class="stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p class="review-text">For a simple artful, nature, well-being, experience, this afternoon with Avril and friends was surprisingly deep. I found connection, tapping into my creativity, and an important lesson and life skill in the surprise she brought to our group. I highly recommend!</p>
                        <div class="review-author">
                            <span class="author-name">Diane Sliwka</span>
                            <span class="author-location">August 02, 2025</span>
                        </div>
                    </div>
                </div>
                
                <div class="review-slide">
                    <div class="review-content">
                        <div class="stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p class="review-text">Avril is an amazing wellness guide. She is one of my favorite yoga instructors of all time. She puts so much intention into creating beautiful themes she weaves throughout class, building up her vinyasa flows, and providing sound healing at the end to leave us all so calm and centered. She hosts amazing day adventures and we are all looking forward to her retreats.</p>
                        <div class="review-author">
                            <span class="author-name">Tessa Toscano</span>
                            <span class="author-location">August 02, 2025</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="slider-controls">
                <button class="prev-btn" aria-label="Previous review">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <div class="slider-dots"></div>
                <button class="next-btn" aria-label="Next review">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;
    initReviewSlider();
}

// Function to initialize review slider
function initReviewSlider() {
    const slider = document.querySelector('.review-slider');
    const slides = document.querySelectorAll('.review-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!slider || slides.length === 0) {
        console.error('❌ Slider elements not found');
        return;
    }
    
    console.log(`🎠 Initializing slider with ${slides.length} slides`);
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    // Create dots container if it doesn't exist
    let dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) {
        dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';
        const sliderControls = document.querySelector('.slider-controls');
        if (sliderControls) {
            sliderControls.appendChild(dotsContainer);
        }
    }
    
    // Clear existing dots and create new ones
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('data-slide', i);
        dot.setAttribute('aria-label', `Go to review ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.style.transform = `translateX(-${currentSlide * 100}%)`;
        });
        
        // Update dots
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateSlider();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }

    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    // Auto-advance slides
    let slideInterval = setInterval(nextSlide, 5000);

    // Pause auto-advance on hover
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });

    // Touch support for mobile
    let startX = 0;
    let isDragging = false;
    
    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        clearInterval(slideInterval);
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });

    slider.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        isDragging = false;
        slideInterval = setInterval(nextSlide, 5000);
    });

    updateSlider();
    console.log('✅ Slider initialized successfully');
}

// Enhanced mobile modal handling
function handleMobileModal() {
    // Prevent body scroll when modal is open
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                const isModalOpen = reviewsModal.classList.contains('active');
                if (isModalOpen) {
                    document.documentElement.style.overflow = 'hidden';
                    document.body.style.overflow = 'hidden';
                } else {
                    document.documentElement.style.overflow = '';
                    document.body.style.overflow = '';
                }
            }
        });
    });
    
    observer.observe(reviewsModal, {
        attributes: true,
        attributeFilter: ['class']
    });
}

// Image Loading Enhancement
function preloadImages() {
    const images = [
        '../img/aware1.jpg',
        '../img/aware2.jpg',
        '../img/aware3.jpg',
        '../img/aware4.jpg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', function() {
    preloadImages();
    
    // Add loaded class to images when they load
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.parentElement.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                this.parentElement.classList.add('loaded');
            });
        }
    });
    
    // Add loading state to modal button
    floatingBtn.addEventListener('click', function() {
        this.classList.add('loading');
        setTimeout(() => {
            this.classList.remove('loading');
        }, 1000);
    });
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        // Close modals on orientation change for better UX
        if (reviewsModal.classList.contains('active')) {
            setTimeout(() => {
                closeReviewsModal();
            }, 300);
        }
    });
    
    // Smooth scroll for section transitions
    const sections = document.querySelectorAll('section, article');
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
    
    // Service card hover effects
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Solution item hover effects
    document.querySelectorAll('.solution-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.background = 'rgba(248, 244, 233, 0.8)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.background = 'rgba(248, 244, 233, 0.5)';
        });
    });
    
    // Initialize modal handling
    handleMobileModal();
    
    console.log('🚀 Stress Awareness page loaded successfully');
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