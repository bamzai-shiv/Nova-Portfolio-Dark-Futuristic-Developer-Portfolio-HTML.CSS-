/* ============================================
   NOVA PORTFOLIO — MAIN JAVASCRIPT
   ============================================ */

'use strict';

/* ── CURSOR ─────────────────────────────────── */
(function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .btn, .filter-btn, .tech-item, .project-card-full, .skill-card, .hamburger').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
})();

/* ── SCROLL PROGRESS ────────────────────────── */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ── NAVBAR ─────────────────────────────────── */
(function initNavbar() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Active link
  const links = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const page  = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── HAMBURGER ──────────────────────────────── */
(function initHamburger() {
  const btn     = document.querySelector('.hamburger');
  const menu    = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.menu-overlay');
  if (!btn || !menu) return;

  function close() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    overlay && overlay.classList.remove('open');
  }

  btn.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    overlay && overlay.classList.toggle('open', open);
  });

  overlay && overlay.addEventListener('click', close);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();

/* ── CANVAS PARTICLES ───────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles, gridLines;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r  = Math.random() * 1.5 + 0.5;
      this.a  = Math.random() * 0.6 + 0.2;
      this.color = Math.random() > 0.5 ? '#00d4ff' : '#b44dff';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.a;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    resize();
    const count = Math.floor((W * H) / 14000);
    particles = Array.from({ length: Math.min(count, 120) }, () => new Particle());
  }

  function drawGrid() {
    const sp = 60;
    const sc = window.scrollY * 0.08;
    ctx.strokeStyle = 'rgba(0,212,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += sp) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = -sp + (sc % sp); y < H; y += sp) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - d / maxDist) * 0.15;
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const grad = ctx.createRadialGradient(W*0.5, H*0.3, 0, W*0.5, H*0.3, H*0.9);
    grad.addColorStop(0,   'rgba(0,20,60,0.4)');
    grad.addColorStop(0.5, 'rgba(5,0,20,0.2)');
    grad.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawGrid();
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => { resize(); init(); }, { passive: true });
  init();
  animate();
})();

/* ── TYPING ANIMATION ───────────────────────── */
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Full Stack Developer',
    'AI Engineer',
    'UI/UX Designer',
    'Open Source Creator',
    'Cloud Architect'
  ];

  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 90);
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 45);
    }
  }
  setTimeout(tick, 800);
})();

/* ── SCROLL REVEAL ──────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach((el, i) => {
    el.dataset.delay = el.dataset.delay || (i % 4) * 80;
    obs.observe(el);
  });
})();

/* ── SKILL BARS ─────────────────────────────── */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.pct + '%';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => obs.observe(b));
})();

/* ── PROJECT FILTER ─────────────────────────── */
(function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card-full');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;

      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        }
      });
    });
  });
})();

/* ── CONTACT FORM ───────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name:    { el: form.querySelector('#name'),    msg: form.querySelector('#name-err'),    rule: v => v.trim().length >= 2 },
    email:   { el: form.querySelector('#email'),   msg: form.querySelector('#email-err'),   rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    subject: { el: form.querySelector('#subject'), msg: form.querySelector('#subject-err'), rule: v => v.trim().length >= 3 },
    message: { el: form.querySelector('#message'), msg: form.querySelector('#message-err'), rule: v => v.trim().length >= 10 },
  };

  function validate(key) {
    const f = fields[key];
    if (!f.el) return true;
    const ok = f.rule(f.el.value);
    f.el.classList.toggle('error', !ok);
    f.msg && f.msg.classList.toggle('visible', !ok);
    return ok;
  }

  Object.keys(fields).forEach(k => {
    fields[k].el && fields[k].el.addEventListener('blur', () => validate(k));
    fields[k].el && fields[k].el.addEventListener('input', () => {
      if (fields[k].el.classList.contains('error')) validate(k);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(fields).map(k => validate(k)).every(Boolean);
    if (!ok) return;

    const btn = form.querySelector('.btn-submit');
    const suc = document.getElementById('form-success');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      suc && suc.classList.add('visible');
      setTimeout(() => suc && suc.classList.remove('visible'), 4000);
    }, 1500);
  });
})();

/* ── SMOOTH SCROLL ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id  = a.getAttribute('href').slice(1);
    const el  = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── PARALLAX HERO ──────────────────────────── */
(function initParallax() {
  const hero = document.querySelector('.hero-visual');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hero.style.transform = `translateY(${y * 0.08}px)`;
  }, { passive: true });
})();

/* ── COUNTER ANIMATION ──────────────────────── */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-number[data-count]');
  if (!nums.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.count);
      const suf = el.dataset.suffix || '';
      let   cur = 0;
      const step = Math.ceil(end / 60);
      const t = setInterval(() => {
        cur = Math.min(cur + step, end);
        el.textContent = cur + suf;
        if (cur >= end) clearInterval(t);
      }, 25);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => obs.observe(n));
})();

/* ── CONSOLE EASTER EGG ─────────────────────── */
console.log(`%c
███╗   ██╗ ██████╗ ██╗   ██╗ █████╗
████╗  ██║██╔═══██╗██║   ██║██╔══██╗
██╔██╗ ██║██║   ██║██║   ██║███████║
██║╚██╗██║██║   ██║╚██╗ ██╔╝██╔══██║
██║ ╚████║╚██████╔╝ ╚████╔╝ ██║  ██║
╚═╝  ╚═══╝ ╚═════╝   ╚═══╝  ╚═╝  ╚═╝

Portfolio v2.0 — Built with 💙 by Nova Dev
`, 'color: #00d4ff; font-family: monospace;');
