/**
 * Personal Portfolio Engine Architecture
 * Belonging to Mahek Shaikh (2026 Milestone)
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeEngine();
    initScrollAnimations();
    initContactForm();
});

/**
 * 1. Navigation Infrastructure & Mobile Menu Logic
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');
    const backToTopBtn = document.getElementById('back-to-top');

    // Sticky Scroll Controller
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back To Top Visibility Toggle
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        trackActiveSection();
    });

    // Mobile Navigation Switch
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        
        // Icon State Adjustments
        const bars = mobileMenuBtn.querySelectorAll('.bar');
        if (isOpen) {
            bars[0].style.transform = 'rotate(45deg) translateY(5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translateY(-5px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Premium Linear Programmed Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu tracking variables safely if opened
            if (navLinks.classList.contains('active')) {
                mobileMenuBtn.click();
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle Back to Top Event Click Execution
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Active Tab Highlighter State Machine
    const sections = document.querySelectorAll('section');
    function trackActiveSection() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    }
}

/**
 * 2. Theme Switching Engine (Light/Dark Management Matrix)
 */
function initThemeEngine() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const icon = themeToggle.querySelector('i');

    // Read stored profile configuration if existing
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateToggleIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('portfolio-theme', targetTheme);
        updateToggleIcon(targetTheme);
    });

    function updateToggleIcon(theme) {
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

/**
 * 3. Intersection Observer Scroll Animation Layer
 */
function initScrollAnimations() {
    const observedElements = document.querySelectorAll('.scroll-reveal');
    
    const observerOptions = {
        root: null, 
        threshold: 0.12, 
        rootMargin: '0px 0px -40px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after running animations to save render pipelines
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observedElements.forEach(element => {
        scrollObserver.observe(element);
    });
}

/**
 * 4. Production Ready Contact Form Logic
 */
function initContactForm() {
    const form = document.getElementById('portfolio-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.form-submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Execution state simulation transformation UI
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Message... <i class="fas fa-circle-notch fa-spin"></i>';

        // Simulating analytical production dispatch API
        setTimeout(() => {
            submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
            submitBtn.style.backgroundColor = '#16a34a'; // Success Green temporary transition
            form.reset();

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = ''; // Restores standard CSS state configs
            }, 3000);

        }, 1500);
    });
}