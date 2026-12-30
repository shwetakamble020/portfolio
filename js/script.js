(() => {
    document.documentElement.classList.add('js-ready');

    // Sticky header border glow on scroll
    const header = document.querySelector('header');
    const onScroll = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Dark / Light mode toggle (persists across pages & reloads)
    const THEME_KEY = 'shweta-portfolio-theme';
    const themeToggle = document.getElementById('theme-toggle');

    const applyTheme = (mode) => {
        const isLight = mode === 'light';
        document.body.classList.toggle('light-mode', isLight);
        if (themeToggle) {
            themeToggle.textContent = isLight ? '☀️' : '🌙';
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }
    };

    applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
            localStorage.setItem(THEME_KEY, nextTheme);
            applyTheme(nextTheme);
        });
    }

    // Mobile navigation toggle
    const nav = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    if (nav && navLinks && !nav.querySelector('.nav-toggle')) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'nav-toggle';
        toggle.setAttribute('aria-label', 'Toggle navigation menu');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';

        toggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.textContent = isOpen ? '✕' : '☰';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '☰';
            });
        });

        nav.appendChild(toggle);
    }

    // Scroll reveal for cards & sections
    const revealTargets = document.querySelectorAll(
        '.hero-content, .hero-image, .about-heading, .about-info, .skills-heading, .skill-card, ' +
        '.projects-heading, .project-card, .education-heading, .education-intro, .education-card, ' +
        '.certificate-header, .certificate-card, .executive-heading, .executive-card, ' +
        '.contact-heading, .contact-info, .contact-form-area'
    );

    revealTargets.forEach((el, idx) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // Mouse-tracking spotlight shimmer on interactive glass cards
    const spotlightCards = document.querySelectorAll('.skill-card, .project-card');
    spotlightCards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mx', `${x}%`);
            card.style.setProperty('--my', `${y}%`);
        });
    });
})();
