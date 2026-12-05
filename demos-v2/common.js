// Arvexa demo sites v2: shared behaviour. Pages opt in with data-* attributes.
(function () {
  if (/[?&]shot/.test(location.search)) document.documentElement.classList.add('noanim');
  var hd = document.querySelector('[data-header]');
  document.querySelectorAll('[data-menu]').forEach(function (b) {
    b.addEventListener('click', function () { if (hd) hd.classList.toggle('open'); });
  });
  if (hd) {
    var f = function () { hd.classList.toggle('sc', window.scrollY > 30); };
    window.addEventListener('scroll', f, { passive: true }); f();
    hd.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { hd.classList.remove('open'); }); });
  }
  var t;
  function toast(m) {
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = m; t.classList.add('show'); clearTimeout(t._x);
    t._x = setTimeout(function () { t.classList.remove('show'); }, 3800);
  }
  window.demoToast = toast;
  document.querySelectorAll('[data-toast]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); toast(b.getAttribute('data-toast')); });
  });
  // demo forms: <form data-demo="message">
  document.querySelectorAll('form[data-demo]').forEach(function (fm) {
    fm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = fm.querySelector('.form-ok');
      if (ok) { ok.textContent = fm.getAttribute('data-demo'); ok.classList.add('show'); } else { toast(fm.getAttribute('data-demo')); }
      var r = fm.getAttribute('data-reveal'); if (r) { var el = document.querySelector(r); if (el) el.hidden = false; }
    });
  });
  // amount pickers: container [data-amounts] with buttons [data-a]; target [data-give] text uses data-label "Donate {a}"
  document.querySelectorAll('[data-amounts]').forEach(function (box) {
    var give = document.querySelector(box.getAttribute('data-amounts'));
    var label = give ? give.getAttribute('data-label') : '';
    var monthly = false, amt = 0;
    function upd() { if (give) give.textContent = label.replace('{a}', '₹' + amt.toLocaleString('en-IN')) + (monthly ? (give.getAttribute('data-month') || '') : ''); }
    box.querySelectorAll('[data-a]').forEach(function (b) {
      if (b.classList.contains('on')) amt = +b.getAttribute('data-a');
      b.addEventListener('click', function () {
        box.querySelectorAll('[data-a]').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); amt = +b.getAttribute('data-a'); upd();
      });
    });
    var tg = document.querySelectorAll('[data-freq]');
    tg.forEach(function (b) {
      b.addEventListener('click', function () {
        tg.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        monthly = b.getAttribute('data-freq') === 'monthly'; upd();
      });
    });
    upd();
  });
  // simple auto slideshow: [data-slides] children fade
  document.querySelectorAll('[data-slides]').forEach(function (s) {
    var k = s.children, i = 0; if (k.length < 2) return;
    setInterval(function () { k[i].classList.remove('on'); i = (i + 1) % k.length; k[i].classList.add('on'); }, 4500);
  });
  // counters: [data-count="1200"]
  var rv = document.querySelectorAll('.rv,[data-count]');
  function count(el) {
    var end = +el.getAttribute('data-count'), suf = el.getAttribute('data-suf') || '', st = null;
    function step(ts) { if (!st) st = ts; var p = Math.min((ts - st) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + suf; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add('in');
        if (x.target.hasAttribute('data-count')) count(x.target);
        io.unobserve(x.target);
      });
    }, { rootMargin: '0px 0px -50px 0px' });
    rv.forEach(function (x) { io.observe(x); });
  } else { rv.forEach(function (x) { x.classList.add('in'); }); }
})();
