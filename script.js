document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     Header + floating CTA reveal on scroll
  --------------------------------------------------------- */
  const header = document.getElementById('header');
  const floatingCta = document.getElementById('floatingCta');

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    floatingCta.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------
     Mobile navigation
  --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  const closeNav = () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  /* ---------------------------------------------------------
     Fade-up reveal on scroll (with staggered delay in grids)
  --------------------------------------------------------- */
  const groupSelector = '.property-grid, .gallery-grid, .why-grid, .testimonial-grid, .trust-list, .stats';
  document.querySelectorAll('.fade-up').forEach((el) => {
    const group = el.closest(groupSelector);
    if (group) {
      const siblings = Array.from(group.children).filter((c) => c.classList.contains('fade-up'));
      const index = siblings.indexOf(el);
      if (index > -1) el.style.setProperty('--fade-delay', `${Math.min(index, 4) * 0.12}s`);
    }
  });

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.fade-up').forEach((el) => fadeObserver.observe(el));

  /* ---------------------------------------------------------
     Animated stat counters
  --------------------------------------------------------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10) || 0;
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.stats__number').forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------------
     Contact form
  --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formSuccess.classList.add('is-visible');
      form.reset();
      setTimeout(() => formSuccess.classList.remove('is-visible'), 6000);
    });
  }

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
