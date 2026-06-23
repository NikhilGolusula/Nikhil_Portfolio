document.addEventListener('DOMContentLoaded', () => {
    // 1. Typing Animation
    const words = ["a Java Full Stack Developer", "an AIML Specialist", "a Software Engineer", "a Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingText = document.getElementById('typing-text');
    const typeSpeed = 100;
    const eraseSpeed = 50;
    const delayBetweenWords = 1500;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? eraseSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            speed = delayBetweenWords;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(type, speed);
    }
    
    if (typingText) {
        type();
    }

    // 2. Header Scroll Effect & Active Link Highlight
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileLinks = document.querySelectorAll('.nav-links-mobile a');

    window.addEventListener('scroll', () => {
        // Toggle header background on scroll
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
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

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (mobileNav.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });
    }

    // Close mobile nav when link is clicked
    const closeMobileMenu = () => {
        if (mobileNav) {
            mobileNav.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.className = 'fas fa-bars';
        }
    };

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 4. Project Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Skill Bars Animation on Scroll
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const animateSkills = () => {
        skillBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            bar.style.width = percentage;
        });
    };

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                // Stop observing once animated
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // 6. Certificates Modal Popup
    const certCards = document.querySelectorAll('.cert-card');
    const modal = document.getElementById('cert-modal');
    const modalClose = document.getElementById('modal-close');
    
    // Modal elements
    const modalTitle = document.getElementById('modal-title');
    const modalIssuer = document.getElementById('modal-issuer');
    const modalDate = document.getElementById('modal-date');
    const modalDesc = document.getElementById('modal-desc');

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.cert-title').textContent;
            const issuer = card.querySelector('.cert-issuer').textContent;
            const date = card.querySelector('.cert-date').textContent;
            const desc = card.querySelector('.cert-desc').textContent;
            const verifyUrl = card.getAttribute('data-verify') || '#';
            const certSrc = card.getAttribute('data-cert-src') || '';

            modalTitle.textContent = title;
            modalIssuer.textContent = issuer + ' • ' + date;
            modalDesc.textContent = desc;

            const verifyBtn = document.getElementById('modal-verify-btn');
            if (verifyBtn) {
                verifyBtn.setAttribute('href', verifyUrl);
                if (verifyUrl === '#') {
                    verifyBtn.style.display = 'none';
                } else {
                    verifyBtn.style.display = 'inline-flex';
                }
            }

            // PDF display logic
            const imgContainer = document.getElementById('modal-img-container');
            const viewPdfBtn = document.getElementById('modal-view-pdf-btn');
            if (certSrc) {
                if (imgContainer) {
                    imgContainer.innerHTML = `<iframe src="${certSrc}" style="width:100%; height:100%; min-height:280px; border:none; border-radius:8px;"></iframe>`;
                }
                if (viewPdfBtn) {
                    viewPdfBtn.setAttribute('href', certSrc);
                    viewPdfBtn.style.display = 'inline-flex';
                }
            } else {
                if (imgContainer) {
                    imgContainer.innerHTML = `
                        <div class="modal-img-placeholder">
                            <i class="fa-solid fa-award" style="font-size: 4rem; color: var(--accent);"></i>
                            <span>Certification Verified</span>
                        </div>`;
                }
                if (viewPdfBtn) {
                    viewPdfBtn.style.display = 'none';
                }
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable scroll background
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Re-enable scroll
        });
    }

    // Close modal when clicking outside contents
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 7. Contact Form Simulation
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform simple verification
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill out all required fields.";
                formStatus.className = "form-status error";
                return;
            }

            // Simulate sending message
            formStatus.textContent = "Sending your message...";
            formStatus.className = "form-status success";
            formStatus.style.display = "block";

            setTimeout(() => {
                formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`;
                contactForm.reset();
            }, 1500);
        });
    }
});
