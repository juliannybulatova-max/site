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

    // Handle navigation links with smooth scrolling
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a link to #hero, #product, #usecases, #pricing, or #contact and we're not on the homepage
            if (href === '#hero' || href === '#product' || href === '#usecases' || href === '#pricing' || href === '#contact') {
                // Check if we're on the homepage (index.html or root)
                const currentPath = window.location.pathname;
                if (currentPath !== '/' && !currentPath.endsWith('index.html')) {
                    // Redirect to homepage first, then scroll to the target section
                    e.preventDefault();
                    window.location.href = `/${href}`;
                    return;
                }
            }
            
            // For other anchor links, let the browser handle smooth scrolling
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle page load with hash in URL (e.g., /#hero, /#product, /#usecases, /#pricing, /#contact)
    if (window.location.hash) {
        const hash = window.location.hash;
        const targetElement = document.querySelector(hash);
        if (targetElement) {
            // Small delay to ensure page is fully loaded
            setTimeout(() => {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        }
    }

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

    // Contact Sales Modal functionality
    console.log('Script loaded - setting up modal functionality...');
    
    // Simple test to see if JavaScript is running
    window.testModal = function() {
        alert('JavaScript is working! Modal should open now.');
        const modal = document.getElementById('contact-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            alert('Modal element not found!');
        }
    };
    
    document.addEventListener('DOMContentLoaded', function() {
        console.log('DOM Content Loaded - Setting up modal...');
        const openContactModal = document.getElementById('open-contact-modal');
        const contactModal = document.getElementById('contact-modal');
        const closeModalButtons = document.querySelectorAll('[data-close-modal]');
        
        console.log('Found elements:', {
            openContactModal: openContactModal,
            contactModal: contactModal,
            closeModalButtons: closeModalButtons.length
        });
        
        if (openContactModal && contactModal) {
            // Open modal
            openContactModal.addEventListener('click', function() {
                console.log('Contact Sales button clicked!');
                console.log('Modal element:', contactModal);
                console.log('Modal classes before:', contactModal.className);
                contactModal.classList.add('active');
                console.log('Modal classes after:', contactModal.className);
                document.body.style.overflow = 'hidden';
            });
            
            // Close modal
            closeModalButtons.forEach(button => {
                button.addEventListener('click', function() {
                    contactModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
            });
            
            // Close modal on backdrop click
            contactModal.addEventListener('click', function(e) {
                if (e.target === this) {
                    contactModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Close modal on Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && contactModal.classList.contains('active')) {
                    contactModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Handle form submission
            const contactSalesForm = document.getElementById('contact-sales-form');
            if (contactSalesForm) {
                contactSalesForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Collect form data
                    const formData = new FormData(this);
                    const data = Object.fromEntries(formData);
                    
                    // Here you can add your form submission logic
                    // For now, we'll just close the modal
                    alert('Thank you for your interest! We will contact you soon.');
                    contactModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                    this.reset();
                });
            }
        } else {
            console.error('Modal elements not found!');
        }
    });

    // Contact form tabs functionality
    const contactTabs = document.querySelectorAll('.contact-tab');
    const contactForms = document.querySelectorAll('.contact-form');
    
    contactTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and forms
            contactTabs.forEach(t => t.classList.remove('active'));
            contactForms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(targetTab + '-form').classList.add('active');
        });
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

    // Start Accepting Payments Form Handler
    const startAcceptingForm = document.getElementById('start-accepting-form');
    if (startAcceptingForm) {
        startAcceptingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const fullName = formData.get('fullName');
            const email = formData.get('email');
            const website = formData.get('website');
            const volume = formData.get('volume');
            const message = formData.get('message');
            
            // Basic validation
            if (!fullName || !email) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Create email content
            const subject = encodeURIComponent('New Lead - Start Accepting Payments Form');
            const body = encodeURIComponent(
                `New lead from VivaPay website:\n\n` +
                `Full Name: ${fullName}\n` +
                `Email: ${email}\n` +
                `Website: ${website || 'Not provided'}\n` +
                `Monthly Payment Volume: ${volume || 'Not specified'}\n` +
                `Message: ${message || 'No message provided'}\n\n` +
                `Submitted from: Start Accepting Payments CTA Section`
            );
            
            // Open email client
            window.location.href = `mailto:support@vivapay.me?subject=${subject}&body=${body}`;
            
            // Show success message
            alert('Thank you for your interest! Your email client should open with a pre-filled message. Please send it to complete your request.');
        });
    }
});

// Function to scroll to Contact section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
