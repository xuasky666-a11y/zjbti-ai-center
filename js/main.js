/* 浙江工商职业技术学院 · 智能服务中枢（Figma 347:2 还原）
   进场复用 CXWebDesign-UIkit useScrollReveal 范式；hero 微动效走主线程 rAF（整页截图不丢层） */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1) 滚动进场：进入视口浮现，完成后清类以免干扰悬停过渡 */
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

  /* 3) hero 照片呼吸（主线程 rAF；节流环境降级静态）
     吉祥物/主标题/气泡：静态直显，无投影、无默认律动 */
  var hero = document.querySelector('.hero');
  var photo = document.querySelector('.hero-photo');
  if (!hero || reduced || !photo) return;

  var running = false, raf = 0;
  function draw(t) {
    var s = 1 + 0.035 * (.5 + .5 * Math.sin(t / 24000 * 6.2832));
    photo.style.transform = 'scale(' + s.toFixed(4) + ')';
  }
  function loop(t) {
    if (window.__freezeMotion) {
      photo.style.transform = 'scale(1)';
      raf = requestAnimationFrame(loop);
      return;
    }
    draw(t); raf = requestAnimationFrame(loop);
  }
  function start() { if (running) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  new IntersectionObserver(function (en) {
    if (en[0].isIntersecting) start(); else stop();
  }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });
})();