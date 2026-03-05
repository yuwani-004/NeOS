/* ══════════════════════════════════════════
   NeOS — script.js
   ══════════════════════════════════════════ */

'use strict';

// ── Custom Cursor ──────────────────────────
(function initCursor() {
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  if (!cursor || !cursorRing) return;

  let mx = 0, my = 0;
  let rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
})();


// ── Page Navigation ────────────────────────
(function initNav() {
  const pages   = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('[data-page]');

  function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + pageId);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      triggerReveals();
    }

    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.dataset.page === pageId);
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.dataset.page;
      if (pageId) showPage(pageId);

      // Close mobile nav if open
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav) mobileNav.classList.remove('open');
    });
  });

  // Hamburger
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  }
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  }
})();


// ── Scroll Reveal ──────────────────────────
function triggerReveals() {
  // Small delay to let the page render
  setTimeout(() => {
    const reveals = document.querySelectorAll('.page.active .reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
  }, 50);
}

// Run on initial load
document.addEventListener('DOMContentLoaded', triggerReveals);


// ── FAQ Accordion ──────────────────────────
document.addEventListener('click', (e) => {
  const faqQ = e.target.closest('.faq-q');
  if (!faqQ) return;

  const item = faqQ.closest('.faq-item');
  if (!item) return;

  const wasOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));

  // Toggle current
  if (!wasOpen) item.classList.add('open');
});


// ── Mockup Clock ──────────────────────────
(function initClock() {
  function updateClock() {
    const el = document.getElementById('mockupTime');
    if (!el) return;
    const now = new Date();
    let h = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    el.textContent = h + ':' + m + ' ' + ampm;
  }
  updateClock();
  setInterval(updateClock, 30000);
})();


// ── Nav scroll effect ──────────────────────
(function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.background = 'rgba(8,14,24,0.97)';
    } else {
      nav.style.background = 'rgba(8,14,24,0.85)';
    }
  }, { passive: true });
})();


// ── Help search (basic filter) ─────────────
(function initHelpSearch() {
  const input = document.getElementById('helpSearch');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    const articles = document.querySelectorAll('.help-article');
    articles.forEach(article => {
      const text = article.textContent.toLowerCase();
      article.style.display = (!q || text.includes(q)) ? '' : 'none';
    });
  });
})();
