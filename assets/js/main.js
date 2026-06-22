/**
 * Main JavaScript File
 * Handles Theme Toggle, RTL Toggle, Mobile Menu, and Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Dark/Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        if (theme === 'dark') {
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    // 2. RTL Toggle
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    const savedDir = localStorage.getItem('dir') || 'ltr';
    document.documentElement.setAttribute('dir', savedDir);

    if (rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', () => {
            const currentDir = document.documentElement.getAttribute('dir');
            const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
            
            document.documentElement.setAttribute('dir', newDir);
            localStorage.setItem('dir', newDir);
        });
    }

    // 3. Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Mobile Menu (Hamburger)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Handle link clicks inside the mobile menu
        document.querySelectorAll('.nav-link').forEach(n => {
            n.addEventListener('click', (e) => {
                const dropdown = n.closest('.dropdown');
                if (dropdown) {
                    // It's a dropdown toggle, don't close the menu
                    e.preventDefault();
                    dropdown.classList.toggle('active-dropdown');
                } else {
                    // Normal link, close the menu
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });

        // Also close the menu if a dropdown link (Home 1, Home 2) is clicked
        document.querySelectorAll('.dropdown-content a').forEach(a => {
            a.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 5. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 6. Accordion functionality (for FAQ)
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other accordions
                accordionItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const content = otherItem.querySelector('.accordion-content');
                    if(content) content.style.maxHeight = null;
                });

                if (!isActive) {
                    item.classList.add('active');
                    const content = item.querySelector('.accordion-content');
                    if(content) content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        }
    });

    // 7. Active Navigation Links
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    // Remove any hardcoded active classes
    document.querySelectorAll('.nav-menu .active').forEach(el => {
        el.classList.remove('active');
    });

    // Find and set active class based on current URL
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
            link.classList.add('active');
            
            // Highlight parent if it's in a dropdown
            const dropdown = link.closest('.dropdown');
            if (dropdown) {
                const parentLink = dropdown.querySelector('.nav-link');
                if (parentLink) parentLink.classList.add('active');
            }
        }
    });

    // 8. Mobile Menu Actions Setup
    const setupMobileActions = () => {
        const navMenu = document.querySelector('.nav-menu');
        const navActions = document.querySelector('.nav-actions');
        
        if (!document.querySelector('.mobile-actions-container') && navMenu && navActions) {
            const container = document.createElement('div');
            container.className = 'mobile-actions-container';
            
            // Create the top row for theme and rtl
            const topRow = document.createElement('div');
            topRow.className = 'mobile-actions-row';
            
            // Clone buttons
            const themeBtnOriginal = document.getElementById('theme-toggle');
            const rtlBtnOriginal = document.getElementById('rtl-toggle');
            const loginBtnOriginal = document.querySelector('.nav-actions .btn-outline');

            if(themeBtnOriginal) {
                const themeBtn = themeBtnOriginal.cloneNode(true);
                themeBtn.id = 'theme-toggle-mobile';
                topRow.appendChild(themeBtn);
                themeBtn.addEventListener('click', () => document.getElementById('theme-toggle').click());
            }

            if(rtlBtnOriginal) {
                const rtlBtn = rtlBtnOriginal.cloneNode(true);
                rtlBtn.id = 'rtl-toggle-mobile';
                topRow.appendChild(rtlBtn);
                rtlBtn.addEventListener('click', () => document.getElementById('rtl-toggle').click());
            }

            container.appendChild(topRow);

            if(loginBtnOriginal) {
                const loginBtn = loginBtnOriginal.cloneNode(true);
                loginBtn.className = 'btn btn-primary'; 
                loginBtn.style.marginTop = '1rem';
                loginBtn.style.width = '100%';
                loginBtn.style.textAlign = 'center';
                container.appendChild(loginBtn);
            }
            
            navMenu.appendChild(container);
        }
    };
    setupMobileActions();

    // 9. Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
