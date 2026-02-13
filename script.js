// ========== DOM ELEMENTS ==========
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// ========== THEME MANAGEMENT ==========

// Check for saved theme or prefer-color-scheme
const savedTheme = localStorage.getItem('theme');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Apply saved theme or system preference
if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
    body.classList.add('dark-theme');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Theme Toggle Functionality
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// ========== STATS COUNTER ANIMATION ==========

/**
 * Animates a counter from 0 to target value
 * @param {HTMLElement} element - The element to update
 * @param {number} targetValue - The target number to count to
 */
function animateCounter(element, targetValue) {
    let currentValue = 0;
    const increment = targetValue / 40; // Divide into 40 steps
    const duration = 1000; // 1 second
    const stepTime = duration / 40;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            element.textContent = targetValue + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentValue) + '+';
        }
    }, stepTime);
}

// Initialize counters when page loads
window.addEventListener('load', () => {
    const repoCountElement = document.getElementById('repoCount');
    const followerCountElement = document.getElementById('followerCount');
    
    // GitHub stats (these would normally come from GitHub API)
    const repoCount = 25;
    const followerCount = 44;
    
    // Start animations with slight delays
    setTimeout(() => {
        animateCounter(repoCountElement, repoCount);
    }, 500);
    
    setTimeout(() => {
        animateCounter(followerCountElement, followerCount);
    }, 700);
});

// ========== PROJECT CARDS INTERACTION ==========

// Add click effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Add a temporary scale effect
        this.style.transform = 'translateX(8px) scale(0.99)';
        
        // Remove the effect after 200ms
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// ========== SMOOTH SCROLLING ==========

// Enable smooth scrolling for anchor links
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

// ========== SKILL TAGS HOVER EFFECT ==========

// Add hover effect to skill tags (handled by CSS, but we can add additional effects)
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        // Optional: Add any additional JavaScript effects here
        console.log(`Hovering over: ${this.textContent}`);
    });
});

// ========== PROFILE TITLE HOVER EFFECT ==========

const profileTitle = document.querySelector('.profile-title');
if (profileTitle) {
    profileTitle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    profileTitle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// ========== INTERSECTION OBSERVER FOR LAZY LOADING ==========

// Optional: Add intersection observer for animations when elements come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements (optional - can be used instead of CSS animations)
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ========== TOOLTIP FOR SOCIAL LINKS ==========

// Add title attributes for better accessibility
document.querySelectorAll('.social-link').forEach(link => {
    const platform = link.querySelector('span').textContent;
    link.setAttribute('title', `${platform} profilini ziyaret et`);
});

// ========== KEYBOARD NAVIGATION ==========

// Enhance keyboard navigation for accessibility
document.querySelectorAll('a, .theme-toggle, .skill-tag').forEach(element => {
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (element.classList.contains('theme-toggle')) {
                element.click();
            } else if (element.tagName === 'A') {
                window.open(element.href, '_blank');
            }
        }
    });
});

// ========== PAGE VISIBILITY API ==========

// Pause animations when page is hidden (improves performance)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// ========== ERROR HANDLING FOR IMAGES ==========

// Handle profile image loading errors
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('error', function() {
        // Fallback image if the GitHub avatar fails to load
        this.src = 'https://via.placeholder.com/140x140/3498db/ffffff?text=FA';
    });
}

// ========== CONSOLE MESSAGE ==========

// Add a fun console message for developers
console.log(
    '%c🚀 Fatma Aktar - Profil Sayfası',
    'font-size: 16px; color: #3498db; font-weight: bold;'
);
console.log(
    '%c👩‍💻 .NET Developer & WordPress Specialist',
    'font-size: 14px; color: #2c3e50;'
);
console.log(
    '%c📁 Bu sayfa HTML, CSS ve JavaScript ile geliştirilmiştir.',
    'font-size: 12px; color: #7f8c8d;'
);

// ========== TOUCH DEVICE DETECTION ==========

// Detect touch devices and adjust hover effects
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (isTouchDevice) {
    document.body.classList.add('touch-device');
    // Disable hover effects that might cause issues on touch devices
    const style = document.createElement('style');
    style.textContent = `
        .touch-device .skill-tag:hover {
            transform: none;
            background-color: #e8f4fc;
            color: var(--dark-color);
        }
    `;
    document.head.appendChild(style);
}

// ========== DYNAMIC YEAR IN FOOTER ==========

// Update copyright year automatically
const footer = document.querySelector('.footer p:first-child');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace('2023', currentYear);
}