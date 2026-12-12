(function () {
  "use strict";

  /* ---------- Loader de chargement ---------- */
  var loader = document.getElementById("loader");

  var hideLoader = function () {
    if (!loader) return;
    loader.classList.add("is-hidden");
    document.body.classList.remove("loader-active");
  };

  if (loader) {
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      document.body.classList.remove("loader-active");
    } else {
      var fill = loader.querySelector(".loader__bar-fill");
      var percent = loader.querySelector(".loader__percent");
      document.body.classList.add("loader-active");
      loader.classList.add("is-active");

      var DURATION = 1000;
      var start = null;
      var ease = function (t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      var frame = function (now) {
        if (start === null) start = now;
        var t = Math.min((now - start) / DURATION, 1);
        var p = ease(t);
        fill.style.width = p * 100 + "%";
        if (percent) percent.textContent = Math.round(p * 100) + "%";
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(hideLoader, 120);
        }
      };

      requestAnimationFrame(frame);
    }
  }

  /* ---------- Header : bordure au scroll ---------- */
  var header = document.getElementById("site-header");
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  var servicesLink = document.getElementById("nav-services");
  var servicesParent = servicesLink
    ? servicesLink.closest(".has-dropdown")
    : null;
  var servicesDropdown = document.getElementById("services-dropdown");

  var setSubmenu = function (open) {
    if (!servicesLink || !servicesParent || !servicesDropdown) return;
    servicesLink.setAttribute("aria-expanded", String(open));
    servicesParent.classList.toggle("is-open", open);
    if (window.innerWidth < 1200) {
      servicesDropdown.style.maxHeight = open
        ? servicesDropdown.scrollHeight + "px"
        : "0px";
    } else {
      servicesDropdown.style.maxHeight = "";
    }
  };

  var setServicesOpen = function (open) {
    servicesLink.setAttribute("aria-expanded", String(open));
    servicesParent.classList.toggle("is-open", open);
  };

  var setMenu = function (open) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    siteNav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    if (!open) setSubmenu(false);
  };

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (!link) return;
      if (link.id === "nav-services") return;
      setMenu(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 960) setMenu(false);
  });

  /* ---------- Dropdown Services : accordéon mobile ---------- */
  if (servicesLink && servicesParent) {
    servicesLink.addEventListener("click", function (e) {
      e.preventDefault();
      if (window.innerWidth < 1200) {
        setSubmenu(!servicesParent.classList.contains("is-open"));
      } else {
        setServicesOpen(
          servicesLink.getAttribute("aria-expanded") !== "true"
        );
      }
    });
  }

  /* ---------- Méga-menu : choix de la catégorie ---------- */
  var mega = document.querySelector(".mega");
  if (mega) {
    var cats = mega.querySelectorAll(".mega__cat");
    var pickCat = function (btn) {
      mega.setAttribute("data-active", btn.getAttribute("data-cat"));
      cats.forEach(function (c) {
        var on = c === btn;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
    };
    cats.forEach(function (btn) {
      btn.addEventListener("mouseenter", function () { pickCat(btn); });
      btn.addEventListener("focus", function () { pickCat(btn); });
      btn.addEventListener("click", function () { pickCat(btn); });
    });
  }

  /* ---------- Dropdown Services (desktop) ---------- */
  if (servicesLink && servicesParent) {
    servicesParent.addEventListener("mouseenter", function () {
      if (window.innerWidth < 1200) return;
      setServicesOpen(true);
    });
    servicesParent.addEventListener("mouseleave", function () {
      if (window.innerWidth < 1200) return;
      setServicesOpen(false);
    });
    servicesParent.addEventListener("focusin", function () {
      if (window.innerWidth < 1200) return;
      setServicesOpen(true);
    });
    servicesParent.addEventListener("focusout", function (e) {
      if (window.innerWidth < 1200) return;
      if (!servicesParent.contains(e.relatedTarget)) setServicesOpen(false);
    });
  }

  /* ---------- Dropdown Services : hauteur de l'accordéon ---------- */
  var refreshSubmenuHeight = function () {
    if (
      servicesParent &&
      servicesParent.classList.contains("is-open") &&
      window.innerWidth < 1200
    ) {
      servicesDropdown.style.maxHeight = servicesDropdown.scrollHeight + "px";
    }
  };
  window.addEventListener("resize", refreshSubmenuHeight);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshSubmenuHeight);
  }

  /* ---------- Titre hero : apparition des lettres en fondu ---------- */
  var heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      var chars = [];
      var aStart = -1;
      var addChars = function (text, isAcc) {
        var curWord = null;
        for (var ci = 0; ci < text.length; ci++) {
          if (text[ci] === " ") {
            curWord = null;
            heroTitle.appendChild(document.createTextNode(" "));
          } else {
            if (!curWord) {
              curWord = document.createElement("span");
              curWord.className = "hero__word";
              heroTitle.appendChild(curWord);
            }
            var ch = document.createElement("span");
            ch.className = "hero__char" + (isAcc ? " hero__char--accent" : "");
            ch.textContent = text[ci];
            curWord.appendChild(ch);
            chars.push(ch);
          }
        }
      };

      /* les éléments animés à part (mot qui change, accord) restent entiers */
      var parts = Array.prototype.slice.call(heroTitle.childNodes);
      heroTitle.textContent = "";
      parts.forEach(function (n) {
        if (n.nodeType === 3) {
          addChars(n.textContent.replace(/\s+/g, " "), false);
        } else if (n.classList.contains("hero-rot") || n.classList.contains("hero-keep")) {
          n.classList.add("hero__char");
          heroTitle.appendChild(n);
          chars.push(n);
        } else {
          if (n.classList.contains("accent")) aStart = chars.length;
          addChars(n.textContent.replace(/[ \t\n]+/g, " "), n.classList.contains("accent"));
        }
      });

      var revealStarted = false;
      var ci = 0;
      var last = null;
      var acc = 0;
      var lastPause = 0;
      var CHAR_DELAY = 22;
      var PAUSE = 300;

      var charFrame = function (now) {
        if (last === null) last = now;
        var delta = now - last;
        last = now;

        if (now < lastPause) {
          requestAnimationFrame(charFrame);
          return;
        }

        acc += delta;
        while (acc >= CHAR_DELAY && ci < chars.length) {
          acc -= CHAR_DELAY;
          chars[ci].classList.add("is-in");
          ci++;
          if (aStart > 0 && ci === aStart) {
            lastPause = now + PAUSE;
            acc = 0;
            break;
          }
        }

        if (ci >= chars.length) return;
        requestAnimationFrame(charFrame);
      };

      setTimeout(function () {
        if (revealStarted) return;
        revealStarted = true;
        requestAnimationFrame(charFrame);
      }, 900);
    }
  }

  /* ---------- Apparitions au scroll ---------- */
  var REVEAL_SELECTOR = [
    ".hero__label",
    ".hero__title",
    ".hero__lede",
    ".hero__actions",
    ".hero__proof",
    ".label",
    ".section__title",
    ".section__lede",
    "h1",
    "h2:not(.cookie-banner__title)",
    "h3",
    ".problem__list li",
    ".problem__outro",
    ".value__card",
    ".pb-pillar",
    ".service-card",
    ".method__step",
    ".method__outro",
    ".care__intro",
    ".care__price",
    ".care__list",
    ".care__note",
    ".care__card > .btn",
    ".price-row",
    ".pricing__note",
    ".pricing .btn",
    ".about__prose > p",
    ".faq__intro > *",
    ".faq__support",
    ".faq-item",
    ".contact__intro > *",
    ".contact-form"
  ].join(",");

  var targets = document.querySelectorAll(REVEAL_SELECTOR);
  var stagger = function (el) {
    if (el.classList.contains("value__card") ||
        el.classList.contains("pb-pillar") ||
        el.parentNode.classList.contains("problem__list") ||
        el.classList.contains("service-card") ||
        el.classList.contains("method__step") ||
        el.classList.contains("price-row") ||
        el.classList.contains("faq-item")) {
      var siblings = el.parentNode.children;
      var index = Array.prototype.indexOf.call(siblings, el);
      el.style.transitionDelay = Math.min(index * 60, 240) + "ms";
    }
  };

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(function (el) {
    el.classList.add("reveal");
    stagger(el);
    io.observe(el);
  });

  /* ---------- Accordéon FAQ ---------- */
  var faqTriggers = document.querySelectorAll(".faq-item__trigger");

  var openFaqPanel = function (panel) {
    panel.style.maxHeight = panel.scrollHeight + "px";
    panel.classList.add("is-open-panel");
  };

  var closeFaqPanel = function (panel) {
    if (!panel.classList.contains("is-open-panel")) return;
    panel.style.maxHeight = panel.scrollHeight + "px";
    panel.offsetHeight;
    panel.style.maxHeight = "0px";
    panel.classList.remove("is-open-panel");
  };

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".faq-item");
      var isOpen = trigger.getAttribute("aria-expanded") === "true";
      faqTriggers.forEach(function (t) {
        t.setAttribute("aria-expanded", "false");
        t.closest(".faq-item").classList.remove("is-open");
        closeFaqPanel(t.parentNode.querySelector(".faq-item__panel"));
      });
      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
        openFaqPanel(item.querySelector(".faq-item__panel"));
      }
    });
  });

  window.addEventListener("resize", function () {
    document.querySelectorAll(".faq-item__panel.is-open-panel").forEach(function (panel) {
      panel.style.maxHeight = panel.scrollHeight + "px";
    });
  });

  /* ---------- Formulaire ---------- */
  var form = document.getElementById("formulaire");
  if (form) {
    var status = form.querySelector(".form__status");

  var setFieldInvalid = function (field, invalid) {
    field.closest(".form__field").classList.toggle("invalid", invalid);
  };

  var validateField = function (field) {
    var valid = field.checkValidity();
    setFieldInvalid(field, !valid);
    return valid;
  };

  form.querySelectorAll(".form__field input, .form__field select, .form__field textarea").forEach(function (field) {
    field.addEventListener("blur", function () {
      if (field.value) validateField(field);
    });
  });

  /* jeton anti-spam signé par le serveur : obtenu à l'ouverture de la page, renouvelé au besoin */
  var jeton = { value: "", at: 0 };
  var chargerJeton = function () {
    return fetch("/contact.php?jeton=1", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.jeton) { jeton.value = j.jeton; jeton.at = Date.now(); } })
      .catch(function () {});
  };
  chargerJeton();

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var fields = form.querySelectorAll(".form__field input, .form__field select, .form__field textarea");
    var allValid = true;
    fields.forEach(function (field) {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      status.textContent = "Veuillez compléter les champs obligatoires.";
      status.classList.add("is-error");
      return;
    }

    var submit = form.querySelector(".form__submit");
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data.page = location.pathname;

    status.classList.remove("is-error");
    status.textContent = "Envoi en cours…";
    submit.disabled = true;

    /* jeton absent ou trop ancien (plus d'1 h 45) : on en demande un nouveau avant d'envoyer */
    var pret = jeton.value && Date.now() - jeton.at < 6300000 ? Promise.resolve() : chargerJeton();

    pret.then(function () {
      data.jeton = jeton.value;
      return fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
    })
      .then(function (r) { return r.json().then(function (j) { return r.ok && j.ok; }, function () { return false; }); })
      .catch(function () { return false; })
      .then(function (ok) {
        submit.disabled = false;
        if (ok) {
          status.textContent = "Merci. Votre demande a bien été envoyée, je reviens vers vous rapidement.";
          form.reset();
        } else {
          status.classList.add("is-error");
          status.innerHTML = "L’envoi a échoué. Écrivez-moi directement sur <a href=\"https://wa.me/33651476435\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> ou par email à <a href=\"mailto:haymarceau1@gmail.com\">haymarceau1@gmail.com</a>.";
        }
      });
  });
  }

  /* ---------- Offre choisie : pré-sélectionne le type de projet ---------- */
  document.querySelectorAll("[data-projet]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var select = document.getElementById("field-projet");
      if (select) select.value = btn.getAttribute("data-projet");
    });
  });

  /* ---------- Année du footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Bannière cookies ---------- */
  var cookieBanner = document.getElementById("cookie-banner");
  var cookieBtn = document.getElementById("cookie-btn");
  var COOKIE_KEY = "os_cookies_choice";

  var showBanner = function () {
    if (cookieBanner) cookieBanner.classList.add("is-visible");
  };

  var hideBanner = function () {
    if (cookieBanner) cookieBanner.classList.remove("is-visible");
  };

  var cookieChoice = localStorage.getItem(COOKIE_KEY);

  if (cookieBtn) {
    cookieBtn.classList.toggle("has-pending", !cookieChoice);
    cookieBtn.addEventListener("click", showBanner);
  }

  if (!cookieChoice) {
    setTimeout(showBanner, 900);
  }

  if (cookieBanner) {
    cookieBanner.querySelectorAll("button[data-cookie]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        localStorage.setItem(COOKIE_KEY, btn.getAttribute("data-cookie"));
        hideBanner();
        if (cookieBtn) cookieBtn.classList.remove("has-pending");
      });
    });
  }

  /* ---------- Retour en haut ---------- */
  var backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    var toggleBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

