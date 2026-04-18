/* ============================================================
   BRILLIANT OUTSOURCING SERVICES — script.js v2
   ============================================================ */

(function () {
  'use strict';

  /* ── STICKY NAV ── */
  const navbar = document.getElementById('navbar');
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightNav();
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── MOBILE NAV TOGGLE ── */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    const spans = navToggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  /* ── SCROLL REVEAL ── */
  function addRevealClasses() {
    document.querySelectorAll('.service-card').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + ((i % 3) + 1));
    });
    document.querySelectorAll('.why-card').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + ((i % 3) + 1));
    });
    document.querySelectorAll('.process-step').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + (i + 1));
    });
    document.querySelectorAll('.trust-statement').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + (i + 1));
    });
    document.querySelectorAll('.testi-card').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + (i + 1));
    });
    document.querySelectorAll('.strip-stat').forEach(function (el, i) {
      el.classList.add('reveal', 'reveal-delay-' + (i + 1));
    });
    const resultsLeft = document.querySelector('.results-left');
    const resultsRight = document.querySelector('.results-right');
    if (resultsLeft) resultsLeft.classList.add('reveal');
    if (resultsRight) resultsRight.classList.add('reveal', 'reveal-delay-2');
    document.querySelectorAll('.section-header').forEach(function (el) {
      el.classList.add('reveal');
    });
    const ctaInner = document.querySelector('.cta-inner');
    if (ctaInner) ctaInner.classList.add('reveal');
  }

  addRevealClasses();

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ── RESULT BARS ── */
  const barObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.result-fill').forEach(function (fill) {
            fill.classList.add('animated');
          });
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  const resultsSection = document.querySelector('.results');
  if (resultsSection) barObserver.observe(resultsSection);

  /* ── SMOOTH SCROLL FALLBACK ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── ACTIVE NAV HIGHLIGHT ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    let current = '';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.style.color = '';
      link.style.background = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--coral)';
        link.style.background = 'var(--coral-light)';
        link.style.borderRadius = 'var(--radius-sm)';
      }
    });
  }

  /* ── FOOTER YEAR ── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── COUNTER ANIMATION for stats strip ── */
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const numEls = entry.target.querySelectorAll('.strip-num');
          numEls.forEach(function (el) {
            const text = el.textContent.trim();
            const match = text.match(/^(\d+)(.*)$/);
            if (match) {
              const num = parseInt(match[1], 10);
              const suffix = match[2];
              animateCounter(el, num, suffix);
            }
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) statsObserver.observe(statsStrip);

})();
