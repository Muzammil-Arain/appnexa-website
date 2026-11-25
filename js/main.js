(() => {
  const config = window.APPNEXA_CONFIG || {};
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('copyright-year');
  const sections = document.querySelectorAll('main section[id]');

  const PROJECTS = {
    alpha: {
      title: 'Project Alpha',
      description:
        'Demo placeholder for a marketplace-style mobile application. Replace this with a real project name, summary, and screenshots.',
      technologies: 'React Native, Firebase',
      platform: 'Android & iOS',
      details: 'Intended for product discovery, listings, and checkout flows. Demo content only.',
    },
    beacon: {
      title: 'Project Beacon',
      description:
        'Demo placeholder for a service booking application. Use this card structure for a real case study later.',
      technologies: 'Android, REST APIs',
      platform: 'Android',
      details: 'Covers scheduling, notifications, and provider profiles. Demo content only.',
    },
    cascade: {
      title: 'Project Cascade',
      description:
        'Demo placeholder for a productivity application with payments and push notifications.',
      technologies: 'iOS, Stripe, Push Notifications',
      platform: 'iOS',
      details: 'Illustrates portfolio modal fields for stack and platform. Demo content only.',
    },
  };

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function setYear() {
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function applyContactLinks() {
    const email = config.email || 'hello@example.com';
    const whatsapp = config.whatsapp || 'https://wa.me/0000000000';
    const message = encodeURIComponent(config.whatsappMessage || '');
    const waHref = message ? `${whatsapp}${whatsapp.includes('?') ? '&' : '?'}text=${message}` : whatsapp;

    const pairs = [
      ['contact-email-link', `mailto:${email}`, email],
      ['footer-email', `mailto:${email}`, email],
      ['contact-whatsapp-link', waHref],
      ['footer-whatsapp', waHref],
      ['whatsapp-float', waHref],
    ];

    pairs.forEach(([id, href, text]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.setAttribute('href', href);
      if (text) el.textContent = text;
    });
  }

  function renderSocial(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const social = config.social || {};
    const icons = {
      linkedin: 'briefcase',
      facebook: 'thumbs-up',
      twitter: 'megaphone',
      instagram: 'camera',
      github: 'code-2',
    };

    container.innerHTML = '';
    Object.entries(icons).forEach(([key, icon]) => {
      const href = social[key];
      if (!href) return;
      const a = document.createElement('a');
      a.href = href;
      a.setAttribute('aria-label', key);
      if (href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.innerHTML = `<i data-lucide="${icon}"></i>`;
      container.appendChild(a);
    });
  }

  function closeNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  function toggleNav() {
    const open = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  }

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 500);

    let current = 'home';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (y >= top) current = section.id;
    });

    navLinks.forEach((link) => {
      const match = link.getAttribute('data-section') === current;
      link.classList.toggle('active', match);
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeNav();
      });
    });
  }

  function openModal(projectKey) {
    const data = PROJECTS[projectKey];
    const modal = document.getElementById('portfolio-modal');
    if (!data || !modal) return;

    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-desc').textContent = data.description;
    const meta = document.getElementById('modal-meta');
    meta.innerHTML = `
      <li><strong>Technologies:</strong> ${data.technologies}</li>
      <li><strong>Platform:</strong> ${data.platform}</li>
      <li><strong>Details:</strong> ${data.details}</li>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    initIcons();
  }

  function closeModal() {
    const modal = document.getElementById('portfolio-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function initPortfolio() {
    document.querySelectorAll('.portfolio-open').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.project));
    });
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setYear();
    applyContactLinks();
    renderSocial('social-links');
    renderSocial('footer-social');
    initIcons();
    initSmoothAnchors();
    initPortfolio();
    onScroll();

    if (navToggle) navToggle.addEventListener('click', toggleNav);
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeNav();
    });
  });
})();
