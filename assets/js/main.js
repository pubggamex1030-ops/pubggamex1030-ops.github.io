/* ================= SETTINGS: sirf yahan badlo =================
   phone        : 10 digit mobile (WhatsApp + Call dono isi pe). Khali = buttons Contact page pe le jayenge.
   formEndpoint : form ki entry kahan jaaye.
                  - GitHub Pages: Google Sheet wala Apps Script URL (extras/google-sheet-form/README.md dekho)
                  - Hostinger:    "contact.php" (extras/hostinger/contact.php ko docs/ mein copy karo)
                  - Khali:        form bharne pe WhatsApp khul jayega, details ke saath (phone hona chahiye)
================================================================ */
var ARVEXA = {
  phone: "6377725640",
  formEndpoint: "",
  waText: "Hello Arvexa Filings, I would like information about registration for my NGO."
};

(function () {
  var hasPhone = /^[6-9]\d{9}$/.test(ARVEXA.phone);
  function waLink(text) { return "https://wa.me/91" + ARVEXA.phone + "?text=" + encodeURIComponent(text); }

  // WhatsApp + Call buttons
  if (hasPhone) {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var t = a.getAttribute("data-wa") || ARVEXA.waText;
      a.href = waLink(t); a.target = "_blank"; a.rel = "noopener";
    });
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
      if (!d.contains(e.target) && window.innerWidth > 960) d.classList.remove("open");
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
      cmsg.textContent = n === 0 ? "Start ticking the documents you have." : n < 4 ? "Good start. We will help with the rest." :
        n < boxes.length ? "Almost ready! Just a few more." : "You look ready to file Form 104!";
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
    if (!d.name) return show("Please enter your name.", false);
    if (!/^[6-9]\d{9}$/.test(d.phone)) return show("Please enter a valid 10-digit mobile number.", false);
    if (!form.consent.checked) return show("Please tick the consent box to continue.", false);

    var b = form.querySelector("button[type=submit]");

    if (ARVEXA.formEndpoint) {
      b.disabled = true; b.textContent = "Sending...";
      var fd = new FormData(form); fd.append("page", location.pathname);
      var isSheet = ARVEXA.formEndpoint.indexOf("script.google.com") > -1;
      fetch(ARVEXA.formEndpoint, isSheet ? { method: "POST", mode: "no-cors", body: fd } : { method: "POST", body: fd, headers: { "Accept": "application/json" } })
        .then(function (r) { return isSheet ? { ok: true } : r.json(); })
        .then(function (res) {
          if (res.ok) { form.reset(); show("Thank you! We will contact you soon.", true); }
          else show(res.error || "Something went wrong. Please message us on WhatsApp.", false);
        })
        .catch(function () { show("The form could not be sent. Please WhatsApp or call us.", false); })
        .then(function () { b.disabled = false; b.textContent = "Send Enquiry"; });
      return;
    }

    if (hasPhone) {
      var t = "Hello Arvexa Filings,\nName: " + d.name + "\nMobile: " + d.phone +
        (d.ngo ? "\nNGO: " + d.ngo : "") + (d.type ? "\nType: " + d.type : "") +
        (d.service ? "\nService: " + d.service : "") + (d.state ? "\nState: " + d.state : "") +
        (d.message ? "\nMessage: " + d.message : "");
      window.open(waLink(t), "_blank");
      show("WhatsApp is opening. Please press 'Send' there.", true);
      return;
    }
    show("The form is not set up yet. Please try again later.", false);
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