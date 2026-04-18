// ===== SCROLL REVEAL ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-up class to all animatable elements
    const animTargets = document.querySelectorAll(
        '.hero-content, .banner-content, .label-tag, .section-headline, ' +
        '.photo-card, .feature-card, .cta-banner-inner, .testimonial-card, ' +
        '.final-cta-inner'
    );
    animTargets.forEach(el => el.classList.add('fade-up'));

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger children slightly
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    animTargets.forEach((el, i) => {
        el.dataset.delay = (i % 4) * 100; // stagger within groups
        observer.observe(el);
    });

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            navbar.style.background = 'rgba(13,11,10,0.95)';
            navbar.style.borderBottomColor = 'rgba(255,255,255,0.06)';
        } else {
            navbar.style.background = 'rgba(13,11,10,0.8)';
            navbar.style.borderBottomColor = 'rgba(255,255,255,0.04)';
        }
        lastScroll = scrollY;
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== PLAY BUTTON HOVER PULSE =====
    const playBtn = document.querySelector('.play-btn');
    if (playBtn) {
        playBtn.addEventListener('mouseenter', () => {
            playBtn.style.boxShadow = '0 0 40px rgba(242,92,30,0.4)';
        });
        playBtn.addEventListener('mouseleave', () => {
            playBtn.style.boxShadow = 'none';
        });
    }

    // ===== PARALLAX PLANET =====
    const planet = document.querySelector('.planet-container');
    if (planet) {
        window.addEventListener('scroll', () => {
            const rect = planet.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const viewCenter = window.innerHeight / 2;
            const offset = (center - viewCenter) * 0.06;
            planet.style.transform = `translate(-50%, calc(-50% + ${offset}px))`;
        });
    }
});
