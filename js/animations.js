(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initHeroGsap() {
    if (prefersReduced || !window.gsap) return;

    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
    tl.from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.55 })
      .from('.hero__title', { y: 36, opacity: 0, duration: 0.7 }, '-=0.25')
      .from('.hero__desc', { y: 24, opacity: 0, duration: 0.55 }, '-=0.35')
      .from('.hero__actions .btn', { y: 18, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.25')
      .from('.hero__visual', { x: 40, opacity: 0, duration: 0.8 }, '-=0.55')
      .from('.hero-card', { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, clearProps: 'all' }, '-=0.4');
  }

  function initProcessGsap() {
    if (prefersReduced || !window.gsap) return;

    const steps = document.querySelectorAll('.process-step');
    if (!steps.length) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          window.gsap.fromTo(
            entry.target,
            { y: 24, opacity: 0.35 },
            { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }
          );
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    steps.forEach((step) => observer.observe(step));
  }

  function whenReady(fn) {
    if (window.gsap) {
      fn();
      return;
    }
    let tries = 0;
    const id = setInterval(() => {
      tries += 1;
      if (window.gsap || tries > 40) {
        clearInterval(id);
        fn();
      }
    }, 50);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    whenReady(() => {
      initHeroGsap();
      initProcessGsap();
    });
  });
})();
