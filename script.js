/**
 * CAREER COACH - Core JavaScript
 * Implement interactive elements, navigation drawer, active scroll links,
 * library-free scroll reveals, and high-performance anti-gravity mouse parallax.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. VARIABLES & STATE SELECTORS
       ========================================================================== */
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, main > section');
    const heroSection = document.getElementById('home');
    const floatItems = document.querySelectorAll('.float-item');

    /* ==========================================================================
       2. STICKY NAVBAR SCROLL STATE
       ========================================================================== */
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Initial check and scroll listener
    handleHeaderScroll();
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    /* ==========================================================================
       3. MOBILE NAVIGATION DRAWER ACTIONS
       ========================================================================== */
    const openMobileMenu = () => {
        mobileMenu.classList.add('open');
        mobileMenuOverlay.classList.add('active');
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileMenu.setAttribute('aria-hidden', 'false');
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('open');
        mobileMenuOverlay.classList.remove('active');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        // Re-enable body scroll
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('open');
        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    mobileMenuClose.addEventListener('click', closeMobileMenu);
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);

    // Close menu when a navigation item is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu when clicking outside of the drawer
    document.addEventListener('click', (e) => {
        const isClickInsideMenu = mobileMenu.contains(e.target);
        const isClickOnHamburger = hamburger.contains(e.target);
        if (mobileMenu.classList.contains('open') && !isClickInsideMenu && !isClickOnHamburger) {
            closeMobileMenu();
        }
    });

    /* ==========================================================================
       4. SCROLL ACTIVE LINK INDICATOR
       ========================================================================== */
    const activeLinkObserverOptions = {
        root: null, // Viewport
        rootMargin: '-30% 0px -60% 0px', // Trigger when section is in the middle of viewport
        threshold: 0
    };

    const activeLinkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Update Desktop navigation links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });

                // Update Mobile navigation links
                mobileLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, activeLinkObserverOptions);

    sections.forEach(section => {
        if (section.getAttribute('id')) {
            activeLinkObserver.observe(section);
        }
    });

    /* ==========================================================================
       5. PURE SCROLL REVEAL TRIGGERS
       ========================================================================== */
    // Add base transition classes programmatically to avoid FOUC (Flash of Unrevealed Content)
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-step');
    const scrollRevealSections = document.querySelectorAll('.scroll-reveal');
    
    // Add general hide class to headings and cards in scroll-reveal sections
    scrollRevealSections.forEach(sec => {
        const title = sec.querySelector('.section-title');
        const desc = sec.querySelector('.section-desc');
        const label = sec.querySelector('.section-label');
        const cards = sec.querySelectorAll('.course-card, .why-card, .review-card');
        
        if (title) title.classList.add('reveal-hidden');
        if (desc) desc.classList.add('reveal-hidden');
        if (label) label.classList.add('reveal-hidden');
        
        cards.forEach((card, index) => {
            card.classList.add('reveal-hidden');
            // Add subtle staggered delays
            card.style.transitionDelay = `${(index % 4) * 0.1}s`;
        });
    });

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before entering viewport
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Once revealed, we don't need to observe it again
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    // Observe all components marked for revealing
    const allRevealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-step, .reveal-hidden');
    allRevealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       6. BACK-TO-TOP WIDGET
       ========================================================================== */
    const handleBackToTopVisibility = () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       7. ANTI-GRAVITY MOUSE PARALLAX EFFECT
       ========================================================================== */
    // Check user preferences for motion settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileDevice = window.matchMedia('(max-width: 991px)').matches;

    // Only initialize mouse tracking on desktop devices with motion enabled
    if (!prefersReducedMotion && !isMobileDevice && heroSection && floatItems.length > 0) {
        
        // Physics tracking state variables
        let mouseX = 0;
        let mouseY = 0;
        
        // Target state for each item (current positions will interpolate to target)
        const itemsState = Array.from(floatItems).map(item => {
            const depth = parseFloat(item.getAttribute('data-depth')) || 0.3;
            const speed = parseFloat(item.getAttribute('data-speed')) || 1.0;
            return {
                element: item,
                depth: depth,
                speed: speed,
                currentX: 0,
                currentY: 0,
                targetX: 0,
                targetY: 0,
                // Random starting offset rotation to prevent synchronized looks
                rotOffset: (Math.random() - 0.5) * 8
            };
        });

        // Mousemove coordinate calculator
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            // Get mouse position relative to hero center (-0.5 to 0.5 range)
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            mouseX = x;
            mouseY = y;
            
            // Set targets based on depths
            itemsState.forEach(state => {
                // Parallax depth multiplier: higher depth = larger motion offset
                state.targetX = mouseX * 90 * state.depth;
                state.targetY = mouseY * 90 * state.depth;
            });
        });

        // Loop execution function (uses lerp for buttery smooth physics motion)
        const updatePhysicsParallax = () => {
            itemsState.forEach(state => {
                // Linear interpolation (Lerp): Current = Current + (Target - Current) * EaseFactor
                // This produces smooth deceleration / lag effect
                state.currentX += (state.targetX - state.currentX) * 0.08;
                state.currentY += (state.targetY - state.currentY) * 0.08;
                
                // Add minor rotation dependent on mouse offset
                const currentRot = state.rotOffset + (state.currentX * 0.1);
                
                // Apply hardware-accelerated translate3d to avoid layout thrashing
                state.element.style.transform = `translate3d(${state.currentX}px, ${state.currentY}px, 0) rotate(${currentRot}deg)`;
            });
            
            // Run loop on next animation frame
            requestAnimationFrame(updatePhysicsParallax);
        };

        // Start requestAnimationFrame loop
        requestAnimationFrame(updatePhysicsParallax);
    }
});
