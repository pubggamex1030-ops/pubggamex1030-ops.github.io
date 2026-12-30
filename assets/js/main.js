/* ================= SETTINGS: sirf yahan badlo =================
   phone        : 10 digit mobile (WhatsApp + Call dono isi pe). Khali = buttons Contact page pe le jayenge.
   formEndpoint : form ki entry kahan jaaye.
                  - GitHub Pages: Google Sheet wala Apps Script URL (extras/google-sheet-form/README.md dekho)
                  - Hostinger:    "contact.php" (extras/hostinger/contact.php ko docs/ mein copy karo)
                  - Khali:        form bharne pe WhatsApp khul jayega, details ke saath (phone hona chahiye)
================================================================ */
var ARVEXA = {
  phone: "6377725640",
  formEndpoint: "https://script.google.com/macros/s/AKfycbw36RH7Dav-tSZkI_iLeozS-43Txykn5BRGC-_ZMbykmChEmHMjG7HsTohrEDyfdhtJDA/exec",
  waText: "Hello Arvexa Filings, I would like information about registration for my NGO."
};

var HI = {"Start ticking the documents you have.": "जो दस्तावेज़ आपके पास हैं, उन पर निशान लगाएं।", "Good start. We will help with the rest.": "अच्छी शुरुआत। बाकी में हम मदद करेंगे।", "Almost ready! Just a few more.": "लगभग तैयार! बस कुछ और।", "You look ready to file Form 104!": "आप Form 104 भरने के लिए तैयार दिखते हैं!", "Please enter your name.": "अपना नाम लिखें।", "Please enter a valid 10-digit mobile number.": "सही 10 अंकों का मोबाइल नंबर लिखें।", "Please tick the consent box to continue.": "आगे बढ़ने के लिए सहमति पर निशान लगाएं।", "Sending...": "भेज रहे हैं...", "Thank you! We will contact you soon.": "धन्यवाद! हम जल्दी संपर्क करेंगे।", "Something went wrong. Please message us on WhatsApp.": "कुछ गड़बड़ हुई। WhatsApp पर मैसेज करें।", "The form could not be sent. Please WhatsApp or call us.": "फॉर्म नहीं जा सका। WhatsApp या कॉल करें।", "Send Enquiry": "भेजें", "WhatsApp is opening. Please press 'Send' there.": "WhatsApp खुल रहा है। वहां 'Send' दबाएं।", "The form is not set up yet. Please try again later.": "फॉर्म अभी चालू नहीं है। बाद में कोशिश करें।"};
function T(s) { return document.documentElement.lang === "hi" && HI[s] || s; }

