(() => {
  const config = window.APPNEXA_CONFIG || {};
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('copyright-year');
  const sections = document.querySelectorAll('main section[id]');

  const NAV_BREAKPOINT = 960;

  /** Build a WhatsApp deep link from central config. */
  function buildWhatsAppUrl(customMessage) {
    const base = config.whatsapp || `https://wa.me/${config.whatsappNumber || '923100012746'}`;
    const message = customMessage || config.whatsappMessage || '';
    if (!message) return base;
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}text=${encodeURIComponent(message)}`;
  }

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
    const defaultWa = buildWhatsAppUrl();
    const phone = config.phoneDisplay || '';

    const pairs = [
      ['contact-email-link', `mailto:${email}`, email],
      ['footer-email', `mailto:${email}`, email],
      ['contact-whatsapp-link', defaultWa],
      ['footer-whatsapp', defaultWa],
      ['whatsapp-float', defaultWa],
      ['hero-whatsapp-cta', defaultWa],
      ['contact-whatsapp-cta', defaultWa],
    ];

    pairs.forEach(([id, href, text]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.setAttribute('href', href);
      if (text && el.dataset.keepLabel !== 'true') el.textContent = text;
    });

    const phoneEls = document.querySelectorAll('[data-phone-display]');
    phoneEls.forEach((el) => {
      if (phone) el.textContent = phone;
    });

    // Package / data-whatsapp-message buttons
    document.querySelectorAll('[data-whatsapp-package]').forEach((el) => {
      const key = el.getAttribute('data-whatsapp-package');
      const pkg = (config.packages && config.packages[key]) || null;
      const msg = pkg ? pkg.message : config.whatsappMessage;
      el.setAttribute('href', buildWhatsAppUrl(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-whatsapp-message]').forEach((el) => {
      const msg = el.getAttribute('data-whatsapp-message');
      el.setAttribute('href', buildWhatsAppUrl(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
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
      if (!href || href === '#') return;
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

  function isNavOpen() {
    return Boolean(navMenu && navMenu.classList.contains('is-open'));
  }

  function closeNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    if (navOverlay) {
      navOverlay.classList.remove('is-open');
      navOverlay.setAttribute('aria-hidden', 'true');
    }
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  function openNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add('is-open');
    if (navOverlay) {
      navOverlay.classList.add('is-open');
      navOverlay.setAttribute('aria-hidden', 'false');
    }
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }

  function toggleNav() {
    if (isNavOpen()) closeNav();
    else openNav();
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

    // Map sections without nav entries to nearest related link
    const sectionAlias = {
      'why-us': 'about',
      process: 'services',
    };
    const activeSection = sectionAlias[current] || current;

    navLinks.forEach((link) => {
      const match = link.getAttribute('data-section') === activeSection;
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
        closeNav();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function initNavChrome() {
    if (navToggle) navToggle.addEventListener('click', toggleNav);
    if (navOverlay) navOverlay.addEventListener('click', closeNav);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isNavOpen()) closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > NAV_BREAKPOINT) closeNav();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setYear();
    applyContactLinks();
    renderSocial('social-links');
    renderSocial('footer-social');
    initIcons();
    initSmoothAnchors();
    initNavChrome();
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  });

  // Expose helper for debugging / future use
  window.APPNEXA = { buildWhatsAppUrl, closeNav };
})();
