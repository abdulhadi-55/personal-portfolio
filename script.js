/* =====================================================================
   ABDUL HADI — PORTFOLIO SCRIPT
   Organized into clearly commented, independent feature blocks.
   Each block is wrapped so one feature failing never blocks another.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------------
     1. PRELOADER
     A short terminal-style boot message, then fade the preloader out.
     ------------------------------------------------------------------- */
  (function preloader() {
    const preloader = document.getElementById('preloader');
    const textEl = document.getElementById('preloaderText');
    const message = 'loading portfolio...';
    let i = 0;

    function typeBoot() {
      if (i < message.length) {
        textEl.textContent += message.charAt(i);
        i++;
        setTimeout(typeBoot, 35);
      }
    }
    typeBoot();

    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
      }, 500);
    });

    // Fallback: hide preloader even if 'load' is slow/blocked
    setTimeout(() => preloader.classList.add('loaded'), 3000);
  })();

  /* -------------------------------------------------------------------
     2. DARK / LIGHT MODE TOGGLE (persisted with localStorage)
     ------------------------------------------------------------------- */
  (function themeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('ah-theme');

    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';

      if (next === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem('ah-theme', next);
    });
  })();

  /* -------------------------------------------------------------------
     3. STICKY NAVBAR STYLE ON SCROLL + ACTIVE LINK HIGHLIGHT
     ------------------------------------------------------------------- */
  (function navbarScroll() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);

      // Highlight the nav link for the section currently in view
      let currentId = '';
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          currentId = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    });
  })();

  /* -------------------------------------------------------------------
     4. MOBILE HAMBURGER MENU
     ------------------------------------------------------------------- */
  (function mobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close the mobile menu after a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  })();

  /* -------------------------------------------------------------------
     5. SCROLL PROGRESS BAR
     Fills left-to-right based on how far the user has scrolled the page.
     ------------------------------------------------------------------- */
  (function scrollProgress() {
    const bar = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${percent}%`;
    });
  })();

  /* -------------------------------------------------------------------
     6. TYPING ANIMATION (hero code window role text)
     Cycles through job titles with a type-then-delete effect.
     ------------------------------------------------------------------- */
  (function typingEffect() {
    const target = document.getElementById('typedRole');
    if (!target) return;

    const roles = [
      'Full Stack Developer',
      'Python Developer',
      'Shopify Developer',
      'Canva Designer',
      'Video Editor',
      'Freelancer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        target.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          deleting = true;
          setTimeout(tick, 1400); // pause before deleting
          return;
        }
      } else {
        charIndex--;
        target.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(tick, deleting ? 45 : 85);
    }

    tick();
  })();

  /* -------------------------------------------------------------------
     7. SCROLL REVEAL ANIMATIONS
     Elements marked with [data-reveal] fade/slide in once visible.
     ------------------------------------------------------------------- */
  (function scrollReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  })();

  /* -------------------------------------------------------------------
     8. ANIMATED SKILL PROGRESS BARS
     Fills each bar to its data-percent only when scrolled into view.
     ------------------------------------------------------------------- */
  (function skillBars() {
    const bars = document.querySelectorAll('.skill-bar');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.skill-fill');
          const percent = entry.target.getAttribute('data-percent');
          fill.style.width = `${percent}%`;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    bars.forEach((bar) => observer.observe(bar));
  })();

  /* -------------------------------------------------------------------
     9. CUSTOM CURSOR (desktop pointer devices only)
     ------------------------------------------------------------------- */
  (function customCursor() {
    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouchDevice) {
      document.body.classList.add('no-custom-cursor');
      return;
    }

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');

    window.addEventListener('mousemove', (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    });

    // Grow the ring slightly over interactive elements
    document.querySelectorAll('a, button, .service-card, .portfolio-card, .info-card, .cert-card')
      .forEach((el) => {
        el.addEventListener('mouseenter', () => ring.classList.add('cursor-active'));
        el.addEventListener('mouseleave', () => ring.classList.remove('cursor-active'));
      });
  })();

  /* -------------------------------------------------------------------
     10. BACK TO TOP BUTTON
     ------------------------------------------------------------------- */
  (function backToTop() {
    const btn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* -------------------------------------------------------------------
     11. CONTACT FORM (front-end only demo submission)
     No backend is connected yet — this simply confirms the message was
     composed and resets the form. Replace with a real endpoint later.
     ------------------------------------------------------------------- */
  (function contactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Thanks! Your message has been noted — I will reply by email soon.';
      form.reset();

      setTimeout(() => { status.textContent = ''; }, 5000);
    });
  })();

  /* -------------------------------------------------------------------
     12. FOOTER YEAR
     ------------------------------------------------------------------- */
  (function footerYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
  })();

});
