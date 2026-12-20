document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    const nav = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const collapseElement = document.getElementById('navbarNav');
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            if (collapseElement && collapseElement.classList.contains('show') && window.bootstrap) {
                window.bootstrap.Collapse.getOrCreateInstance(collapseElement).hide();
            }
        });
    });

    if ('IntersectionObserver' in window) {
        const sections = document.querySelectorAll('main section[id]');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        const current = link.getAttribute('href') === `#${entry.target.id}`;
                        link.classList.toggle('active', current);
                        if (current) link.setAttribute('aria-current', 'location');
                        else link.removeAttribute('aria-current');
                    });
                }
            });
        }, { rootMargin: '-25% 0px -65% 0px' });
        sections.forEach((section) => sectionObserver.observe(section));
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!contactForm.reportValidity()) return;
            const values = new FormData(contactForm);
            const name = `${values.get('firstName')} ${values.get('lastName') || ''}`.trim();
            const subject = encodeURIComponent(String(values.get('subject')));
            const body = encodeURIComponent(`From: ${name}\nEmail: ${values.get('email')}\n\n${values.get('message')}`);
            const status = document.getElementById('formStatus');
            if (status) status.textContent = 'Opening your email app with the message details…';
            window.location.href = `mailto:md.mahafujur2040@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    if (window.Fancybox) {
        window.Fancybox.bind('[data-fancybox="gallery"]', { placeFocusBack: false });
    }
});
