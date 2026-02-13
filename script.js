// Mobile Menu Toggle
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Close menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.nav-menu').classList.remove('active');
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollTop = document.querySelector('.scroll-top');
    
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        if (scrollTop) {
            scrollTop.classList.add('active');
        }
    } else {
        navbar.classList.remove('scrolled');
        if (scrollTop) {
            scrollTop.classList.remove('active');
        }
    }
});

// Scroll to top function
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Countdown Timer
function updateCountdown() {
    // Set event date to March 15, 2026 at 8:00 AM
    const eventDate = new Date('2026-03-15T08:00:00').getTime();
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
    if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
    if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
    if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        const countdownSection = document.querySelector('.countdown');
        if (countdownSection) {
            countdownSection.innerHTML = '<h2>Event is Live! 🎉</h2>';
        }
    }
}

// Update countdown every second
if (document.querySelector('.countdown-timer')) {
    setInterval(updateCountdown, 1000);
    updateCountdown();
}

// Accordion functionality
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const allHeaders = document.querySelectorAll('.accordion-header');
    const allContents = document.querySelectorAll('.accordion-content');
    
    // Close all other accordions
    allHeaders.forEach(header => {
        if (header !== button) {
            header.classList.remove('active');
        }
    });
    
    allContents.forEach(item => {
        if (item !== content) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current accordion
    button.classList.toggle('active');
    content.classList.toggle('active');
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.sport-card, .program-card, .date-card, .rule-card, .performer-card');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Registration deadline countdown for individual pages
function checkRegistrationDeadline() {
    const deadline = new Date('2026-03-10T23:59:59').getTime();
    const now = new Date().getTime();
    const timeLeft = deadline - now;

    if (timeLeft < 0) {
        // Registration closed
        const registerButtons = document.querySelectorAll('.register-btn');
        registerButtons.forEach(btn => {
            btn.textContent = 'Registration Closed';
            btn.style.background = '#6b7280';
            btn.style.cursor = 'not-allowed';
            btn.onclick = function(e) {
                e.preventDefault();
                alert('Registration deadline has passed. Please contact the sports coordinator for more information.');
            };
        });
    } else if (timeLeft < 24 * 60 * 60 * 1000) {
        // Less than 24 hours left
        const deadlineBanner = document.querySelector('.deadline-banner');
        if (deadlineBanner) {
            deadlineBanner.style.background = 'rgba(239, 68, 68, 0.3)';
            deadlineBanner.innerHTML = '<span class="deadline-icon">⚠️</span><span>Last Day to Register! Deadline: March 10, 2026, 11:59 PM</span>';
        }
    }
}

// Run deadline check on page load
document.addEventListener('DOMContentLoaded', checkRegistrationDeadline);

// Add confirmation to registration buttons
document.addEventListener('DOMContentLoaded', function() {
    const registerButtons = document.querySelectorAll('.register-btn');
    registerButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.textContent !== 'Registration Closed') {
                const sportName = this.closest('.sport-card').querySelector('h4').textContent;
                const confirmMsg = `You are about to register for ${sportName}. You will be redirected to the registration form. Continue?`;
                if (!confirm(confirmMsg)) {
                    e.preventDefault();
                }
            }
        });
    });
});

// Table row highlighting
document.addEventListener('DOMContentLoaded', function() {
    const tableRows = document.querySelectorAll('.points-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            tableRows.forEach(r => r.style.backgroundColor = '');
            this.style.backgroundColor = '#f1f5f9';
        });
    });
});

// Print points table functionality
function printPointsTable() {
    window.print();
}

// Export to CSV functionality (for future enhancement)
function exportToCSV() {
    alert('Export to CSV feature coming soon!');
}

// Add current year to footer
document.addEventListener('DOMContentLoaded', function() {
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear && footerYear.textContent.includes('2026')) {
        // Year is already set in HTML
    }
});

// Lazy loading for images (when images are added)
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imgObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imgObserver.observe(img));
});
