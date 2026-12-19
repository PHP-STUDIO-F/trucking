(function () {
  "use strict";

  var animStyle = document.createElement("style");
  animStyle.textContent =
    ".fade-up{opacity:0;transform:translateY(30px);transition:opacity 0.65s ease,transform 0.65s ease;}" +
    ".fade-up.in-view{opacity:1;transform:translateY(0);}";
  document.head.appendChild(animStyle);


  var animateSelectors = [
    /* index.html */
    ".service-card",
    ".feature-item",
    ".step-card",
    ".fleet-card",
    ".testimonial-card",
    /* about.html */
    ".value-card",
    ".step",
    ".why-item",
    ".lane-card",
    ".team-card",
    ".check-item",
    /* about + index shared */
    ".trust-item",
    /* privacy-policy.html */
    ".pp-section",
    ".consent-card",
    ".rights-card",
    ".contact-row"
  ];

  var allAnimTargets = document.querySelectorAll(animateSelectors.join(","));

  allAnimTargets.forEach(function (el, i) {
    el.classList.add("fade-up");
    el.style.transitionDelay = (i % 4) * 0.1 + "s";
  });

  if (allAnimTargets.length > 0) {
    var animObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            animObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    allAnimTargets.forEach(function (el) { animObserver.observe(el); });
  }


  
  function runCounter(el, prefix, target, suffix, duration) {
    var start = performance.now();
    var isFloat = target % 1 !== 0;
    function tick(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased    = 1 - Math.pow(1 - progress, 3);
      var val      = eased * target;
      el.textContent = prefix + (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function watchCounters(containerSel, itemSel, duration) {
    var container = document.querySelector(containerSel);
    if (!container) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(itemSel).forEach(function (el) {
          var raw = el.textContent.trim();
          if (raw === "24/7") return;
          var m = raw.match(/^(\$?)([\d.]+)([A-Za-z%+]*)$/);
          if (!m) return;
          el.textContent = m[1] + "0" + m[3];
          runCounter(el, m[1], parseFloat(m[2]), m[3], duration);
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    obs.observe(container);
  }


  
  var stickyNav = document.querySelector(".navbar") || document.querySelector("nav");

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (!href || href === "#") return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var offset = (stickyNav ? stickyNav.offsetHeight : 64) + 16;
        var top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });


 
  var mobileMenuBtn = document.querySelector(".mobile-menu-btn");

  if (mobileMenuBtn) {
    /* --- Navbar shrink --- */
    var navbar   = document.querySelector(".navbar");
    var navInner = navbar ? navbar.querySelector(".container") : null;

    window.addEventListener("scroll", function () {
      if (navInner) navInner.style.height = window.scrollY > 80 ? "64px" : "80px";
      if (navbar)   navbar.style.transition = "all 0.3s ease";
    }, { passive: true });

    /* --- Active nav link highlight --- */
    var pageSections = document.querySelectorAll("section[id]");
    var pageNavLinks = document.querySelectorAll(".nav-links a[href^='#']");

    window.addEventListener("scroll", function () {
      var current = "";
      pageSections.forEach(function (s) {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      pageNavLinks.forEach(function (link) {
        link.style.color = link.getAttribute("href") === "#" + current
          ? "var(--primary)" : "";
      });
    }, { passive: true });

    /* --- Scroll to top (wires up existing #scrollTop button) --- */
    var scrollTopBtn = document.getElementById("scrollTop");
    if (scrollTopBtn) {
      window.addEventListener("scroll", function () {
        scrollTopBtn.classList.toggle("visible", window.scrollY > 500);
      }, { passive: true });
      scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* --- Mobile menu --- */
    var navLinks = document.querySelector(".nav-links");
    var menuOpen = false;

    var mStyle = document.createElement("style");
    mStyle.textContent =
      "@media(max-width:768px){" +
        ".nav-links.mobile-open{display:flex!important;position:absolute;top:80px;left:0;right:0;" +
          "background:#fff;flex-direction:column;padding:16px 24px 24px;" +
          "box-shadow:0 10px 30px rgba(0,0,0,0.12);gap:4px;z-index:9999;}" +
        ".nav-links.mobile-open li{width:100%;}" +
        ".nav-links.mobile-open li a{display:block;padding:10px 0;border-bottom:1px solid #f1f5f9;}" +
        // 🛠️ FIXED: display:block ki jagah display:none kiya taaki mobile par pehle se dropdown khula na aaye
        ".nav-links.mobile-open .dropdown-menu{position:static;box-shadow:none;padding:0 0 0 16px;" +
          "display:none;border-left:2px solid var(--primary);margin-top:4px;min-width:unset;border-radius:0;}" +
        ".dropdown.touch-open .dropdown-menu{display:!important;}" +
      "}";
    document.head.appendChild(mStyle);

    mobileMenuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      menuOpen = !menuOpen;
      navLinks.classList.toggle("mobile-open", menuOpen);
      mobileMenuBtn.innerHTML = menuOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    document.addEventListener("click", function (e) {
      if (menuOpen && navbar && !navbar.contains(e.target)) {
        menuOpen = false;
        navLinks.classList.remove("mobile-open");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });

    navLinks.querySelectorAll("a").forEach(function (a) {
      // Agar wo dropdown toggle link nahi hai, tabhi menu band karein
      if (!a.classList.contains('dropdown-toggle') && !a.parentElement.classList.contains('dropdown')) {
        if (!menuOpen) return;
        menuOpen = false;
        navLinks.classList.remove("mobile-open");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });

    /* --- 🛠️ FIXED: Dropdown touch functionality for Mobile --- */
    document.querySelectorAll(".dropdown > a, .dropdown-toggle").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        if (window.innerWidth > 768) return; // Laptop/Desktop par click kaam na kare (sirf hover chale)
        e.preventDefault();
        e.stopPropagation();
        
        var dd = this.closest(".dropdown");
        if (!dd) return;
        
        var wasOpen = dd.classList.contains("touch-open");
        
        // Baki agar koi dropdown khula hai toh band kar dein
        document.querySelectorAll(".dropdown.touch-open").forEach(d => {
          d.classList.remove("touch-open"); 
        });
        
        // Agar pehle se khula nahi tha, toh ab khol dein (Toggle effect)
        if (!wasOpen) {
          dd.classList.add("touch-open");
        }
      });
    });

    /* --- Hero stats counter --- */
    watchCounters(".hero-stats", ".stat-number", 1800);

    /* --- Phone formatter --- */
    var phoneInput = document.querySelector('input[type="tel"]');
    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        var d = this.value.replace(/\D/g, "").slice(0, 10);
        if      (d.length >= 7) this.value = "(" + d.slice(0,3) + ") " + d.slice(3,6) + "-" + d.slice(6);
        else if (d.length >= 4) this.value = "(" + d.slice(0,3) + ") " + d.slice(3);
        else if (d.length >= 1) this.value = "(" + d;
      });
    }

    /* --- Toast + Form validation --- */
    var toast = document.createElement("div");
    toast.id = "form-toast";
    var tStyle = document.createElement("style");
    tStyle.textContent =
      "#form-toast{position:fixed;bottom:90px;right:30px;background:#10b981;color:#fff;" +
        "padding:16px 24px;border-radius:12px;font-weight:600;font-size:0.95rem;" +
        "box-shadow:0 8px 30px rgba(16,185,129,0.35);transform:translateY(20px);opacity:0;" +
        "transition:all 0.4s ease;z-index:9999;display:flex;align-items:center;gap:10px;" +
        "max-width:340px;pointer-events:none;}" +
      "#form-toast.show{transform:translateY(0);opacity:1;}" +
      ".field-error{color:#ef4444;font-size:0.8rem;margin-top:5px;display:flex;align-items:center;gap:4px;}" +
      ".form-group input.invalid,.form-group textarea.invalid{border-color:#ef4444!important;box-shadow:0 0 0 3px rgba(239,68,68,0.12)!important;}" +
      ".form-group input.valid,.form-group textarea.valid{border-color:#10b981!important;}" +
      ".submit-btn:disabled{opacity:0.7;cursor:not-allowed;}";
    document.head.appendChild(tStyle);
    document.body.appendChild(toast);

    function showToast(msg, isErr) {
      toast.innerHTML = '<i class="fas ' + (isErr ? "fa-exclamation-circle" : "fa-check-circle") + '"></i> ' + msg;
      toast.style.background = isErr ? "#ef4444" : "#10b981";
      toast.style.boxShadow  = isErr ? "0 8px 30px rgba(239,68,68,0.35)" : "0 8px 30px rgba(16,185,129,0.35)";
      toast.classList.add("show");
      setTimeout(function () { toast.classList.remove("show"); }, 4000);
    }

    function setErr(inp, msg) {
      inp.classList.add("invalid"); inp.classList.remove("valid");
      var e = inp.parentElement.querySelector(".field-error");
      if (!e) { e = document.createElement("p"); e.className = "field-error"; inp.parentElement.appendChild(e); }
      e.innerHTML = '<i class="fas fa-exclamation-circle"></i> ' + msg;
    }

    function setOk(inp) {
      inp.classList.remove("invalid"); inp.classList.add("valid");
      var e = inp.parentElement.querySelector(".field-error");
      if (e) e.remove();
    }

    function checkField(inp) {
      var v = inp.value.trim();
      if (inp.hasAttribute("required") && !v)                                  { setErr(inp, "This field is required."); return false; }
      if (inp.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setErr(inp, "Please enter a valid email address."); return false; }
      if (inp.type === "tel"   && v && v.replace(/\D/g,"").length < 10)        { setErr(inp, "Please enter a valid 10-digit phone number."); return false; }
      setOk(inp); return true;
    }

    var contactForm = document.querySelector(".contact-form form");
    if (contactForm) {
      contactForm.querySelectorAll("input, textarea").forEach(function (inp) {
        inp.addEventListener("blur",  function () { checkField(inp); });
        inp.addEventListener("input", function () { if (inp.classList.contains("invalid")) checkField(inp); });
      });

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        this.querySelectorAll("input[required], textarea[required]").forEach(function (inp) { if (!checkField(inp)) ok = false; });
        if (!ok) { showToast("Please fix the errors above.", true); return; }
        
        var btn = this.querySelector("button[type='submit'], .submit-btn");
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'; }
        var self = this;

        fetch(this.action, {
          method: "POST",
          body: new FormData(self),
          headers: {
              'Accept': 'application/json'
          }
        })
        .then(function(response) {
          if (response.ok) {
            showToast("Thank you! A specialist will contact you within 2 hours.");
            self.reset();
            self.querySelectorAll(".valid").forEach(function (el) { el.classList.remove("valid"); });
          } else {
            showToast("Oops! Something went wrong. Please try again.", true);
          }
        })
        .catch(function(error) {
          showToast("Connection error. Please check your internet.", true);
        })
        .finally(function() {
          if (btn) { btn.disabled = false; btn.innerHTML = "Submit"; }
        });
      });
    }

    /* --- Rotating load card --- */
    var routes = ["Dallas to Chicago","LA to New York","Houston to Miami",
      "Seattle to Denver","Phoenix to Atlanta","San Diego to Boston",
      "Memphis to Nashville","Columbus to Detroit"];
    var ri = 0;
    var fp = document.querySelector(".floating-text p");
    if (fp) {
      setInterval(function () {
        fp.style.transition = "opacity 0.4s";
        fp.style.opacity = "0";
        setTimeout(function () {
          ri = (ri + 1) % routes.length;
          fp.textContent = "Just now \u2014 " + routes[ri];
          fp.style.opacity = "1";
        }, 400);
      }, 5000);
    }

  } // end index.html block


  
  var navInnerEl = document.querySelector(".nav-inner");

  if (navInnerEl) {

    /* --- Navbar shadow on scroll --- */
    var secNav = document.querySelector("nav");
    window.addEventListener("scroll", function () {
      if (secNav) secNav.style.boxShadow = window.scrollY > 60 ? "0 4px 24px rgba(0,0,0,0.4)" : "";
    }, { passive: true });

    /* --- Inject mobile hamburger button --- */
    var secNavLinks = document.querySelector(".nav-links");
    var secBreak    = document.querySelector(".toc-card") ? 900 : 700;

    var secBtn = document.createElement("button");
    secBtn.id = "sec-menu-btn";
    secBtn.innerHTML = "&#9776;";
    secBtn.setAttribute("aria-label", "Toggle menu");
    navInnerEl.appendChild(secBtn);

    var secStyle = document.createElement("style");
    secStyle.textContent =
      "#sec-menu-btn{display:none;background:none;border:1px solid rgba(255,255,255,0.25);" +
        "color:#E8A020;font-size:1.4rem;width:40px;height:40px;border-radius:6px;" +
        "cursor:pointer;align-items:center;justify-content:center;padding:0;line-height:1;}" +
      "@media(max-width:" + secBreak + "px){" +
        "#sec-menu-btn{display:flex;}" +
        ".nav-links{display:none!important;}" +
        ".nav-links.sec-open{display:flex!important;flex-direction:column;" +
          "position:absolute;top:64px;left:0;right:0;background:#0D1B2A;" +
          "padding:12px 24px 24px;gap:2px;border-bottom:2px solid #E8A020;" +
          "z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,0.4);}" +
        ".nav-links.sec-open a{display:block;padding:11px 0;" +
          "border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;" +
          "color:#8A9BB0;text-decoration:none;}" +
        ".nav-links.sec-open a:hover{color:#E8A020;}" +
      "}";
    document.head.appendChild(secStyle);

    var secOpen = false;
    secBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      secOpen = !secOpen;
      secNavLinks && secNavLinks.classList.toggle("sec-open", secOpen);
      secBtn.innerHTML = secOpen ? "&#10005;" : "&#9776;";
    });
    document.addEventListener("click", function (e) {
      if (secOpen && secNav && !secNav.contains(e.target)) {
        secOpen = false;
        secNavLinks && secNavLinks.classList.remove("sec-open");
        secBtn.innerHTML = "&#9776;";
      }
    });
    secNavLinks && secNavLinks.querySelectorAll("a").forEach(function (a) {
      if (!a.classList.contains('dropdown-toggle') && !a.parentElement.classList.contains('dropdown')) {
        secOpen = false;
        secNavLinks.classList.remove("sec-open");
        secBtn.innerHTML = "&#9776;";
      }
    });

    /* --- Scroll to top button (gold) --- */
    var sttBtn = document.createElement("button");
    sttBtn.id = "stt-btn";
    sttBtn.innerHTML = "&#8679;";
    sttBtn.setAttribute("aria-label", "Back to top");
    var sttStyle = document.createElement("style");
    sttStyle.textContent =
      "#stt-btn{position:fixed;bottom:28px;right:28px;width:48px;height:48px;" +
        "background:#E8A020;color:#0D1B2A;border:none;border-radius:50%;" +
        "font-size:1.8rem;cursor:pointer;opacity:0;visibility:hidden;" +
        "transition:opacity 0.3s,visibility 0.3s,transform 0.2s;" +
        "box-shadow:0 4px 20px rgba(232,160,32,0.4);z-index:9998;" +
        "display:flex;align-items:center;justify-content:center;line-height:1;padding:0;}" +
      "#stt-btn.stt-show{opacity:1;visibility:visible;}" +
      "#stt-btn:hover{transform:translateY(-3px);}";
    document.head.appendChild(sttStyle);
    document.body.appendChild(sttBtn);
    window.addEventListener("scroll", function () {
      sttBtn.classList.toggle("stt-show", window.scrollY > 400);
    }, { passive: true });
    sttBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* --- About page: stats counter --- */
    watchCounters(".stats-bar", ".stat-num", 1600);

    /* --- Privacy page: active TOC highlight --- */
    var tocLinks = document.querySelectorAll(".toc-list a");
    if (tocLinks.length) {
      var tocSections = document.querySelectorAll(".pp-section[id]");
      var tocStyle = document.createElement("style");
      tocStyle.textContent =
        ".toc-list li a.toc-active{color:#E8A020!important;" +
          "background:rgba(255,255,255,0.06)!important;border-left-color:#E8A020!important;}" +
        ".toc-list li a.toc-active .num{background:#E8A020!important;color:#0D1B2A!important;}";
      document.head.appendChild(tocStyle);

      function updateTOC() {
        var current = "";
        var navH = secNav ? secNav.offsetHeight : 64;
        tocSections.forEach(function (s) {
          if (s.getBoundingClientRect().top <= navH + 40) current = s.id;
        });
        tocLinks.forEach(function (link) {
          link.classList.toggle("toc-active", link.getAttribute("href") === "#" + current);
        });
      }
      window.addEventListener("scroll", updateTOC, { passive: true });
      updateTOC();

      /* STOP pill hover */
      var stopPill = document.querySelector(".stop-pill");
      if (stopPill) {
        stopPill.style.cursor = "pointer";
        stopPill.addEventListener("mouseenter", function () { this.style.cssText += "transform:scale(1.08);transition:transform 0.2s;"; });
        stopPill.addEventListener("mouseleave", function () { this.style.transform = "scale(1)"; });
      }

      /* Copy email on click */
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
        link.addEventListener("click", function () {
          if (navigator.clipboard) navigator.clipboard.writeText(this.href.replace("mailto:", "")).catch(function(){});
        });
      });
    }

  } // end secondary pages block

})();