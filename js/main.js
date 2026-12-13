(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  /* ---------- Mobile menu ---------- */
  var menu = $('#menu'), links = $('#links');
  if (menu && links) {
    menu.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', links).forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Certifications: show the first six, reveal the rest on request ---------- */
  (function () {
    var list = $('#cert-list'), btn = $('#cert-toggle');
    if (!list || !btn) return;
    var total = $$('.cert', list).length;
    btn.hidden = false;
    btn.textContent = 'Show all ' + total + ' certifications';
    btn.addEventListener('click', function () {
      var open = list.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Show fewer' : 'Show all ' + total + ' certifications';
    });
  })();

  /* ---------- Reveal on scroll, with staggered grids ---------- */
  $$('[data-stagger]').forEach(function (g) {
    Array.prototype.slice.call(g.children).forEach(function (c, i) {
      c.classList.add('reveal');
      c.style.setProperty('--d', (i % 4) * 80 + 'ms');
    });
  });
  $$('.job').forEach(function (j) { j.classList.add('reveal'); });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;
  $$('.reveal, .head').forEach(function (el) {
    if (io) io.observe(el); else el.classList.add('in');
  });

  /* ---------- Typed role line ---------- */
  (function () {
    var el = $('#typed');
    if (!el) return;
    var phrases = ['AI & ML Developer', 'Full-Stack Developer', 'GenAI Builder', 'Python Developer'];
    el.textContent = phrases[0];
    if (reduce) return;
    var p = 0, c = phrases[0].length, del = true;
    function tick() {
      var s = phrases[p];
      c += del ? -1 : 1;
      el.textContent = s.slice(0, c);
      var wait = del ? 32 : 70;
      if (!del && c === s.length) { del = true; wait = 1900; }
      else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; wait = 350; }
      setTimeout(tick, wait);
    }
    setTimeout(tick, 2200);
  })();

  /* ---------- Scroll: nav highlight, timeline fill, back-to-top ring ---------- */
  var navLinks = $$('#links a');
  var targets = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var timeline = $('#timeline');
  var topBtn = $('#top-btn'), ring = $('#ring');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (topBtn) {
      topBtn.classList.toggle('on', y > 500);
      if (ring) ring.style.strokeDashoffset = String(201 * (1 - (h > 0 ? clamp(y / h, 0, 1) : 0)));
    }
    if (timeline) {
      var r = timeline.getBoundingClientRect();
      timeline.style.setProperty('--p', clamp((window.innerHeight * 0.7 - r.top) / r.height, 0, 1).toFixed(3));
    }
    var current = 0;
    targets.forEach(function (t, i) {
      if (t && t.getBoundingClientRect().top < window.innerHeight * 0.35) current = i;
    });
    navLinks.forEach(function (a, i) { a.setAttribute('aria-current', i === current ? 'true' : 'false'); });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- ATS score calculator ---------- */
  (function () {
    var ids = ['hybrid', 'key', 'skill', 'fmt'];
    var weights = { hybrid: 0.40, key: 0.25, skill: 0.25, fmt: 0.10 };
    var num = $('#ats-num'), band = $('#ats-band'), bar = $('#ats-bar');
    if (!num) return;
    var shown = 66, raf = null;
    function tween(to) {
      if (reduce) { shown = to; num.textContent = to; return; }
      if (raf) cancelAnimationFrame(raf);
      var from = shown, t0 = null;
      (function step(t) {
        if (t0 === null) t0 = t;
        var k = clamp((t - t0) / 260, 0, 1);
        shown = from + (to - from) * (1 - Math.pow(1 - k, 3));
        num.textContent = Math.round(shown);
        if (k < 1) raf = requestAnimationFrame(step);
      })(performance.now());
    }
    function update() {
      var total = 0;
      ids.forEach(function (id) {
        var v = Number($('#s-' + id).value);
        $('#o-' + id).textContent = v;
        total += weights[id] * v;
      });
      var score = Math.round(total);
      bar.style.width = score + '%';
      var cls = score >= 75 ? 'strong' : score >= 50 ? 'fair' : 'poor';
      band.className = 'band ' + cls;
      band.textContent = cls.charAt(0).toUpperCase() + cls.slice(1);
      tween(score);
    }
    ids.forEach(function (id) { $('#s-' + id).addEventListener('input', update); });
    update();
  })();

  /* ---------- Contact form: opens the visitor's email app ---------- */
  (function () {
    var form = $('#contact-form'), status = $('#form-status');
    if (!form) return;
    var EMAIL = 'nandiniganta18@gmail.com';
    function say(text, withCopy) {
      status.textContent = text;
      if (withCopy) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = 'Copy email';
        b.addEventListener('click', function () {
          try {
            navigator.clipboard.writeText(EMAIL).then(function () { b.textContent = 'Copied'; }, function () {});
          } catch (e) {}
        });
        status.appendChild(b);
      }
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#f-name').value.trim();
      var email = $('#f-email').value.trim();
      var company = $('#f-company').value.trim();
      var msg = $('#f-msg').value.trim();
      if (!name || !email || !msg) { say('Please fill in your name, email and message.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('That email address does not look right. Please check it.'); return; }
      var body = msg + '\n\n' + name + '\n' + email + (company ? '\n' + company : '');
      var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio message from ' + name) + '&body=' + encodeURIComponent(body);
      say('Opening your email app. If nothing opens, email me at ' + EMAIL + '.', true);
      window.location.href = url;
    });
  })();

  var yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Starfield with constellations ---------- */
  (function () {
    var c = $('#stars');
    if (!c || !c.getContext) return;
    var ctx = c.getContext('2d');
    var hero = c.parentElement;
    var W = 0, H = 0, stars = [], mouse = { x: -9999, y: -9999 };
    var running = true, visible = true, last = 0, shoot = null, nextShoot = 0;
    var LINK = 125, REACH = 170;

    function build() {
      var r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W * H / 8500, 70, 170));
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 1.5,
          p: Math.random() * 6.28, s: 0.5 + Math.random() * 1.5,
          vx: (Math.random() - 0.5) * 0.14, vy: (Math.random() - 0.5) * 0.14,
          tint: Math.random() < 0.25
        });
      }
    }

    function frame(now) {
      if (!running) return;
      var dt = Math.min(50, now - last || 16) / 16;
      last = now;
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, dx, dy, d, near;

      for (i = 0; i < stars.length; i++) {
        a = stars[i];
        if (!reduce) {
          a.x += a.vx * dt; a.y += a.vy * dt;
          if (a.x < -5) a.x = W + 5; else if (a.x > W + 5) a.x = -5;
          if (a.y < -5) a.y = H + 5; else if (a.y > H + 5) a.y = -5;
        }
      }

      ctx.lineWidth = 1;
      for (i = 0; i < stars.length; i++) {
        a = stars[i];
        for (j = i + 1; j < stars.length; j++) {
          b = stars[j];
          dx = a.x - b.x; dy = a.y - b.y;
          if (dx > LINK || dx < -LINK || dy > LINK || dy < -LINK) continue;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.globalAlpha = 0.17 * (1 - d / LINK);
            ctx.strokeStyle = '#8da2ff';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        dx = a.x - mouse.x; dy = a.y - mouse.y;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < REACH) {
          ctx.globalAlpha = 0.5 * (1 - d / REACH);
          ctx.strokeStyle = '#a78bfa';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }

      for (i = 0; i < stars.length; i++) {
        a = stars[i];
        var tw = reduce ? 0.8 : 0.5 + 0.5 * Math.sin(now * 0.001 * a.s + a.p);
        dx = a.x - mouse.x; dy = a.y - mouse.y;
        near = clamp(1 - Math.sqrt(dx * dx + dy * dy) / REACH, 0, 1);
        ctx.globalAlpha = 0.3 + 0.7 * tw;
        ctx.fillStyle = a.tint ? '#c7d2fe' : '#ffffff';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r + near * 1.8, 0, 6.283); ctx.fill();
      }

      if (!reduce) {
        if (!shoot && now > nextShoot) {
          shoot = { x: W * (0.4 + Math.random() * 0.6), y: -10, vx: -520, vy: 300, t: 0 };
        }
        if (shoot) {
          shoot.t += dt * 16 / 1000;
          shoot.x += shoot.vx * dt * 16 / 1000;
          shoot.y += shoot.vy * dt * 16 / 1000;
          var g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x + 110, shoot.y - 63);
          g.addColorStop(0, 'rgba(255,255,255,0.95)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x + 110, shoot.y - 63); ctx.stroke();
          if (shoot.y > H || shoot.x < -120) { shoot = null; nextShoot = now + 5000 + Math.random() * 5000; }
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) requestAnimationFrame(frame);
    }

    function resume() {
      if (running && visible && !document.hidden && !reduce) { last = performance.now(); requestAnimationFrame(frame); }
    }

    build();
    nextShoot = performance.now() + 3500;
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { build(); if (reduce) frame(performance.now()); }, 120);
    });
    hero.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });

    if (reduce) { frame(performance.now()); return; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var was = visible;
        visible = entries[0].isIntersecting;
        running = visible;
        if (visible && !was) { running = true; resume(); }
      }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) running = false;
      else if (visible) { running = true; resume(); }
    });
    resume();
  })();
})();
