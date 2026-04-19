/* ============================================
   Afford-A-Door Inc. - Main JavaScript
   ============================================ */

// ---- Mobile Menu ----
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      nav.classList.toggle('open');
      // Add close button inside nav if not already present
      if (nav.classList.contains('open') && !nav.querySelector('.nav-close')) {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'nav-close';
        closeBtn.innerHTML = '&times;';
        closeBtn.addEventListener('click', function () {
          nav.classList.remove('open');
        });
        nav.prepend(closeBtn);
      }
    });
  }

  // ---- FAQ Accordion ----
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const answer = this.nextElementSibling;
      const isOpen = answer.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-answer').forEach(function (a) { a.classList.remove('open'); });
      document.querySelectorAll('.faq-question').forEach(function (q) { q.classList.remove('open'); });

      if (!isOpen) {
        answer.classList.add('open');
        this.classList.add('open');
      }
    });
  });

  // ---- Contact / Quote Form Submission ----
  const forms = document.querySelectorAll('.contact-form, .quote-form');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const success = form.querySelector('.form-success');
      if (success) {
        success.style.display = 'block';
        success.textContent = '✅ Thank you! We\'ll contact you within 1 business day.';
      }
      form.reset();
      setTimeout(function () {
        if (success) success.style.display = 'none';
      }, 6000);
    });
  });

  // ---- Scroll-reveal fade-up ----
  const fadeEls = document.querySelectorAll('.fade-up-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Sticky header shadow ----
  window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (header) {
      if (window.scrollY > 60) {
        header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.14)';
      } else {
        header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
      }
    }
  });
});
