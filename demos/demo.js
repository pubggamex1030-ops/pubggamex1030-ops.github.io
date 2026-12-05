// Arvexa catalogue demos - shared script (menu, gallery lightbox, demo form, toast, scroll effects)
(function () {
  var h = document.querySelector('.site-header');
  var btn = document.querySelector('.menu-btn');
  if (btn && h) btn.addEventListener('click', function () { h.classList.toggle('open'); });

  function onScroll() { if (h) h.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'demo-toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 3500);
  }
  document.querySelectorAll('[data-toast]').forEach(function (b) {
    b.addEventListener('click', function () { toast(b.getAttribute('data-toast')); });
  });

  document.querySelectorAll('.demo-form').forEach(function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = f.querySelector('.form-ok');
      if (ok) { ok.textContent = f.getAttribute('data-ok'); ok.hidden = false; }
      f.reset();
    });
  });

  document.querySelectorAll('.verify-form').forEach(function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var r = document.querySelector('.verify-res'); if (r) r.hidden = false;
    });
  });

  // gallery lightbox
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  if (items.length) {
    var lb = document.createElement('div'); lb.className = 'lightbox';
    lb.innerHTML = '<button class="lb-x" type="button" aria-label="Close">&times;</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), cap = lb.querySelector('p');
    items.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault(); img.src = a.getAttribute('href');
        var s = a.querySelector('span'); cap.textContent = s ? s.textContent : '';
        lb.classList.add('show');
      });
    });
    lb.addEventListener('click', function (ev) { if (ev.target !== img) lb.classList.remove('show'); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') lb.classList.remove('show'); });
  }

  // reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (x) { io.observe(x); });
  } else { rv.forEach(function (x) { x.classList.add('in'); }); }
})();