(function () {
  var hasPhone = /^[6-9]\d{9}$/.test(ARVEXA.phone);
  function waLink(text) { return "https://wa.me/91" + ARVEXA.phone + "?text=" + encodeURIComponent(text); }

  // WhatsApp + Call buttons
  if (hasPhone) {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var t = a.getAttribute("data-wa") || ARVEXA.waText;
      a.href = waLink(t); a.target = "_blank"; a.rel = "noopener";
    });
    document.querySelectorAll("[data-phone]").forEach(function (a) { a.textContent = ARVEXA.phone.slice(0, 5) + " " + ARVEXA.phone.slice(5); });
    document.querySelectorAll("[data-call]").forEach(function (a) { a.href = "tel:+91" + ARVEXA.phone; });
  }

  // Mobile menu + services dropdown
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll(".nav-drop > button").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = b.parentElement, open = d.classList.toggle("open");
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav-drop.open").forEach(function (d) {
      if (!d.contains(e.target) && window.innerWidth > 1240) d.classList.remove("open");
    });
  });

  // Header: scroll karne pe chhota + shadow
  var hdr = document.querySelector(".site-header");
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle("scrolled", window.scrollY > 30); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  // Document checker (concept 2 se): tick karo, left mein meter badhta hai
  var chk = document.getElementById("checks");
  if (chk) {
    var boxes = chk.querySelectorAll("input"), cnum = document.getElementById("cnum"),
        cbar = document.getElementById("cbar"), cmsg = document.getElementById("cmsg"), cbtn = document.getElementById("cbtn");
    var upd = function () {
      var n = 0; boxes.forEach(function (b) { if (b.checked) n++; });
      cnum.textContent = n; cbar.style.width = (n / boxes.length * 100) + "%";
      cnum.parentElement.classList.remove("pop"); void cnum.offsetWidth; cnum.parentElement.classList.add("pop");
      cmsg.textContent = n === 0 ? T("Start ticking the documents you have.") : n < 4 ? T("Good start. We will help with the rest.") :
        n < boxes.length ? T("Almost ready! Just a few more.") : T("You look ready to file Form 104!");
    };
    boxes.forEach(function (b) { b.addEventListener("change", upd); });
    if (cbtn) cbtn.addEventListener("click", function (e) {
      if (!hasPhone) return; // phone nahi to Contact page
      e.preventDefault();
      var have = [], need = [];
      boxes.forEach(function (b) { (b.checked ? have : need).push(b.parentElement.textContent.trim()); });
      var t = "Hello Arvexa Filings, I want 12A + 80G for my NGO.\n\nI have:\n" + (have.length ? "- " + have.join("\n- ") : "- (none yet)") +
        "\n\nI still need:\n" + (need.length ? "- " + need.join("\n- ") : "- nothing");
      window.open(waLink(t), "_blank");
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  var shot = /[?&]shot=1/.test(location.search); // screenshot mode (check ke liye)
  if (shot) document.documentElement.classList.add("shot");
  // jo pehle screen pe dikh raha hai wo TURANT dikhe (intezaar nahi); fade sirf scroll karke aane walon pe
  var vh = window.innerHeight || 800;
  els = Array.prototype.filter.call(els, function (el) {
    if (el.getBoundingClientRect().top < vh) { el.classList.add("now", "in"); return false; }
    return true;
  });
  if ("IntersectionObserver" in window && !shot) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }

  // Contact form
  var form = document.getElementById("leadForm");
  if (!form) return;
  var msg = form.querySelector(".form-msg");
  function show(text, ok) { msg.textContent = text; msg.className = "form-msg " + (ok ? "ok" : "err"); }

  // service page se aaye to service pehle se chuna ho (?s=...)
  var s = new URLSearchParams(location.search).get("s");
  if (s && form.service) form.service.value = s;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.website.value) return; // spam
    var d = {
      name: form.name.value.trim(), phone: form.phone.value.trim(), ngo: form.ngo.value.trim(),
      type: form.type.value, service: form.service.value, state: form.state.value.trim(), message: form.message.value.trim()
    };
    if (!d.name) return show(T("Please enter your name."), false);
    if (!/^[6-9]\d{9}$/.test(d.phone)) return show(T("Please enter a valid 10-digit mobile number."), false);
    if (!form.consent.checked) return show(T("Please tick the consent box to continue."), false);

    var b = form.querySelector("button[type=submit]");

    if (ARVEXA.formEndpoint) {
      b.disabled = true; b.textContent = T("Sending...");
      var fd = new FormData(form); fd.append("page", location.pathname);
      var isSheet = ARVEXA.formEndpoint.indexOf("script.google.com") > -1;
      fetch(ARVEXA.formEndpoint, isSheet ? { method: "POST", mode: "no-cors", body: fd } : { method: "POST", body: fd, headers: { "Accept": "application/json" } })
        .then(function (r) { return isSheet ? { ok: true } : r.json(); })
        .then(function (res) {
          if (res.ok) { form.reset(); show(T("Thank you! We will contact you soon."), true); }
          else show(res.error || T("Something went wrong. Please message us on WhatsApp."), false);
        })
        .catch(function () { show(T("The form could not be sent. Please WhatsApp or call us."), false); })
        .then(function () { b.disabled = false; b.textContent = T("Send Enquiry"); });
      return;
    }

    if (hasPhone) {
      var t = "Hello Arvexa Filings,\nName: " + d.name + "\nMobile: " + d.phone +
        (d.ngo ? "\nNGO: " + d.ngo : "") + (d.type ? "\nType: " + d.type : "") +
        (d.service ? "\nService: " + d.service : "") + (d.state ? "\nState: " + d.state : "") +
        (d.message ? "\nMessage: " + d.message : "");
      window.open(waLink(t), "_blank");
      show(T("WhatsApp is opening. Please press 'Send' there."), true);
      return;
    }
    show(T("The form is not set up yet. Please try again later."), false);
  });
})();


