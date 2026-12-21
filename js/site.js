(function () {
  "use strict";

  var SPARKLE_SVG =
    '<svg class="sparkle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M14.187 8.096L15 5.25L15.813 8.096C16.0231 8.83114 16.4171 9.50062 16.9577 10.0413C17.4984 10.5819 18.1679 10.9759 18.903 11.186L21.75 12L18.904 12.813C18.1689 13.0231 17.4994 13.4171 16.9587 13.9577C16.4181 14.4984 16.0241 15.1679 15.814 15.903L15 18.75L14.187 15.904C13.9769 15.1689 13.5829 14.4994 13.0423 13.9587C12.5016 13.4181 11.8321 13.0241 11.097 12.814L8.25 12L11.096 11.187C11.8311 10.9769 12.5006 10.5829 13.0413 10.0423C13.5819 9.50162 13.9759 8.83214 14.186 8.097L14.187 8.096Z" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M6 14.25L5.741 15.285C5.59267 15.8785 5.28579 16.4206 4.85319 16.8532C4.42059 17.2858 3.87853 17.5927 3.285 17.741L2.25 18L3.285 18.259C3.87853 18.4073 4.42059 18.714 4.85319 19.1468C5.28579 19.5794 5.59267 20.1215 5.741 20.715L6 21.75L6.259 20.715C6.40725 20.1216 6.71398 19.5796 7.14639 19.147C7.5788 18.7144 8.12065 18.4075 8.714 18.259L9.75 18L8.714 17.741C8.12065 17.5925 7.5788 17.2856 7.14639 16.853C6.71398 16.4204 6.40725 15.8784 6.259 15.285L6 14.25Z" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M6.5 4L6.303 4.5915C6.24777 4.75718 6.15472 4.90774 6.03123 5.03123C5.90774 5.15472 5.75718 5.24777 5.5915 5.303L5 5.5L5.5915 5.697C5.75718 5.75223 5.90774 5.84528 6.03123 5.96877C6.15472 6.09226 6.24777 6.24282 6.303 6.4085L6.5 7L6.697 6.4085C6.75223 6.24282 6.84528 6.09226 6.96877 5.96877C7.09226 5.84528 7.24282 5.75223 7.4085 5.697L8 5.5L7.4085 5.303C7.24282 5.24777 7.09226 5.15472 6.96877 5.03123C6.84528 4.90774 6.75223 4.75718 6.697 4.5915L6.5 4Z" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  var PARTICLE_SVG =
    '<svg class="particle" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M6.937 3.846L7.75 1L8.563 3.846C8.77313 4.58114 9.1671 5.25062 9.70774 5.79126C10.2484 6.3319 10.9179 6.72587 11.653 6.936L14.5 7.75L11.654 8.563C10.9189 8.77313 10.2494 9.1671 9.70874 9.70774C9.1681 10.2484 8.77413 10.9179 8.564 11.653L7.75 14.5L6.937 11.654C6.72687 10.9189 6.3329 10.2494 5.79226 9.70874C5.25162 9.1681 4.58214 8.77413 3.847 8.564L1 7.75L3.846 6.937C4.58114 6.72687 5.25062 6.3329 5.79126 5.79226C6.3319 5.25162 6.72587 4.58214 6.936 3.847L6.937 3.846Z" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  function seedParticles(pen) {
    pen.querySelectorAll(".particle").forEach(function (p) {
      var ox = (Math.random() > 0.5 ? -1 : 1) * randomInt(300, 800);
      var oy = (Math.random() > 0.5 ? -1 : 1) * randomInt(300, 800);
      p.setAttribute(
        "style",
        "--x:" + randomInt(20, 80) +
          ";--y:" + randomInt(20, 80) +
          ";--duration:" + randomInt(6, 20) +
          ";--delay:" + randomInt(1, 10) +
          ";--alpha:" + randomInt(40, 90) / 100 +
          ";--origin-x:" + ox + "%;--origin-y:" + oy +
          "%;--size:" + randomInt(40, 90) / 100
      );
    });
  }

  function upgradeSparkleButtons() {
    document.querySelectorAll("a.btn-gold, button.btn-gold").forEach(function (btn) {
      if (btn.closest(".sparkle-button")) return;
      var wrap = document.createElement("span");
      wrap.className = "sparkle-button";
      btn.parentNode.insertBefore(wrap, btn);
      wrap.appendChild(btn);
      btn.classList.add("btn-spark");

      var label = btn.childNodes;
      var text = document.createElement("span");
      text.className = "text";
      while (btn.firstChild) text.appendChild(btn.firstChild);
      btn.insertAdjacentHTML("afterbegin", '<span class="spark"></span><span class="backdrop"></span>' + SPARKLE_SVG);
      btn.appendChild(text);

      var pen = document.createElement("span");
      pen.className = "particle-pen";
      pen.setAttribute("aria-hidden", "true");
      var bits = [];
      for (var i = 0; i < 16; i++) bits.push(PARTICLE_SVG);
      pen.innerHTML = bits.join("");
      wrap.appendChild(pen);
      seedParticles(pen);
    });
  }

  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function initNewsletter() {
    var form = document.getElementById("newsletter-form");
    var note = document.getElementById("newsletter-note");
    if (!form || !note) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.textContent = "Thank you. This list will be connected once Laura confirms it is active.";
    });
  }

  function initSparkleCanvas(canvas, options) {
    if (!canvas) return;
    options = options || {};
    var density = options.density != null ? options.density : 1;
    var field = options.field || "top";
    var host = canvas.closest("section, .hero") || canvas.parentElement;
    var ctx = canvas.getContext("2d");
    if (!ctx || !host) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var mobile = window.matchMedia("(max-width: 860px)").matches;
    var width = 0;
    var height = 0;
    var particles = [];
    var lines = [];
    var raf = 0;
    var visible = true;
    var GOLD = [226, 195, 107];
    var LILAC = [201, 184, 212];

    function resize() {
      var rect = host.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticles() {
      var count = Math.max(8, Math.round((reduce ? (mobile ? 16 : 28) : mobile ? 48 : 130) * density));
      var ySpan = field === "full" ? 1 : 0.72;
      particles = [];
      for (var i = 0; i < count; i++) {
        var gold = Math.random() > 0.38;
        var col = gold ? GOLD : LILAC;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height * ySpan,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.16 - 0.03,
          r: gold && Math.random() > 0.8 ? 1.6 + Math.random() * 1.4 : 0.6 + Math.random() * 1.1,
          rgb: col,
          base: 0.25 + Math.random() * 0.65,
          tw: 0.6 + Math.random() * 2.2,
          ph: Math.random() * Math.PI * 2
        });
      }
      var lineCount = Math.round((reduce ? 0 : mobile ? 2 : 4) * density);
      lines = [];
      for (var j = 0; j < lineCount; j++) {
        lines.push({
          y: height * (0.06 + j * 0.1 + Math.random() * 0.04),
          amp: 10 + Math.random() * 18,
          len: width * (0.45 + Math.random() * 0.4),
          x: Math.random() * width * 0.3,
          speed: 0.08 + Math.random() * 0.16,
          ph: Math.random() * Math.PI * 2,
          w: 0.6 + Math.random() * 0.8
        });
      }
    }

    function draw(ts) {
      if (!visible) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      var t = (ts || 0) / 1000;

      lines.forEach(function (ln) {
        var y = ln.y + Math.sin(t * ln.speed + ln.ph) * ln.amp;
        var x0 = ln.x + Math.sin(t * ln.speed * 0.5) * 30;
        var grad = ctx.createLinearGradient(x0, y, x0 + ln.len, y);
        grad.addColorStop(0, "rgba(92,47,182,0)");
        grad.addColorStop(0.35, "rgba(92,47,182,0.28)");
        grad.addColorStop(0.55, "rgba(226,195,107,0.38)");
        grad.addColorStop(0.8, "rgba(201,184,212,0.18)");
        grad.addColorStop(1, "rgba(226,195,107,0)");
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.bezierCurveTo(x0 + ln.len * 0.3, y - ln.amp, x0 + ln.len * 0.7, y + ln.amp, x0 + ln.len, y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = ln.w;
        ctx.stroke();
      });

      var ySpan = field === "full" ? 1 : 0.72;
      particles.forEach(function (p) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height * ySpan;
          if (p.y > height * (ySpan + 0.06)) p.y = -8;
        }
        var a = p.base * (0.45 + 0.55 * Math.abs(Math.sin(t * p.tw + p.ph)));
        if (reduce) a = p.base * 0.7;
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + p.rgb[0] + "," + p.rgb[1] + "," + p.rgb[2] + "," + a + ")";
        if (p.r > 1.5) {
          ctx.shadowColor = "rgba(" + p.rgb[0] + "," + p.rgb[1] + "," + p.rgb[2] + "," + (a * 0.9) + ")";
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      if (!reduce && visible) raf = requestAnimationFrame(draw);
      else raf = 0;
    }

    function start() {
      resize();
      makeParticles();
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (!visible) return;
      if (reduce) draw(0);
      else raf = requestAnimationFrame(draw);
    }

    function stop() {
      visible = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    start();
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        visible = !!(entry && entry.isIntersecting);
        if (visible) start();
        else stop();
      }, { threshold: 0.05 });
      io.observe(host);
    }
    window.addEventListener("resize", function () {
      mobile = window.matchMedia("(max-width: 860px)").matches;
      if (visible) start();
      else {
        resize();
        makeParticles();
      }
    });
  }

  function rectsOverlap(a, b, gap) {
    return !(a.right + gap <= b.left || a.left >= b.right + gap || a.bottom + gap <= b.top || a.top >= b.bottom + gap);
  }

  function logoHitsText(logo, children, gap) {
    var lr = logo.getBoundingClientRect();
    if (lr.width === 0 || lr.height === 0) return false;
    for (var i = 0; i < children.length; i++) {
      var cr = children[i].getBoundingClientRect();
      if (cr.width === 0 || cr.height === 0) continue;
      if (rectsOverlap(lr, cr, gap)) return true;
    }
    return false;
  }

  function placeHeroLogo() {
    var logo = document.querySelector(".hero-float-logo");
    var content = document.querySelector(".hero-content");
    if (!logo || !content) return;
    if (window.innerWidth <= 860) {
      // Mobile: logo sits in normal flow, centred above the preheader.
      logo.style.display = "";
      logo.style.visibility = "visible";
      logo.style.width = "";
      logo.style.top = "";
      logo.style.right = "";
      logo.style.maxWidth = "";
      return;
    }
    logo.style.display = "";
    logo.style.visibility = "visible";
    logo.style.width = "";
    logo.style.top = "";
    logo.style.right = "";
    logo.style.maxWidth = "";

    var children = Array.prototype.slice.call(content.children).filter(function (el) {
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    var gap = 16;
    var ww = window.innerWidth;
    var w = logo.getBoundingClientRect().width;
    var minW = ww <= 480 ? 110 : ww <= 860 ? 150 : 72;
    var steps = 0;
    if (logoHitsText(logo, children, gap) && ww <= 860) {
      logo.style.top = "0.2rem";
      logo.style.right = "0.2rem";
    }
    while (logoHitsText(logo, children, gap) && w > minW && steps < 24) {
      w = Math.max(minW, w * 0.92);
      logo.style.width = w + "px";
      steps += 1;
    }
    if (logoHitsText(logo, children, gap)) {
      logo.style.visibility = "hidden";
    }
  }


  /* Touch-friendly magic: scroll-triggered shimmer + tap glow and sparkle burst.
     Desktop mouse hover keeps working exactly as before. */
  function initTouchMagic() {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var touchLayout = window.matchMedia("(max-width: 860px), (hover: none)");

    function restart(el, cls, ms) {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      window.clearTimeout(el._uylTimer);
      el._uylTimer = window.setTimeout(function () { el.classList.remove(cls); }, ms);
    }

    // Scroll-triggered gentle glow / shimmer
    if ("IntersectionObserver" in window) {
      var logo = document.querySelector(".hero-float-logo");
      var light = document.querySelector(".hero h1 .glow-light");
      var targets = [];
      if (logo) targets.push(logo);
      if (light) targets.push(light);
      document.querySelectorAll("main h2, .card, .choose-card, .quote, .pricing-box").forEach(function (el) {
        targets.push(el);
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);
          if (reduceMotion.matches || !touchLayout.matches) return;
          if (el === logo) restart(el, "uyl-reveal", 1800);
          else if (el === light) restart(el, "uyl-reveal", 2000);
          else restart(el, "uyl-shimmer", 2000);
        });
      }, { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });
      targets.forEach(function (el) { io.observe(el); });
    }

    // Tap sparkle burst (appended to body, absolutely positioned, pointer-events none)
    function burst(x, y) {
      if (reduceMotion.matches) return;
      var layer = document.createElement("span");
      layer.className = "uyl-burst";
      layer.setAttribute("aria-hidden", "true");
      layer.style.left = x + window.scrollX + "px";
      layer.style.top = y + window.scrollY + "px";
      var n = 9;
      for (var i = 0; i < n; i++) {
        var bit = document.createElement("i");
        var angle = (360 / n) * i + randomInt(-12, 12);
        bit.style.setProperty("--rot", angle + "deg");
        bit.style.setProperty("--dist", randomInt(46, 68) + "px");
        bit.style.setProperty("--bd", (randomInt(0, 8) / 100) + "s");
        layer.appendChild(bit);
      }
      document.body.appendChild(layer);
      window.setTimeout(function () { layer.remove(); }, 1100);
    }

    var lastPointerTap = 0;
    function onTap(e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest(".hero-float-logo, .hero h1 .glow-light, a.btn, button.btn, .sparkle-button");
      if (!el) return;
      if (el.classList.contains("sparkle-button")) el = el.querySelector(".btn") || el;
      var now = Date.now();
      if (e.type === "pointerdown") lastPointerTap = now;
      else if (now - lastPointerTap < 700) return; // click that follows a pointerdown
      var isTouchLike = e.pointerType ? e.pointerType !== "mouse" : true;
      if (!isTouchLike && !touchLayout.matches) return; // desktop mouse keeps hover behaviour only
      if (el.matches(".hero-float-logo, .glow-light")) restart(el, "uyl-tap", 1900);
      else restart(el, "uyl-tap", 1000);
      var x = e.clientX, y = e.clientY;
      if (!x && !y) {
        var r = el.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      burst(x, y);
    }
    if (window.PointerEvent) document.addEventListener("pointerdown", onTap, { passive: true });
    else {
      document.addEventListener("touchstart", onTap, { passive: true });
      document.addEventListener("click", onTap);
    }
  }
  initTouchMagic();

  upgradeSparkleButtons();
  initNav();
  initNewsletter();
  initSparkleCanvas(document.getElementById("hero-sparkles"), { density: 1, field: "top" });
  initSparkleCanvas(document.getElementById("sessions-sparkles"), { density: 0.55, field: "full" });
  placeHeroLogo();
  window.addEventListener("resize", placeHeroLogo);
  var logoEl = document.querySelector(".hero-float-logo");
  if (logoEl) {
    if (logoEl.complete) placeHeroLogo();
    else logoEl.addEventListener("load", placeHeroLogo);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(placeHeroLogo);
  }
})();
