document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Sticky Navbar shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.1)';
            navbar.style.top = '0';
            navbar.style.left = '0';
            navbar.style.right = '0';
            navbar.style.borderRadius = '0';
            navbar.style.padding = '1rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.top = '1rem';
            navbar.style.left = '1rem';
            navbar.style.right = '1rem';
            navbar.style.borderRadius = '100px';
            navbar.style.padding = '0.75rem 0';
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Logic for a real mobile drawer could go here
            console.log('Mobile menu toggled');
        });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = bookingForm.querySelector('button');
            const originalContent = btn.innerHTML;
            
            btn.disabled = true;
            btn.innerHTML = '<span>Processing...</span><i data-lucide="loader" class="spin"></i>';
            lucide.createIcons();
            
            setTimeout(() => {
                btn.innerHTML = '<span>Booked Successfully!</span><i data-lucide="check-circle" size="18"></i>';
                btn.style.backgroundColor = '#10b981';
                lucide.createIcons();
                
                setTimeout(() => {
                    bookingForm.reset();
                    btn.disabled = false;
                    btn.innerHTML = originalContent;
                    btn.style.backgroundColor = '';
                    lucide.createIcons();
                }, 3000);
            }, 1500);
        });
    }

    // AI Widget Interaction
    const aiWidget = document.getElementById('ai-widget');
    if (aiWidget) {
        aiWidget.addEventListener('click', () => {
            alert('AI Dental Assistant: Hello! How can I help you with your smile today? (This is a demonstration UI)');
        });
    }

    // Smooth Navigation highlighting
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
});