/* FAST PAGES: jin browsers mein speculation rules nahi (Firefox/Safari), wahan link pe
   mouse/finger aate hi agla page pehle se download (prefetch) kar lo. */
(function () {
  if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) return;
  var done = {};
  function pre(e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("data-wa") || a.hasAttribute("data-call")) return;
    if (a.origin !== location.origin || a.pathname === location.pathname) return;
    var u = a.href.split("#")[0]; if (done[u]) return; done[u] = 1;
    var l = document.createElement("link"); l.rel = "prefetch"; l.href = u; document.head.appendChild(l);
  }
  document.addEventListener("mouseover", pre, { passive: true });
  document.addEventListener("touchstart", pre, { passive: true });
})();

/* SCROLL SCENES
   intro (chand + photo): scroll ke saath aage aur peeche dono, taaki upar aane pe heading wapas dikhe.
   work (file scene): SIRF neeche scroll pe chalta hai. Poora hone ke baad file band hi rehti hai, aur section chhota ho jata hai.
   [data-view]: ek baar aa gaya to wahin rukta hai, uske baad us pe koi kaam nahi hota. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(p, a, b) { var t = cl((p - a) / (b - a)); return t * t * t * (t * (6 * t - 15) + 10); }
  var html = document.documentElement, items = [], intro = $(".intro"), work = $(".work");
  if (intro) items.push({ el: intro, tau: 110, pin: 1, put: function (v) { intro.style.setProperty("--p", v.toFixed(4)); } });
  if (work) {
    var g = {}, sc = $(".sc", work), ol = $(".work-t ol", work), li = all("li", ol), ck = all(".list li", work), path = $(".form path", work), scale = 1, len = path.getTotalLength(), cos = Math.cos(1.2 * Math.PI / 180), sin = Math.sin(1.2 * Math.PI / 180);
    // pen ki nok theek wahan jahan sign ki syahi pahunchi hai (form ke andar ka point -> folder ka point)
    var tip = function (s) { var a = path.getPointAtLength(len * s), x = 159 + a.x * 215 / 220 - 205, y = 318 + a.y - 275; return [231 + x * cos - y * sin, 291 + x * sin + y * cos]; };
    ["a4", "list", "form", "phone", "pen", "cover"].forEach(function (n) { g[n] = $("." + n, sc); });
    var size = function () { scale = matchMedia("(max-width:860px)").matches ? parseFloat(getComputedStyle(sc).getPropertyValue("--k")) || .62 : 1; };
    size(); addEventListener("resize", function () { size(); draw(w.cur || 0); });
    var draw = function (p) {
      var h = ease(p, .11, .25), a = ease(p, .14, .36), l = ease(p, .19, .43), f = ease(p, .53, .72), n = ease(p, .66, .75), s = cl((p - .74) / .105), o = ease(p, .85, .92), c = ease(p, .86, .99), q = function (e, t) { e.style.transform = t; };
      q(sc, "scale(" + scale + ") rotateX(" + (20 - 2 * c) + "deg) rotateZ(" + (-9 + 7 * p) + "deg)");
      q(g.phone, "translate3d(" + -160 * h + "px,0,20px) rotate(4deg)"); g.phone.style.opacity = 1 - h;
      q(g.a4, "translate3d(" + 760 * (1 - a) + "px," + -260 * (1 - a) + "px,2px) rotate(" + (3 + 24 * (1 - a)) + "deg)");
      q(g.list, "translate3d(" + 900 * (1 - l) + "px," + 120 * (1 - l) + "px,5px) rotate(" + (-1.5 - 20 * (1 - l)) + "deg)");
      q(g.form, "translate3d(" + 860 * (1 - f) + "px," + -160 * (1 - f) + "px,9px) rotate(" + (1.2 + 18 * (1 - f)) + "deg)");
      var T = tip(s), air = 1 - n;
      q(g.pen, "translate3d(" + (T[0] - 311.5 + 90 * air + 300 * o) + "px," + (T[1] - 441 - 70 * air - 150 * o) + "px,11px) rotate(" + (30 + 3 * Math.sin(s * 22) + 8 * air) + "deg)"); g.pen.style.opacity = Math.min(n, 1 - o);
      path.style.strokeDashoffset = 1 - s;
      q(g.cover, "translateZ(14px) rotateY(" + -112 * (1 - c) + "deg)"); g.cover.style.opacity = cl((p - .855) / .03);
      ck.forEach(function (e, i) { e.classList.toggle("k", p > .435 + i * .022); });
      ol.style.setProperty("--p", p.toFixed(4));
      var k = p < .15 ? 0 : p < .54 ? 1 : p < .855 ? 2 : 3; li.forEach(function (e, i) { e.classList.toggle("on", i === k); });
    };
    var w = { el: work, tau: 170, pin: 1, once: 1, put: draw }; items.push(w);
  }
  all("[data-view]").forEach(function (el) { items.push({ el: el, tau: 120, once: 1, put: function (v) { el.style.setProperty("--v", v.toFixed(4)); } }); });
  if (!items.length) return;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) { items.forEach(function (o) { o.put(o.el === intro ? 0 : o.el === work ? .84 : 1); }); return; }
  var busy = false, last = 0, idle;
  function frame(now) {
    var dt = Math.min(50, now - last || 16), vh = innerHeight, more = false; last = now;
    items = items.filter(function (o) {
      var r = o.el.getBoundingClientRect(), first = o.cur === undefined;
      if (!first && !o.once && (r.bottom < -100 || r.top > vh + 100)) return true;
      if (!first && o.once && r.top > vh + 100) return true;
      var t = o.pin ? (r.height <= vh * 1.3 ? 0 : cl(-r.top / (r.height - vh))) : cl((vh - r.top) / (vh * .75));
      if (o.once && !first) t = Math.max(t, o.cur);
      var n = first || (o.once && r.bottom < 0) ? t : o.cur + (t - o.cur) * (1 - Math.exp(-dt / o.tau));
      if (Math.abs(t - n) < .0005) n = t; else more = true;
      if (n !== o.cur) { o.cur = n; o.put(n); }
      return !(o.once && n === 1);
    });
    if (more) requestAnimationFrame(frame); else busy = false;
  }
  function kick() { if (!busy) { busy = true; last = performance.now(); requestAnimationFrame(frame); } }
  // file scene dekh liya aur aage nikal gaye: jab scroll ruka ho tab section ko ek screen ka kar do, page wahin ka wahin rahe
  function fold() {
    if (!work || !w || w.cur !== 1 || work.classList.contains("done") || work.getBoundingClientRect().bottom > -40) return;
    var ref = work.nextElementSibling, y = ref.getBoundingClientRect().top; html.style.overflowAnchor = "none";
    work.classList.add("done"); var d = ref.getBoundingClientRect().top - y;
    if (d) scrollBy({ top: d, behavior: "instant" });
    requestAnimationFrame(function () { requestAnimationFrame(function () { html.style.overflowAnchor = ""; }); });
  }
  addEventListener("scroll", function () { kick(); clearTimeout(idle); idle = setTimeout(fold, 260); }, { passive: true });
  addEventListener("resize", kick); kick();
})();
