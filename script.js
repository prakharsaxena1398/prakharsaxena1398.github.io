/* Portfolio — The Folio — Interactions */
document.addEventListener('DOMContentLoaded', () => {

    /* ── Theme toggle ── */
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const root = document.documentElement;

    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        root.setAttribute('data-theme', 'dark');
        if (icon) icon.textContent = '\u2600';
    }

    if (toggle) {
        toggle.addEventListener('click', () => {
            const isDark = root.getAttribute('data-theme') === 'dark';
            if (isDark) {
                root.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (icon) icon.textContent = '\u263D';
            } else {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (icon) icon.textContent = '\u2600';
            }
        });
    }

    /* ── Scroll reveal ── */
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

    /* ── Topbar scroll ── */
    const nav = document.getElementById('nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 60);
        }, { passive: true });
    }

    /* ── Mobile menu ── */
    const mobileBtn = document.getElementById('mobileToggle');
    const overlay = document.getElementById('mobileMenu');
    if (mobileBtn && overlay) {
        mobileBtn.addEventListener('click', () => {
            overlay.classList.toggle('open');
            document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
        });
        overlay.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => {
                overlay.classList.remove('open');
                document.body.style.overflow = '';
            })
        );
    }

    /* ── Smooth anchor scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const t = document.querySelector(a.getAttribute('href'));
            if (t) window.scrollTo({ top: t.offsetTop - 70, behavior: 'smooth' });
        });
    });

    /* ── Page fade ── */
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    window.addEventListener('load', () => { document.body.style.opacity = '1'; });
});
