/* =============================================
   EMIVE | MATHEUS – GESTÃO DE RISCOS
   JavaScript: Interatividade & Animações
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  // ========== HEADER SCROLL ==========
  const header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ========== HAMBURGER MENU ==========
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fechar menu ao clicar em um link
  document.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Fechar menu ao clicar fora
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const headerH = header.offsetHeight;
      const announcementBar = document.querySelector('.announcement-bar');
      const announcementH = announcementBar ? announcementBar.offsetHeight : 0;
      const offset = headerH + announcementH + 16;
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  // ========== FAQ ACCORDION ==========
  document.querySelectorAll('.faq__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const answer = this.nextElementSibling;

      // Fechar todos
      document.querySelectorAll('.faq__question').forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        const otherAnswer = other.nextElementSibling;
        if (otherAnswer) otherAnswer.classList.remove('open');
      });

      // Abrir/fechar o clicado
      if (!isExpanded) {
        this.setAttribute('aria-expanded', 'true');
        if (answer) answer.classList.add('open');
      }
    });
  });

  // ========== AOS – SCROLL ANIMATIONS ==========
  const aosElements = document.querySelectorAll('[data-aos]');

  function checkAOS() {
    const windowHeight = window.innerHeight;

    aosElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const delay = parseInt(el.getAttribute('data-aos-delay') || '0', 10);

      if (rect.top < windowHeight - 60) {
        setTimeout(function () {
          el.classList.add('aos-animate');
        }, delay);
      }
    });
  }

  window.addEventListener('scroll', checkAOS, { passive: true });
  window.addEventListener('resize', checkAOS, { passive: true });
  checkAOS(); // Trigger on load

  // ========== ACTIVE NAV LINK ==========
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionH = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionH) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ========== WHATSAPP FLOAT – SHOW AFTER SCROLL ==========
  const wFloat = document.querySelector('.whatsapp-float');
  if (wFloat) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        wFloat.style.opacity = '1';
        wFloat.style.transform = 'scale(1)';
      } else {
        wFloat.style.opacity = '0';
        wFloat.style.transform = 'scale(0.8)';
      }
    }, { passive: true });

    // Initial state
    wFloat.style.opacity = '0';
    wFloat.style.transform = 'scale(0.8)';
    wFloat.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  // ========== COUNTER ANIMATION ==========
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));

    const interval = setInterval(function () {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(interval);
      }
      el.textContent = start + suffix;
    }, 16);
  }

  // Observe stats
  const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();

        if (text === '9+')   animateCounter(el, 9, '+');
        if (text === '24h')  { /* static */ }
        if (text === '100%') animateCounter(el, 100, '%');

        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.sobre__stat strong').forEach(function (el) {
    statsObserver.observe(el);
  });

  // ========== ANNOUNCEMENT BAR CLOSE (OPTIONAL) ==========
  const announcementBar = document.querySelector('.announcement-bar');
  if (announcementBar) {
    announcementBar.addEventListener('dblclick', function () {
      this.style.display = 'none';
    });
  }

  // ========== CTA BUTTONS – GA EVENT (PLACEHOLDER) ==========
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Google Analytics event placeholder
      if (typeof gtag !== 'undefined') {
        gtag('event', 'click_whatsapp', {
          event_category: 'CTA',
          event_label: btn.textContent.trim().slice(0, 60)
        });
      }
      // Facebook Pixel placeholder
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact');
      }
    });
  });

  // ========== ACTIVE NAV STYLES ==========
  const style = document.createElement('style');
  style.textContent = '.nav__link.active { color: var(--orange) !important; }';
  document.head.appendChild(style);

});
