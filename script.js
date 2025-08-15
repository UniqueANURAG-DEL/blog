// SimpleBlog JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeYear();
    initializeSmoothScrolling();
    initializeCardAnimations();
    initializeNavbarActive();
    initializeScrollEffects();
});

// Update footer year
function initializeYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Card animations on scroll
function initializeCardAnimations() {
    const cards = document.querySelectorAll('.card');
    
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
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });
}

// Update navbar active state based on scroll position
function initializeNavbarActive() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Scroll effects for navbar and hero
function initializeScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('.hero-section');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        
        // Navbar background effect
        if (scrollTop > 100) {
            navbar.classList.add('bg-white', 'shadow-sm');
            navbar.classList.remove('bg-body-tertiary');
        } else {
            navbar.classList.remove('bg-white', 'shadow-sm');
            navbar.classList.add('bg-body-tertiary');
        }
        
        // Hero parallax effect
        if (heroSection) {
            const scrolled = scrollTop * 0.5;
            heroSection.style.transform = `translateY(${scrolled}px)`;
        }
    });
}

// Search functionality (placeholder)
function searchPosts(query) {
    console.log('Searching for:', query);
    // Implement search logic here
}

// Filter posts by category (placeholder)
function filterPosts(category) {
    console.log('Filtering by category:', category);
    // Implement filter logic here
}

// Like post functionality (placeholder)
function likePost(postId) {
    console.log('Liked post:', postId);
    // Implement like logic here
}

// Share post functionality (placeholder)
function sharePost(postId, platform) {
    console.log('Sharing post:', postId, 'on', platform);
    // Implement share logic here
}

// Newsletter subscription (placeholder)
function subscribeNewsletter(email) {
    if (email && email.includes('@')) {
        console.log('Subscribed:', email);
        alert('Thank you for subscribing!');
        return true;
    } else {
        alert('Please enter a valid email address.');
        return false;
    }
}

// Mobile menu toggle enhancement
function initializeMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                navbarCollapse.classList.remove('show');
            } else {
                this.setAttribute('aria-expanded', 'true');
                navbarCollapse.classList.add('show');
            }
        });
    }
}

// Initialize mobile menu
initializeMobileMenu();

// Export functions for potential external use
window.SimpleBlog = {
    searchPosts,
    filterPosts,
    likePost,
    sharePost,
    subscribeNewsletter
};