/* ---------- Réalisations : carrousel horizontal, un projet à la fois ---------- */
(function () {
  var root = document.querySelector(".showcase");
  if (!root) return;
  var track = root.querySelector(".showcase__track");
  var slides = root.querySelectorAll(".showcase__slide");
  var dots = root.querySelectorAll(".showcase__dot");
  var current = root.querySelector(".showcase__current");
  var DELAY = 5000;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var index = 0, timer = null, hovered = false, inView = false;
  root.style.setProperty("--showcase-delay", DELAY + "ms");

  var go = function (i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = "translateX(" + (-slides[index].offsetLeft) + "px)";
    slides.forEach(function (s, k) {
      s.classList.toggle("is-active", k === index);
      s.setAttribute("aria-hidden", k === index ? "false" : "true");
    });
    dots.forEach(function (d, k) {
      d.classList.remove("is-active");
      d.classList.toggle("is-done", k < index);
      if (k === index) { void d.offsetWidth; d.classList.add("is-active"); }
    });
    current.textContent = String(index + 1).padStart(2, "0");
    schedule();
  };

  var schedule = function () {
    clearTimeout(timer);
    var paused = hovered || !inView || reduce;
    root.classList.toggle("is-paused", paused);
    if (!paused) timer = setTimeout(function () { go(index + 1); }, DELAY);
  };

  root.querySelector(".showcase__btn--prev").addEventListener("click", function () { go(index - 1); });
  root.querySelector(".showcase__btn--next").addEventListener("click", function () { go(index + 1); });
  dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
  slides.forEach(function (s, k) {
    s.addEventListener("click", function () { if (k !== index) go(k); });
  });

  root.addEventListener("mouseenter", function () { hovered = true; schedule(); });
  root.addEventListener("mouseleave", function () { hovered = false; go(index); });

  /* glisser du doigt */
  var startX = null;
  track.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) go(index); else schedule();
    }, { threshold: 0.35 }).observe(root);
  } else {
    inView = true;
  }

  window.addEventListener("resize", function () {
    track.style.transition = "none";
    track.style.transform = "translateX(" + (-slides[index].offsetLeft) + "px)";
    requestAnimationFrame(function () { track.style.transition = ""; });
  });

  go(0);
})();

