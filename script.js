document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            // Toggle icon classes
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. Scroll Active Navigation Links Indicator & Progress Bar
    const sections = document.querySelectorAll('section');
    const progressBar = document.getElementById('scroll-progress-bar');

    window.addEventListener('scroll', () => {
        // Scroll active navigation link highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        // Scroll progress bar width calculation
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    });

    // 3. Theme Toggle (Light / Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('light-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            themeToggleBtn.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    }

    // 4. Dynamic Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Computer Science Graduate.", "Full-Stack Web Developer.", "Data Analyst."];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIdx];
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 40;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIdx === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            typingSpeed = 400; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }
    if (typewriterElement) {
        type();
    }

    // 5. Project Details Modals
    const projectDetails = {
        'bulk-email': {
            title: 'Bulk E-mail Sender',
            subtitle: 'Collaborative Enterprise E-mail Dispatch Utility',
            desc: 'Developed as a high-throughput mass email sending web application. It enables administrative users to load user databases and push queue-based notifications efficiently.',
            highlights: [
                'Designed robust backend modules using the Spring Boot framework.',
                'Configured responsive dashboards using Bootstrap styles and templates.',
                'Utilized SMTP client configurations to manage high-volume outbound queues.',
                'Built in NetBeans IDE with integrated databases and team-based source controls.'
            ],
            tech: ['Spring Boot', 'Java', 'MySQL', 'Bootstrap', 'SMTP Client', 'NetBeans']
        },
        'sorting-visualizer': {
            title: 'Bubble Sort Visualizer',
            subtitle: 'Interactive Frontend Learning Application',
            desc: 'An educational single-page application built to help users visually interact with and understand the mechanics of the Bubble Sort algorithm.',
            highlights: [
                'Implemented interactive array size controls and speed adjusters using React hooks.',
                'Rendered real-time color states to show active value swapping and element comparisons.',
                'Coded lightweight CSS animations to prevent layout shifting during high-speed rendering.',
                'Constructed with standard ES6 JavaScript and dynamic DOM scaling.'
            ],
            tech: ['React.js', 'JavaScript (ES6)', 'HTML5', 'CSS3 Keyframes']
        }
    };

    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.querySelector('.close-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectKey = btn.getAttribute('data-project');
            const data = projectDetails[projectKey];
            
            if (data && modal && modalBody) {
                let techBadges = data.tech.map(t => `<span>${t}</span>`).join('');
                let bulletPoints = data.highlights.map(h => `<li>${h}</li>`).join('');

                modalBody.innerHTML = `
                    <div class="modal-body-content">
                        <h3>${data.title}</h3>
                        <h4>${data.subtitle}</h4>
                        <p>${data.desc}</p>
                        <h5>Highlights:</h5>
                        <ul>${bulletPoints}</ul>
                        <h5>Technologies:</h5>
                        <div class="modal-tech">${techBadges}</div>
                    </div>
                `;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable body scrolling
            }
        });
    });

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Re-enable body scrolling
        }
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // 6. Contact Form Submission Mock
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;

                if (formStatus) {
                    formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                    formStatus.className = 'form-status success';
                    setTimeout(() => {
                        formStatus.style.display = 'none';
                    }, 5000);
                }
                contactForm.reset();
            }, 1500);
        });
    }

    // 7. Subtle Entry Animations on Scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const entryObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animElements = document.querySelectorAll('.feature-card, .skills-card, .timeline-item, .project-card, .edu-card');
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .feature-card, .skills-card, .timeline-item, .project-card, .edu-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleSheet);

    animElements.forEach(el => {
        entryObserver.observe(el);
    });
});
