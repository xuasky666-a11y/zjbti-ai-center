/* 浙江工商职业技术学院 · 智能服务中枢 交互脚本
   滚动进场复用 CXWebDesign-UIkit useScrollReveal 范式（will-reveal / is-revealed + IO 0.12） */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1) 滚动进场：进入视口浮现，完成后清除类以免干扰悬停过渡 */
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!reduced && 'IntersectionObserver' in window) {
    els.forEach(function (el) { el.classList.add('will-reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add('is-revealed');
        io.unobserve(t);
        t.addEventListener('transitionend', function () {
          t.classList.remove('will-reveal', 'is-revealed');
        }, { once: true });
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* 2) hero 胶囊锚点平滑滚动 */
  document.querySelectorAll('a[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* 3) 入口卡指针跟随光晕 */
  document.querySelectorAll('.entry-card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* 4) hero 粒子电路氛围：rAF 单循环，离屏/隐藏暂停，dpr 封顶 2 */
  var hero = document.querySelector('.hero');
  var cv = document.getElementById('fx');
  var mascot = document.querySelector('.hero-mascot');
  var mascotWrap = document.querySelector('.mascot-wrap');
  if (!hero || !cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  if (!ctx) return;
  var W = 0, H = 0, ps = [], running = false, raf = 0;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make() {
    var n = Math.min(90, Math.round(W * H / 8000));
    ps = [];
    for (var i = 0; i < n; i++) {
      ps.push({
        x: Math.random() * W, y: Math.random() * H,
        r: .8 + Math.random() * 1.6,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .18,
        p: Math.random() * Math.PI * 2, s: .5 + Math.random() * 1.2
      });
    }
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    /* 吉祥物入场 + 浮动 + 呼吸光晕（主线程驱动，整页截图不丢层） */
    if (mascot && !reduced) {
      if (mascotWrap) {
        var e = Math.min(1, Math.max(0, (t - 250) / 900));
        var ez = 1 - Math.pow(1 - e, 3);
        if (e < 1) {
          mascotWrap.style.opacity = ez.toFixed(3);
          mascotWrap.style.transform = 'translateY(' + (24 * (1 - ez)).toFixed(2) + 'px) scale(' + (.9 + .1 * ez).toFixed(3) + ')';
        } else if (mascotWrap.style.opacity !== '1') {
          mascotWrap.style.opacity = '1';
          mascotWrap.style.transform = 'none';
        }
      }
      var tt = Math.max(0, t - 1200);
      var y = -5 * (1 - Math.cos(tt / 6000 * 6.2832));
      var g = 18 + 12 * (.5 + .5 * Math.sin(t / 4000 * 6.2832));
      mascot.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
      mascot.style.filter = 'drop-shadow(0 0 ' + g.toFixed(1) + 'px rgba(51,198,255,.45))';
    }
    var i, j, p;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -4) p.x = W + 4; if (p.x > W + 4) p.x = -4;
      if (p.y < -4) p.y = H + 4; if (p.y > H + 4) p.y = -4;
      var a = .22 + .45 * (.5 + .5 * Math.sin(t / 1000 * p.s + p.p));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(159,224,255,' + a.toFixed(3) + ')';
      ctx.fill();
    }
    ctx.lineWidth = 1;
    for (i = 0; i < ps.length; i++) {
      for (j = i + 1; j < ps.length; j++) {
        var dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, d = dx * dx + dy * dy;
        if (d < 12100) {
          var al = .10 * (1 - Math.sqrt(d) / 110);
          ctx.strokeStyle = 'rgba(111,196,255,' + al.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(ps[i].x, ps[i].y);
          ctx.lineTo(ps[j].x, ps[j].y);
          ctx.stroke();
        }
      }
    }
  }
  function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
  function start() { if (running || reduced) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  resize(); make();
  if (mascotWrap && !reduced) mascotWrap.style.opacity = '0';
  draw(0);
  window.addEventListener('resize', function () { resize(); make(); if (!running) draw(0); });
  if (!reduced) {
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) start(); else stop();
    }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }
})();