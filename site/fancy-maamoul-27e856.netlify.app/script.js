// Free Book Rescue Website JavaScript

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navOverlay = document.querySelector('.nav-overlay');
const pickupForm = document.getElementById('pickupForm');
const contactForm = document.getElementById('contactForm');
const header = document.querySelector('.header');

// Mobile Navigation Toggle
function closeMobileMenu() {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.classList.remove('menu-open');
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close when tapping overlay
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileMenu);
    }
}

// Smooth Scrolling for Navigation Links
// Handle both hash-only and full URL with hash
function isSamePageHashLink(anchor) {
    try {
        const url = new URL(anchor.href);
        return url.pathname === window.location.pathname && url.hash;
    } catch (_) {
        return anchor.getAttribute('href').startsWith('#');
    }
}

document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (!isSamePageHashLink(this)) return;
        e.preventDefault();
        const target = document.querySelector(this.hash);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\(\)\-\.]/g, ''));
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');

    input.classList.add('error');

    if (errorElement) {
        errorElement.textContent = message;
    } else {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }
}

function clearError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');

    input.classList.remove('error');

    if (errorElement) {
        errorElement.remove();
    }
}

function showSuccessMessage(form, message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    form.insertBefore(successDiv, form.firstChild);

    // Remove success message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Pickup Form Validation and Submission
if (pickupForm) {
    pickupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(pickupForm);
        const data = Object.fromEntries(formData);

        // Validation flags
        let isValid = true;

        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('.error').forEach(input => input.classList.remove('error'));

        // Validate required fields
        if (!data.name || data.name.trim().length < 2) {
            showError(document.getElementById('name'), 'Please enter your full name');
            isValid = false;
        }

        if (!data.email || !validateEmail(data.email)) {
            showError(document.getElementById('email'), 'Please enter a valid email address');
            isValid = false;
        }

        if (!data.phone || !validatePhone(data.phone)) {
            showError(document.getElementById('phone'), 'Please enter a valid phone number');
            isValid = false;
        }

        if (!data.city) {
            showError(document.getElementById('city'), 'Please select your city');
            isValid = false;
        }

        if (!data.address || data.address.trim().length < 10) {
            showError(document.getElementById('address'), 'Please enter your complete address');
            isValid = false;
        }

        if (!data.date) {
            showError(document.getElementById('date'), 'Please select a preferred date');
            isValid = false;
        } else {
            // Check if date is not in the past
            const selectedDate = new Date(data.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                showError(document.getElementById('date'), 'Please select a future date');
                isValid = false;
            }
        }

        if (!data.time) {
            showError(document.getElementById('time'), 'Please select a preferred time');
            isValid = false;
        }

        // If all validations pass
        if (isValid) {
            // Show loading state
            const submitButton = pickupForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Scheduling...';
            submitButton.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                showSuccessMessage(pickupForm, 'Thank you! Your pickup has been scheduled. We will contact you within 24 hours to confirm the details.');
                pickupForm.reset();

                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;

                // Send confirmation email (simulated)
                console.log('Pickup scheduled:', data);

                // You would typically send this data to your backend here
                // fetch('/api/schedule-pickup', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(data)
                // });

            }, 2000);
        }
    });

    // Real-time validation
    document.getElementById('email').addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            showError(this, 'Please enter a valid email address');
        } else {
            clearError(this);
        }
    });

    document.getElementById('phone').addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            showError(this, 'Please enter a valid phone number');
        } else {
            clearError(this);
        }
    });

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Contact Form Validation and Submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            showSuccessMessage(contactForm, 'Thank you for your message! We will get back to you within 24 hours.');
            contactForm.reset();

            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;

            console.log('Contact form submitted:', data);

        }, 1500);
    });
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes and observe elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.step, .area-card, .benefit, .impact-item');

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Header Background Change on Scroll
let lastScrollTop = 0;

function handleHeaderOnScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
        header.classList.add('scrolled');
    } else {
        header.style.background = 'rgba(255,255,255,0.85)';
        header.style.backdropFilter = 'blur(8px)';
        header.classList.remove('scrolled');
    }

    lastScrollTop = scrollTop;
}

window.addEventListener('scroll', handleHeaderOnScroll);
handleHeaderOnScroll();

// Statistics Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent.replace(/[,+]/g, ''));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Utility Functions
function debounce(func, wait) {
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

// Service Area Checker (placeholder function)
function checkServiceArea(zipCode) {
    const servicedZipCodes = [
        // Palo Alto
        '94301', '94302', '94303', '94304', '94306',
        // Menlo Park
        '94025', '94026', '94027',
        // Los Altos
        '94022', '94023', '94024',
        // Berkeley
        '94702', '94703', '94704', '94705', '94707', '94708', '94709', '94710', '94720',
        // Oakland
        '94601', '94602', '94603', '94605', '94606', '94607', '94608', '94609', '94610',
        '94611', '94612', '94613', '94618', '94619', '94621', '94704',
        // Piedmont
        '94610', '94611'
    ];

    return servicedZipCodes.includes(zipCode);
}

// Add service area validation if needed
function addServiceAreaChecker() {
    const addressField = document.getElementById('address');
    if (addressField) {
        addressField.addEventListener('blur', debounce(function() {
            const zipMatch = this.value.match(/\b\d{5}\b/);
            if (zipMatch) {
                const zipCode = zipMatch[0];
                if (!checkServiceArea(zipCode)) {
                    showError(this, 'Sorry, we don\'t currently service this zip code. Please check our service areas.');
                } else {
                    clearError(this);
                }
            }
        }, 500));
    }
}

// Initialize service area checker
document.addEventListener('DOMContentLoaded', addServiceAreaChecker);

// Print current year in footer
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('.current-year');
yearElements.forEach(el => {
    el.textContent = currentYear;
});

console.log('Free Book Rescue website loaded successfully!');