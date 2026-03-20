document.addEventListener('DOMContentLoaded', () => {

    // ──────────────────────────────────────
    // 0. CINEMATIC INTRO CONTROLLER
    // ──────────────────────────────────────
    const intro = document.getElementById('intro');
    const body  = document.body;

    body.classList.add('intro-active'); // block scroll

    // After logo + text animate in, trigger the split-open
    setTimeout(() => {
        intro.classList.add('split'); // panels fly away
        body.classList.remove('intro-active');
    }, 2500);

    // Remove DOM element entirely once animation ends
    setTimeout(() => {
        intro.remove();
    }, 3600);

    // ──────────────────────────────────────
    // 1. SMOOTH CURSOR RING
    // ──────────────────────────────────────
    const ring = document.getElementById('cursor-ring');
    let rx = 0, ry = 0, mx = 0, my = 0;

    window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        ring.classList.remove('hide');
    });
    window.addEventListener('mouseleave', () => ring.classList.add('hide'));

    // Lerp loop for silky smooth follow
    (function lerp() {
        rx += (mx - rx) * 0.14;
        ry += (my - ry) * 0.14;
        ring.style.left = rx + 'px';
        ring.style.top  = ry + 'px';
        requestAnimationFrame(lerp);
    })();

    // Grow on interactable hover
    document.querySelectorAll('a, button, .svc-card, .pf-item').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('grow'));
        el.addEventListener('mouseleave', () => ring.classList.remove('grow'));
    });

    // ──────────────────────────────────────
    // 2. NAVBAR SOLID ON SCROLL
    // ──────────────────────────────────────
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('solid', window.scrollY > 60);
    }, { passive: true });

    // ──────────────────────────────────────
    // 3. HERO LOGO PARALLAX (mouse)
    // ──────────────────────────────────────
    const heroLogo = document.getElementById('hero-logo');
    const hero = document.querySelector('.hero');

    if (heroLogo && window.matchMedia('(pointer: fine)').matches) {
        hero.addEventListener('mousemove', e => {
            const rx = (e.clientX / window.innerWidth  - .5) * 30;
            const ry = (e.clientY / window.innerHeight - .5) * 30;
            // Pause CSS animation and apply perspective tilt
            heroLogo.style.animationPlayState = 'paused';
            heroLogo.style.transform = `perspective(900px) rotateY(${rx}deg) rotateX(${-ry}deg) scale(1.06)`;
        });
        hero.addEventListener('mouseleave', () => {
            // Resume the floating animation
            heroLogo.style.animationPlayState = 'running';
            heroLogo.style.transform = '';
        });
    }

    // ──────────────────────────────────────
    // 4. WOW SCROLL SYSTEM
    // ──────────────────────────────────────

    // Utility: split a title's text into individual .char spans
    const splitTitle = (el) => {
        if (!el) return;
        el.classList.add('wow-title');
        const text = el.innerHTML;
        // Preserve <br> tags, split the rest into chars
        el.innerHTML = text.split('').map((ch, i) => {
            if (ch === '<') return ch; // don't break tags
            return `<span class="char" style="transition-delay:${i * 0.04}s">${ch === ' ' ? '&nbsp;' : ch}</span>`;
        }).join('');
    };

    // ── 1. SERVICES: title chars + card flip ──
    const servicesSection = document.querySelector('.services');
    const serviceTitle = servicesSection?.querySelector('h2');
    splitTitle(serviceTitle);

    // Inject laser element into portfolio
    const portfolioSection = document.querySelector('.portfolio');
    if (portfolioSection) {
        const laser = document.createElement('div');
        laser.className = 'portfolio-laser';
        portfolioSection.prepend(laser);
    }

    // ── Observer factory ──
    const onEnter = (el, callback, threshold = 0.2) => {
        if (!el) return;
        new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    callback(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold }).observe(el);
    };

    // SERVICES section enters
    onEnter(servicesSection, () => {
        serviceTitle?.classList.add('in');
        document.querySelectorAll('.svc-card').forEach(c => c.classList.add('in'));
    }, 0.15);

    // PORTFOLIO: first fire the laser, then reveal items
    onEnter(portfolioSection, (el) => {
        el.classList.add('laser-fired');
        setTimeout(() => {
            document.querySelectorAll('.pf-item').forEach(p => p.classList.add('in'));
        }, 700); // wait for laser to finish
    }, 0.1);

    // FOOTER CTA blur-snap
    const footerCta = document.querySelector('.footer-cta');
    onEnter(footerCta, el => el.classList.add('in'), 0.3);

    // FOOTER INFO slide from sides
    const footerInfo = document.querySelector('.footer-info');
    onEnter(footerInfo, el => el.classList.add('in'), 0.2);

    // ──────────────────────────────────────
    // 5. SMOOTH ANCHOR SCROLLING
    // ──────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

});
