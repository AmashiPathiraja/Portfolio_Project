// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements with error checking
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    // Page navigation function
    function showPage(pageId) {
        // Hide all pages
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page if it exists
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-page="${pageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Close mobile menu if open
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }

    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // Mobile menu toggle
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Contact form submission (only if form exists)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simulate form submission
            alert(`Thank you, ${name}! Your message has been sent successfully. I'll get back to you soon.`);
            e.target.reset();
        });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255,255,255,0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
            } else {
                navbar.style.background = 'rgba(255,255,255,0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            }
        });
    }

    // Add animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    // Observe elements for animation (only if they exist)
    const animatedElements = document.querySelectorAll('.project-card, .experience-item, .skill-item, .service-item, .stat-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Add typing effect to hero subtitle
    function typeWriter(element, text, speed = 100) {
        if (!element || !text) return;
        
        let i = 0;
        element.innerHTML = '';
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing effect for hero subtitle
    const subtitle = document.querySelector('.hero .subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        if (originalText) {
            typeWriter(subtitle, originalText, 150);
        }
    }

    // Profile image handling (only if elements exist)
    function handleProfileImage() {
        const profileImg = document.querySelector('.profile-img');
        const placeholder = document.querySelector('.profile-placeholder');
        
        if (!profileImg) return;
        
        // You can replace the src with your actual profile picture URL
        // Example: profileImg.src = 'path/to/your/profile-picture.jpg';
        
        profileImg.addEventListener('load', () => {
            if (placeholder) {
                placeholder.style.display = 'none';
            }
            profileImg.style.display = 'block';
        });
        
        profileImg.addEventListener('error', () => {
            profileImg.style.display = 'none';
            if (placeholder) {
                placeholder.style.display = 'flex';
            }
        });
    }

    // Initialize profile image handling
    handleProfileImage();

    // Handle "View My Work" button click
    const viewWorkBtn = document.querySelector('.btn[data-page="portfolio"]');
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('portfolio');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && mobileMenu && 
            !navMenu.contains(e.target) && 
            !mobileMenu.contains(e.target) && 
            navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Handle window resize for mobile menu
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu) {
            navMenu.classList.remove('active');
        }
    });
});