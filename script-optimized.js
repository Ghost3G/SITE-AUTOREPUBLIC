/**
 * Script optimisé pour AUTOREPUBLIC
 * Version optimisée avec debouncing, code dédupliqué et meilleures performances
 */

// ============================================
// UTILITAIRES
// ============================================

/**
 * Debounce function pour optimiser les événements
 */
function debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function pour limiter la fréquence d'exécution
 */
function throttle(func, limit = 100) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// INITIALISATION
// ============================================

class AutoRepublicApp {
    constructor() {
        this.navbar = null;
        this.navToggle = null;
        this.navMenu = null;
        this.lastScrollTop = 0;
        this.init();
    }

    init() {
        // Attendre que le DOM soit chargé
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.initNavigation();
        this.initVehicleFilters();
        this.initAnimations();
        this.initForms();
        this.initSlider();
        this.initFeaturedVehicleCarousels();
        this.initScrollEffects();
    }

    // ============================================
    // NAVIGATION
    // ============================================

    initNavigation() {
        this.navbar = document.querySelector('.navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');

        if (!this.navbar) return;

        // Mobile menu toggle
        if (this.navToggle && this.navMenu) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
                this.navToggle.classList.toggle('active');
                const isOpen = this.navMenu.classList.contains('active');
                this.navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                document.body.classList.toggle('menu-open', isOpen);
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.navMenu.classList.contains('active') &&
                    !this.navMenu.contains(e.target) &&
                    !this.navToggle.contains(e.target)) {
                    this.navMenu.classList.remove('active');
                    this.navToggle.classList.remove('active');
                    this.navToggle.setAttribute('aria-expanded', 'false');
                    document.body.classList.remove('menu-open');
                }
            });

            this.navMenu.querySelectorAll('.nav-link, .nav-reserve-btn, .nav-contact-pill').forEach(link => {
                link.addEventListener('click', () => {
                    this.navMenu.classList.remove('active');
                    this.navToggle.classList.remove('active');
                    this.navToggle.setAttribute('aria-expanded', 'false');
                    document.body.classList.remove('menu-open');
                });
            });
        }

        // Navbar scroll effect avec debounce
        const handleScroll = throttle(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }

            // Hide/show navbar on scroll
            if (scrollTop > this.lastScrollTop && scrollTop > 100) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }

            this.lastScrollTop = scrollTop;
        }, 10);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ============================================
    // FILTRES VÉHICULES
    // ============================================

    initVehicleFilters() {
        // Géré par vehicules-gallery.js sur la page véhicules
        if (document.getElementById('vehicles-grid')) return;

        const filterBtns = document.querySelectorAll('.filter-btn');
        const vehicleCards = document.querySelectorAll('.vehicle-card');

        if (filterBtns.length === 0 || vehicleCards.length === 0) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                vehicleCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    const shouldShow = filter === 'all' || category === filter;

                    if (shouldShow) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeInUp 0.5s ease-out';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ============================================
    // ANIMATIONS
    // ============================================

    initAnimations() {
        // Intersection Observer pour les animations au scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target); // Arrêter d'observer une fois animé
                }
            });
        }, observerOptions);

        // Observer les éléments animables
        const animateElements = document.querySelectorAll(
            '.service-card, .vehicle-card, .stat, .feature, .contact-item, .testimonial-card, .why-card'
        );

        if (animateElements.length === 0) return;

        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(15px)';
            el.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            observer.observe(el);
        });

        // Animations de compteurs
        this.initCounterAnimations();
    }

    initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current) + (target >= 100 ? '' : '%');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + (target >= 100 ? '' : '%');
                }
            };

            updateCounter();
        };

        // Observer pour déclencher l'animation quand visible
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // ============================================
    // FORMULAIRES
    // ============================================

    initForms() {
        if (window.FormHandler) return;
        const contactForm = document.querySelector('.contact-form, .modern-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactForm(e, contactForm));
        }
        const newsletterForms = document.querySelectorAll('.newsletter');
        newsletterForms.forEach(form => {
            const button = form.querySelector('button[type="submit"]');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleNewsletter(form);
                });
            }
        });
    }

    handleContactForm(e, form) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#dc3545';
            } else {
                field.style.borderColor = '';
            }
        });

        if (isValid) {
            this.showNotification('Message envoyé avec succès !', 'success');
            form.reset();
        } else {
            this.showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        }
    }

    handleNewsletter(form) {
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput?.value.trim();

        if (email && this.isValidEmail(email)) {
            this.showNotification('Merci pour votre inscription à la newsletter !', 'success');
            emailInput.value = '';
        } else {
            this.showNotification('Veuillez entrer une adresse email valide.', 'error');
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ============================================
    // SLIDER
    // ============================================

    initSlider() {
        const sliderContainer = document.querySelector('.slider-container');
        if (!sliderContainer) return;

        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');

        if (slides.length === 0) return;

        let currentSlide = 0;
        let slideInterval = null;

        const showSlide = (index) => {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');

            currentSlide = index;
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };

        const startSlideInterval = () => {
            if (slideInterval) clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000);
        };

        const stopSlideInterval = () => {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        };

        // Event listeners
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopSlideInterval(); startSlideInterval(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopSlideInterval(); startSlideInterval(); });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                stopSlideInterval();
                startSlideInterval();
            });
        });

        // Pause on hover
        sliderContainer.addEventListener('mouseenter', stopSlideInterval);
        sliderContainer.addEventListener('mouseleave', startSlideInterval);

        // Touch/swipe support
        let startX = 0;
        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        sliderContainer.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;

            if (Math.abs(diffX) > 50) {
                if (diffX > 0) nextSlide();
                else prevSlide();
                stopSlideInterval();
                startSlideInterval();
            }
        });

        // Initialize
        showSlide(0);
        startSlideInterval();
    }

    initFeaturedVehicleCarousels() {
        const carousels = document.querySelectorAll('[data-vehicle-carousel]');
        if (carousels.length === 0) return;

        carousels.forEach((carousel) => {
            const slides = carousel.querySelectorAll('.vehicle-media-slide');
            const dots = carousel.querySelectorAll('.vehicle-media-dot');
            const prevBtn = carousel.querySelector('.vehicle-media-btn.prev');
            const nextBtn = carousel.querySelector('.vehicle-media-btn.next');

            if (slides.length <= 1) return;

            let currentIndex = 0;
            let intervalId = null;

            const showSlide = (index) => {
                slides.forEach((slide, slideIndex) => {
                    slide.classList.toggle('is-active', slideIndex === index);
                });

                dots.forEach((dot, dotIndex) => {
                    dot.classList.toggle('is-active', dotIndex === index);
                });

                currentIndex = index;
            };

            const nextSlide = () => {
                showSlide((currentIndex + 1) % slides.length);
            };

            const prevSlide = () => {
                showSlide((currentIndex - 1 + slides.length) % slides.length);
            };

            const startAutoplay = () => {
                if (intervalId) clearInterval(intervalId);
                intervalId = setInterval(nextSlide, 4200);
            };

            const stopAutoplay = () => {
                if (!intervalId) return;
                clearInterval(intervalId);
                intervalId = null;
            };

            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    nextSlide();
                    startAutoplay();
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    prevSlide();
                    startAutoplay();
                });
            }

            carousel.addEventListener('mouseenter', stopAutoplay);
            carousel.addEventListener('mouseleave', startAutoplay);

            let touchStartX = 0;
            carousel.addEventListener('touchstart', (event) => {
                touchStartX = event.touches[0].clientX;
            }, { passive: true });

            carousel.addEventListener('touchend', (event) => {
                const touchEndX = event.changedTouches[0].clientX;
                const deltaX = touchStartX - touchEndX;

                if (Math.abs(deltaX) < 40) return;

                if (deltaX > 0) nextSlide();
                else prevSlide();

                startAutoplay();
            }, { passive: true });

            showSlide(0);
            startAutoplay();
        });
    }

    // ============================================
    // EFFETS DE SCROLL
    // ============================================

    initScrollEffects() {
        // Parallax effect (seulement si nécessaire)
        const parallaxElements = document.querySelectorAll('.hero, .about-hero');
        if (parallaxElements.length === 0) return;

        const handleParallax = throttle(() => {
            const scrolled = window.pageYOffset;
            parallaxElements.forEach(el => {
                const rate = scrolled * -0.3;
                el.style.transform = `translateY(${rate}px)`;
            });
        }, 10);

        window.addEventListener('scroll', handleParallax, { passive: true });
    }

    // ============================================
    // NOTIFICATIONS
    // ============================================

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" aria-label="Fermer">&times;</button>
            </div>
        `;

        const colors = {
            success: '#28a745',
            error: '#dc3545',
            info: '#007bff'
        };

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease-out;
            max-width: 400px;
        `;

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });

        // Close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// ============================================
// INITIALISATION GLOBALE
// ============================================

// Initialiser l'application
const app = new AutoRepublicApp();
window.autoRepublicApp = app;
window.AutoRepublicApp = AutoRepublicApp;
window.showPage = function(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};