/* ---------- Titre hero : le type d'activité change, lettre par lettre ---------- */
(function () {
  var slot = document.querySelector(".hero-rot__slot");
  if (!slot) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var words = slot.querySelector(".hero-rot__words");
  var iconBox = slot.querySelector(".hero-rot__icon");
  var agree = document.querySelector(".hero-agree");

  var svg = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>";
  };

  /* f : féminin (« représentée »), m : masculin (« représenté ») */
  var ITEMS = [
    ["entreprise", "f", '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7M3 13h18"/>'],
    ["commerce", "m", '<path d="M4 10v10h16V10"/><path d="M3 10 5 4h14l2 6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-5h4v5"/>'],
    ["restaurant", "m", '<path d="M5 3v6a2.5 2.5 0 0 0 5 0V3M7.5 3v18"/><path d="M18 21V3c-2.2 1-3.5 4-3.5 8h3.5"/>'],
    ["boutique en ligne", "f", '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>'],
    ["cabinet", "m", '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.5h6V6H9zM9 11h6M9 15h4"/>'],
    ["salon", "m", '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.6 20 18M8 16.4 20 6"/>'],
    ["atelier", "m", '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>'],
    ["association", "f", '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>'],
    ["hôtel", "m", '<path d="M3 5v15M3 16h18v4M21 16v-3.5a3 3 0 0 0-3-3h-7V16"/><circle cx="7" cy="12" r="1.8"/>'],
    ["start-up", "f", '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>']
  ];

  var STEP = 22;      /* décalage entre deux lettres (ms) */
  var EVERY = 2200;   /* durée d'affichage d'un mot (ms) */
  var index = 0;

  var build = function (text) {
    var w = document.createElement("span");
    w.className = "hero-rot__word";
    for (var i = 0; i < text.length; i++) {
      var c = document.createElement("span");
      c.className = "hero-rot__ch";
      c.textContent = text[i] === " " ? " " : text[i];
      c.style.transitionDelay = i * STEP + "ms";
      w.appendChild(c);
    }
    return w;
  };

  var current = words.querySelector(".hero-rot__word");
  var first = build(current.textContent);
  words.replaceChild(first, current);
  current = first;

  var fitWidth = function (el) {
    words.style.width = el.getBoundingClientRect().width + "px";
  };

  var next = function () {
    index = (index + 1) % ITEMS.length;
    var item = ITEMS[index];

    var incoming = build(item[0]);
    incoming.classList.add("is-enter");
    words.appendChild(incoming);
    fitWidth(incoming);

    var old = current;
    old.classList.add("is-out");
    setTimeout(function () { old.remove(); }, 1100);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { incoming.classList.remove("is-enter"); });
    });
    current = incoming;

    iconBox.classList.add("is-out");
    setTimeout(function () {
      iconBox.innerHTML = svg(item[2]);
      iconBox.classList.remove("is-out");
      iconBox.classList.add("is-enter");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { iconBox.classList.remove("is-enter"); });
      });
    }, 220);

    if (agree) {
      var text = item[1] === "f" ? "e" : "";
      if (agree.textContent !== text) {
        agree.classList.add("is-swap");
        setTimeout(function () {
          agree.textContent = text;
          agree.classList.remove("is-swap");
        }, 220);
      }
    }
  };

  var timer = null;
  var start = function () {
    if (timer) return;
    timer = setInterval(next, EVERY);
  };
  var stop = function () {
    clearInterval(timer);
    timer = null;
  };

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  window.addEventListener("resize", function () { fitWidth(current); });

  /* on attend que le titre ait fini d'apparaître */
  setTimeout(function () {
    fitWidth(current);
    start();
  }, 2200);
})();
