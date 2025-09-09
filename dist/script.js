// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navButtons.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navButtons.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all feature cards, solution cards, and other elements
    const animateElements = document.querySelectorAll('.feature-card, .solution-card, .integration-category');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Add animation classes to CSS
    const style = document.createElement('style');
    style.textContent = `
        .feature-card, .solution-card, .integration-category {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .feature-card.animate-in, .solution-card.animate-in, .integration-category.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .nav-menu.active, .nav-buttons.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-top: 1px solid var(--gray-200);
            padding: 1rem;
            gap: 1rem;
        }
        
        .nav-menu.active {
            border-bottom: 1px solid var(--gray-200);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);

    // Laptop frame animation
    const laptopFrame = document.querySelector('.laptop-frame');
    if (laptopFrame) {
        setTimeout(() => {
            laptopFrame.style.opacity = '1';
            laptopFrame.style.transform = 'translateY(0) rotateX(5deg)';
        }, 500);
    }

    // Add initial styles for laptop frame
    if (laptopFrame) {
        laptopFrame.style.opacity = '0';
        laptopFrame.style.transform = 'translateY(30px) rotateX(0deg)';
        laptopFrame.style.transition = 'all 0.8s ease';
    }

    // Dashboard tab functionality
    const dashboardTabs = document.querySelectorAll('.tab');
    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            dashboardTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Time filter functionality
    const timeFilters = document.querySelectorAll('.time-filter');
    timeFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            timeFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Currency filter functionality
    const filterBtn = document.querySelector('.filter-btn');
    if (filterBtn) {
        filterBtn.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalNumber = stat.textContent;
        const isPercentage = finalNumber.includes('%');
        const numberValue = parseInt(finalNumber.replace(/\D/g, ''));
        
        let currentNumber = 0;
        const increment = numberValue / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= numberValue) {
                currentNumber = numberValue;
                clearInterval(timer);
            }
            
            if (isPercentage) {
                stat.textContent = currentNumber.toFixed(1) + '%';
            } else {
                stat.textContent = Math.floor(currentNumber) + '+';
            }
        }, 30);
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Feature card hover effects
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Solution card hover effects
    const solutionCards = document.querySelectorAll('.solution-card');
    solutionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Integration logo hover effects
    const logoItems = document.querySelectorAll('.logo-item');
    logoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Add loading styles
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
        
        .hero-title, .hero-description, .hero-buttons, .hero-stats {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        body.loaded .hero-title {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.2s;
        }
        
        body.loaded .hero-description {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.4s;
        }
        
        body.loaded .hero-buttons {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.6s;
        }
        
        body.loaded .hero-stats {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.8s;
        }

        .laptop-frame {
            opacity: 0;
            transform: translateY(30px) rotateX(0deg);
            transition: all 0.8s ease;
        }
        
        body.loaded .laptop-frame {
            opacity: 1;
            transform: translateY(0) rotateX(5deg);
            transition-delay: 1s;
        }
    `;
    document.head.appendChild(loadingStyle);
});

// Add some interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple styles
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .btn-primary, .btn-secondary, .btn-outline {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // Contact sales modal logic
    const contactBtn = document.getElementById('contact-sales-btn');
    const modal = document.getElementById('contact-modal');
    const closeEls = document.querySelectorAll('[data-close-modal]');
    if (contactBtn && modal) {
        contactBtn.addEventListener('click', () => {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
        closeEls.forEach(el => el.addEventListener('click', () => {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }));
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-backdrop') || e.target.hasAttribute('data-close-modal')) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
        // ESC to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    // Send form via mailto to support@vivapay.me
    const contactForm = document.getElementById('contact-sales-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const subject = encodeURIComponent('VivaPay: Contact sales request');
            const body = encodeURIComponent(
                `Full name: ${formData.get('fullName') || ''}\n` +
                `Email: ${formData.get('email') || ''}\n` +
                `Website: ${formData.get('website') || ''}\n` +
                `How did you hear about us?: ${formData.get('referrer') || ''}\n` +
                `Monthly turnover: ${formData.get('turnover') || ''}\n` +
                `Message:\n${formData.get('message') || ''}`
            );
            window.location.href = `mailto:support@vivapay.me?subject=${subject}&body=${body}`;
        });
    }
    // Dashboard tabs interaction
    const dashboardTabs = document.querySelectorAll('.dashboard-tabs .tab');
    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dashboardTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Time filters interaction
    const timeFilters = document.querySelectorAll('.time-filter');
    timeFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            timeFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
        });
    });

    // Currency filter interaction
    const currencyFilter = document.querySelector('.currency-filter .filter-btn');
    if (currencyFilter) {
        currencyFilter.addEventListener('click', () => {
            // Toggle dropdown or show currency options
            console.log('Currency filter clicked');
        });
    }
});
