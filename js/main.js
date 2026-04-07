/* ============================================
   DREAMSPACE – Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Preloader ──────────────────────────────
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 1800);
    });
    // Fallback
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 4000);
  }

  // ── Custom Cursor ──────────────────────────
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');

  if (cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .flip-card, .gallery-item, input, textarea');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('hovering');
        cursorRing.classList.add('hovering');
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('hovering');
        cursorRing.classList.remove('hovering');
      });
    });
  }

  // ── Navbar Scroll ──────────────────────────
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ── Hamburger / Mobile Menu ────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Page Transitions ───────────────────────
  const pageTransition = document.querySelector('.page-transition');
  const transitionLinks = document.querySelectorAll('a[href$=".html"]');
  transitionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('http') && pageTransition) {
        e.preventDefault();
        pageTransition.classList.add('active');
        setTimeout(() => {
          window.location.href = href;
        }, 500);
      }
    });
  });

  // ── Scroll Reveal ──────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Floating Shape Spawner ─────────────────
  function spawnFloatingShapes(container) {
    if (!container) return;

    const shapes = [
      { type: 'circle', colors: ['#FFD1DC', '#FFB347', '#A8E6A3', '#B5EAD7', '#FF8A80', '#FFCFB5'] },
    ];

    for (let i = 0; i < 12; i++) {
      const div = document.createElement('div');
      div.classList.add('floating-shape');
      const color = shapes[0].colors[Math.floor(Math.random() * shapes[0].colors.length)];
      const size = Math.random() * 60 + 20;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 8 + 6;
      const delay = Math.random() * 5;

      div.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        left: ${x}%;
        top: ${y}%;
        animation: floatDiagonal ${duration}s ease-in-out ${delay}s infinite;
        opacity: ${Math.random() * 0.3 + 0.1};
      `;

      if (Math.random() > 0.5) {
        div.style.borderRadius = '60% 40% 30% 70% / 60% 30% 70% 40%';
        div.style.animation += `, morphBlob ${duration + 2}s ease-in-out infinite`;
      }

      container.appendChild(div);
    }
  }

  document.querySelectorAll('.floating-elements').forEach(spawnFloatingShapes);

  // ── Parallax on Mouse Move ─────────────────
  const parallaxSections = document.querySelectorAll('.hero, .section');
  parallaxSections.forEach(section => {
    section.addEventListener('mousemove', (e) => {
      const shapes = section.querySelectorAll('.floating-shape');
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      shapes.forEach((shape, i) => {
        const speed = (i % 3 + 1) * 8;
        shape.style.transform += ` translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  });

  // ── Skill Bars Animation ───────────────────
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ── XP Bar Animation ──────────────────────
  const xpBars = document.querySelectorAll('.xp-bar-inner');
  const xpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        entry.target.style.width = width + '%';
        xpObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  xpBars.forEach(bar => xpObserver.observe(bar));

  // ── Counter Animation ──────────────────────
  const counters = document.querySelectorAll('.stat-number[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + suffix;
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ── Gallery Lightbox ───────────────────────
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ── Gallery Filter ─────────────────────────
  const filterBtns = document.querySelectorAll('.gallery-filter button');
  const galleryItemsFilter = document.querySelectorAll('.gallery-item[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      galleryItemsFilter.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.style.animation = 'popIn 0.5s var(--ease-out-back) both';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // ── Contact Form ───────────────────────────
  const contactForm = document.querySelector('#contact-form');
  const formSuccess = document.querySelector('.form-success');
  const submitBtn = document.querySelector('.submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (submitBtn) {
        submitBtn.classList.add('sending');
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) {
          formSuccess.classList.add('active');
        }
        launchConfetti();
      }, 1200);
    });
  }

  // ── Confetti ───────────────────────────────
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiColors = ['#FF8A80', '#FFB347', '#B5EAD7', '#FFD1DC', '#A8E6A3', '#FFCFB5', '#5CBFB3'];
    const confettiPieces = [];

    for (let i = 0; i < 120; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 12 + 6,
        h: Math.random() * 8 + 4,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5,
        speedX: Math.random() * 4 - 2,
        speedY: Math.random() * 4 + 3,
        opacity: 1,
      });
    }

    let frame = 0;
    function drawConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();

        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.003;
      });

      frame++;
      if (frame < 200) {
        requestAnimationFrame(drawConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    drawConfetti();
  }

  // ── Stagger Animation on Scroll ────────────
  const staggerGroups = document.querySelectorAll('[data-stagger]');
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.children;
        Array.from(children).forEach((child, i) => {
          child.style.animationDelay = `${i * 0.12}s`;
          child.classList.add('visible');
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  staggerGroups.forEach(group => staggerObserver.observe(group));

  // ── Emoji Wave on Hero Title ───────────────
  const waveLetters = document.querySelectorAll('.wave-text span');
  waveLetters.forEach((span, i) => {
    span.style.animationDelay = `${i * 0.05}s`;
  });

});
