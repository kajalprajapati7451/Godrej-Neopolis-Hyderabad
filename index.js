document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAVBAR & MOBILE MENU
       ========================================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar effect on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Hamburger cross effect
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });


    /* ==========================================
       2. SCROLL SPY (ACTIVE LINK ON SCROLL)
       ========================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollSpyOptions = {
        root: null,
        threshold: 0.3,
        rootMargin: '-100px 0px 0px 0px' // offset floating navbar height
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });


    /* ==========================================
       3. REVEAL ANIMATIONS ON SCROLL
       ========================================== */
    // Add reveal class to cards and headers dynamically to create fade-up effects
    const revealElements = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.highlight-card'),
        ...document.querySelectorAll('.feature-card'),
        ...document.querySelectorAll('.contact-card'),
        ...document.querySelectorAll('.faq-item'),
        document.querySelector('.hero-content'),
        document.querySelector('.hero-visual')
    ];

    revealElements.forEach((el, index) => {
        if (el) {
            el.classList.add('reveal');
            // Give progressive animation delays to grid elements
            if (el.classList.contains('highlight-card')) {
                el.classList.add(`delay-${(index % 3) + 1}`);
            }
        }
    });

    const revealObserverOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // trigger once
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => {
        if (el) revealObserver.observe(el);
    });


    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');

            // Close all other accordion items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle active state
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });


    /* ==========================================
       5. SCROLL TO TOP CONTROLLER
       ========================================== */
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================
       6. MODAL INTERACTION LOGIC
       ========================================== */
    const brochureModal = document.getElementById('brochureModal');
    const visitModal = document.getElementById('visitModal');
    const successModal = document.getElementById('successModal');
    const modals = document.querySelectorAll('.modal');
    const successMessageEl = document.getElementById('successMessage');

    // Select triggers
    const brochureTriggers = document.querySelectorAll('.open-brochure-modal');
    const visitTriggers = document.querySelectorAll('.open-visit-modal');
    const closeButtons = document.querySelectorAll('.modal-close, .close-success-btn, .modal-overlay');

    // Open Brochure Modal
    brochureTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            brochureModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock scroll
        });
    });

    // Open Visit Modal
    visitTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            visitModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock scroll
        });
    });

    // Close Modals
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modals.forEach(modal => modal.classList.remove('active'));
            document.body.style.overflow = 'auto'; // Unlock scroll
        });
    });


    /* ==========================================
       7. FORM SUBMISSIONS & VALIDATION
       ========================================== */
    
    // Utility to show success feedback modal
    function triggerSuccessModal(message) {
        // Close all modals first
        modals.forEach(modal => modal.classList.remove('active'));
        
        // Show success modal
        successMessageEl.textContent = message;
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Mock Database local-storage saving for lead generation
    function saveLead(leadData) {
        let leads = JSON.parse(localStorage.getItem('godrej_leads') || '[]');
        leads.push({
            ...leadData,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('godrej_leads', JSON.stringify(leads));
        console.log('Lead Captured:', leadData);
    }

    // A: Hero Quick Enquiry Form
    const heroInquiryForm = document.getElementById('heroInquiryForm');
    if (heroInquiryForm) {
        heroInquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const lead = {
                name: document.getElementById('heroName').value.trim(),
                phone: document.getElementById('heroPhone').value.trim(),
                email: document.getElementById('heroEmail').value.trim(),
                config: document.getElementById('heroConfig').value,
                source: 'Hero Enquiry Sidebar'
            };

            // Basic Validation
            if (lead.phone.length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            saveLead(lead);
            heroInquiryForm.reset();
            triggerSuccessModal(`Thank you ${lead.name}! Your interest details for Godrej Neopolis have been captured. Our VIP luxury counselor will call you shortly.`);
        });
    }

    // B: Main Contact Callback Form
    const mainContactForm = document.getElementById('mainContactForm');
    if (mainContactForm) {
        mainContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const lead = {
                name: document.getElementById('contactName').value.trim(),
                phone: document.getElementById('contactPhone').value.trim(),
                email: document.getElementById('contactEmail').value.trim(),
                config: document.getElementById('contactConfig').value,
                message: document.getElementById('contactMessage').value.trim(),
                source: 'Main Contact Form'
            };

            if (lead.phone.length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            saveLead(lead);
            mainContactForm.reset();
            triggerSuccessModal(`Thank you ${lead.name}! Your callback request is confirmed. Our relationship representative will contact you within 15 minutes.`);
        });
    }

    // C: Modal Brochure Download Form
    const modalBrochureForm = document.getElementById('modalBrochureForm');
    if (modalBrochureForm) {
        modalBrochureForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const lead = {
                name: document.getElementById('brochureName').value.trim(),
                phone: document.getElementById('brochurePhone').value.trim(),
                email: document.getElementById('brochureEmail').value.trim(),
                config: document.getElementById('brochureConfig').value,
                source: 'Brochure Download Modal'
            };

            if (lead.phone.length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            saveLead(lead);
            modalBrochureForm.reset();
            
            // Close brochure modal and trigger success with custom message showing brochure start
            triggerSuccessModal(`Thank you ${lead.name}! The e-brochure download links have been sent to ${lead.email}. An agent will WhatsApp you the high-resolution site plan shortly.`);
        });
    }

    // D: Modal Visit Scheduling Form
    const modalVisitForm = document.getElementById('modalVisitForm');
    if (modalVisitForm) {
        modalVisitForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const lead = {
                name: document.getElementById('visitName').value.trim(),
                phone: document.getElementById('visitPhone').value.trim(),
                email: document.getElementById('visitEmail').value.trim(),
                date: document.getElementById('visitDate').value,
                time: document.getElementById('visitTime').value,
                source: 'Schedule Site Visit Modal'
            };

            if (lead.phone.length < 10) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }

            saveLead(lead);
            modalVisitForm.reset();

            triggerSuccessModal(`Site visit scheduled! We look forward to hosting you on ${lead.date} during the ${lead.time} slot. A private car pickup confirmation text has been dispatched to ${lead.phone}.`);
        });
    }
});
