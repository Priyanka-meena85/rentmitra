/* =====================================================================
   RentMitraa Shell  —  assets/js/rm-shell.js
   Injects the mega-menu header + footer on every page from one source of
   truth (assets/js/rm-catalog.js, generated from build/catalog.js).
   Also provides: FAQ accordion, scroll reveal, toasts, active-link state.
   ===================================================================== */
(function () {
  'use strict';

  var C = window.RM_CATALOG;
  if (!C) { console.error('[rm-shell] rm-catalog.js must load before rm-shell.js'); return; }

  var B = C.brand, F = C.features, G = C.groups, P = C.personas, PI = C.pillars;

  /* ---- path helpers: pages live at / and /features/, so links need a prefix ---- */
  var inFeatures = /\/features\//.test(location.pathname);
  var R = inFeatures ? '../' : './';
  function url(p) { return R + p.replace(/^\.\//, ''); }
  function featureUrl(slug) { return inFeatures ? slug + '.html' : 'features/' + slug + '.html'; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { return document.getElementById(id); }
  function icon(f) { return (f.iconStyle || 'fa-solid') + ' ' + f.icon; }

  /* =================================================================
     1. HEADER
     ================================================================= */
  function featuresMega() {
    var personaItems = P.map(function (p) {
      var first = p.features[0];
      return '<a class="rm-mega__item" href="' + featureUrl(first) + '">' +
        '<span class="rm-mega__ico"><i class="fa-solid ' + p.icon + '"></i></span>' +
        '<span><span class="rm-mega__name">' + esc(p.name) + '</span>' +
        '<span class="rm-mega__desc">' + esc(p.blurb) + '</span></span></a>';
    }).join('');

    // "What we do" column: group headings, each with its features
    var groupLinks = G.map(function (g) {
      var items = F.filter(function (f) { return f.group === g.slug; })
        .map(function (f) {
          return '<a class="rm-mega__link" href="' + featureUrl(f.slug) + '">' +
            '<i class="' + icon(f) + '"></i>' + esc(f.name) + '</a>';
        }).join('');
      return '<div style="margin-bottom:14px">' +
        '<div style="font-size:.72rem;font-weight:800;color:var(--rm-char-900);' +
        'margin:0 0 5px 10px;display:flex;align-items:center;gap:7px">' +
        '<i class="fa-solid ' + g.icon + '" style="color:var(--rm-terra-600);font-size:.68rem"></i>' +
        esc(g.name) + '</div>' +
        '<div class="rm-mega__cols2">' + items + '</div></div>';
    }).join('');

    return '<div class="rm-mega" id="rmMegaFeatures" role="region" aria-label="Features menu">' +
      '<div class="rm-mega__inner">' +
        '<div class="rm-mega__col">' +
          '<div class="rm-mega__title">Aap kaun ho</div>' +
          '<div class="rm-mega__list">' + personaItems + '</div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">Saare solutions <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:.66rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col" style="max-height:62vh;overflow-y:auto">' +
          '<div class="rm-mega__title">Hum kya karte hain</div>' +
          groupLinks +
          '<a class="rm-mega__all" href="' + url('features/index.html') + '">Saare ' + F.length + ' features <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__promo">' +
          '<div class="rm-mega__spark"><i class="fa-solid fa-wand-magic-sparkles"></i></div>' +
          '<div class="rm-mega__title">List me nahi hai?</div>' +
          '<h4>Hum custom bhi banate hain.</h4>' +
          '<p>Aapka business thoda alag hai? Plot, PG, society ya kuch aur — problem bataiye, hum woh flow aapke liye bana denge.</p>' +
          '<a class="rm-promo-cta" href="' + waLink('Namaste! Mujhe apne property business ke liye kuch custom chahiye.') + '" target="_blank" rel="noopener">Apni problem bataiye <i class="fa-solid fa-arrow-right"></i></a>' +
        '</div>' +
      '</div></div>';
  }

  function solutionsMega() {
    var pillarItems = PI.map(function (p) {
      return '<a class="rm-mega__item" href="' + url('solutions.html') + '#' + p.slug + '">' +
        '<span class="rm-mega__ico"><i class="fa-solid ' + p.icon + '"></i></span>' +
        '<span><span class="rm-mega__name">' + esc(p.name) + '</span>' +
        '<span class="rm-mega__desc">' + esc(p.headline) + '</span></span></a>';
    }).join('');

    var allProblems = PI.reduce(function (a, p) { return a.concat(p.problems); }, []);
    var topProblems = allProblems.slice(0, 12).map(function (pr, i) {
      var pillar = PI.find(function (p) { return p.problems.indexOf(pr) > -1; });
      return '<a class="rm-mega__link" href="' + url('solutions.html') + '#' + pillar.slug + '">' +
        '<i class="fa-solid fa-circle-dot"></i>' + esc(pr.p) + '</a>';
    }).join('');

    return '<div class="rm-mega" id="rmMegaSolutions" role="region" aria-label="Solutions menu">' +
      '<div class="rm-mega__inner">' +
        '<div class="rm-mega__col">' +
          '<div class="rm-mega__title">4 badi dikkatein</div>' +
          '<div class="rm-mega__list">' + pillarItems + '</div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">Poora problem-solution chart <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col" style="max-height:62vh;overflow-y:auto">' +
          '<div class="rm-mega__title">Kya problem hai aapki?</div>' +
          '<div class="rm-mega__cols2">' + topProblems + '</div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">Aur ' + (allProblems.length - 12) + ' problems <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__promo">' +
          '<div class="rm-mega__spark"><i class="fa-solid fa-comments"></i></div>' +
          '<div class="rm-mega__title">Seedha poochho</div>' +
          '<h4>Mitraa se baat karein.</h4>' +
          '<p>Apni dikkat apne shabdon me likhiye. Mitraa bata dega ki kaunsa feature usko theek karta hai — ya seedha ' + esc(B.agentName) + ' se baat karwa dega.</p>' +
          '<a class="rm-promo-cta" href="javascript:void(0)" onclick="RM.openAssistant()">Chat shuru karein <i class="fa-solid fa-arrow-right"></i></a>' +
        '</div>' +
      '</div></div>';
  }

  function waLink(text) {
    return 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function mobileNav() {
    var personaRows = P.map(function (p) {
      return '<a class="rm-mob__row" href="' + featureUrl(p.features[0]) + '">' +
        '<i class="fa-solid ' + p.icon + '"></i>' + esc(p.name) + '</a>';
    }).join('');

    var groupRows = G.map(function (g, i) {
      var items = F.filter(function (f) { return f.group === g.slug; })
        .map(function (f) {
          return '<a class="rm-mob__row" href="' + featureUrl(f.slug) + '" style="font-weight:600;font-size:.82rem">' +
            '<i class="' + icon(f) + '"></i>' + esc(f.name) + '</a>';
        }).join('');
      return '<button class="rm-mob__row" aria-expanded="false" data-acc="mobg' + i + '">' +
          '<i class="fa-solid ' + g.icon + '"></i>' + esc(g.name) +
          '<i class="fa-solid fa-chevron-down rm-mob__chev"></i></button>' +
        '<div class="rm-mob__acc" id="mobg' + i + '">' + items + '</div>';
    }).join('');

    var pillarRows = PI.map(function (p) {
      return '<a class="rm-mob__row" href="' + url('solutions.html') + '#' + p.slug + '">' +
        '<i class="fa-solid ' + p.icon + '"></i>' + esc(p.name) + '</a>';
    }).join('');

    return '<div class="rm-mobile" id="rmMobile">' +
      '<a class="rm-mob__row" href="' + url('index.html') + '"><i class="fa-solid fa-house"></i>Home</a>' +
      '<a class="rm-mob__row" href="' + url('features/index.html') + '"><i class="fa-solid fa-grip"></i>Saare Features (' + F.length + ')</a>' +
      '<a class="rm-mob__row" href="' + url('pricing.html') + '"><i class="fa-solid fa-tag"></i>Pricing</a>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">Aap kaun ho</div>' + personaRows + '</div>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">Hum kya karte hain</div>' + groupRows + '</div>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">Solutions</div>' + pillarRows + '</div>' +
      '<div class="rm-mob__group">' +
        (window.RM_EXTRA_MOBILE || []).join('') +
        '<a class="rm-mob__row" style="background:var(--rm-char-900);color:#fff" href="' + url('index.html') + '#properties-section"><i class="fa-solid fa-magnifying-glass" style="color:#FDE68A"></i>Ghar Dhoondo</a>' +
        '<a class="rm-mob__row" href="tel:' + B.phone + '"><i class="fa-solid fa-phone"></i>Call ' + esc(B.agentName) + ': ' + esc(B.phoneDisplay) + '</a>' +
      '</div></div>';
  }

  function header() {
    return '<header class="rm-header" id="rmHeader">' +
      '<nav class="rm-nav" aria-label="Main navigation">' +
        '<a class="rm-brand" href="' + url('index.html') + '" aria-label="' + esc(B.name) + ' home">' +
          '<img src="' + url('logo.png') + '" alt="" width="36" height="36">' +
          '<span><span class="rm-brand__name">Rent<span class="rm-hi">Mitraa</span></span>' +
          '<span class="rm-brand__sub">' + esc(B.legal) + '</span></span>' +
        '</a>' +
        '<div class="rm-navlinks">' +
          '<button class="rm-navlink" data-mega="rmMegaFeatures" aria-expanded="false" aria-haspopup="true">Features <i class="fa-solid fa-chevron-down rm-caret"></i></button>' +
          '<button class="rm-navlink" data-mega="rmMegaSolutions" aria-expanded="false" aria-haspopup="true">Solutions <i class="fa-solid fa-chevron-down rm-caret"></i></button>' +
          '<a class="rm-navlink" href="' + url('pricing.html') + '" data-nav="pricing">Pricing</a>' +
          '<a class="rm-navlink" href="' + url('index.html') + '#properties-section" data-nav="search">Ghar Dhoondo</a>' +
        '</div>' +
        '<div class="rm-nav__right">' +
          // Pages can inject their own buttons (the homepage keeps Wishlist and
          // Agent Portal here) by setting window.RM_EXTRA_NAV before this script.
          (window.RM_EXTRA_NAV || []).join('') +
          '<a class="rm-iconbtn rm-only-wide" href="tel:' + B.phone + '" aria-label="Call ' + esc(B.agentName) + '"><i class="fa-solid fa-phone"></i></a>' +
          '<a class="rm-btn rm-btn--dark rm-btn--sm" href="' + waLink('Namaste ' + B.agentName + '! Mujhe RentMitraa ke baare me jaanna hai.') + '" target="_blank" rel="noopener">' +
            '<i class="fa-brands fa-whatsapp" style="color:#86EFAC"></i><span class="rm-only-wide">WhatsApp</span></a>' +
          '<button class="rm-iconbtn rm-burger" id="rmBurger" aria-label="Menu kholein" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>' +
        '</div>' +
        featuresMega() + solutionsMega() +
      '</nav>' +
      mobileNav() +
    '</header>' +
    '<div class="rm-scrim" id="rmScrim"></div>';
  }

  /* =================================================================
     2. FOOTER
     ================================================================= */
  function footer() {
    function col(title, links) {
      return '<div><h5>' + esc(title) + '</h5>' + links.map(function (l) {
        return '<a href="' + l[1] + '"' + (l[2] ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + '</a>';
      }).join('') + '</div>';
    }
    var topFeatures = F.filter(function (f) { return f.priority; })
      .sort(function (a, b) { return a.priority - b.priority; }).slice(0, 6);
    if (topFeatures.length < 6) topFeatures = topFeatures.concat(F.slice(0, 6 - topFeatures.length));

    return '<footer class="rm-footer"><div class="rm-wrap">' +
      '<div class="rm-footer__grid">' +
        '<div>' +
          '<div class="rm-footer__brand"><img src="' + url('logo.png') + '" alt="" width="40" height="40">' +
          '<span>Rent<span style="color:var(--rm-terra-500)">Mitraa</span></span></div>' +
          '<p style="font-size:.86rem;line-height:1.7;max-width:330px;color:#A8A29E">' + esc(B.tagline) +
          '. Verified listings, transparent pricing, aur shift ke baad bhi poora support.</p>' +
          '<div class="rm-footer__social" style="margin-top:20px">' +
            '<a href="' + waLink('Namaste!') + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
            '<a href="tel:' + B.phone + '" aria-label="Call"><i class="fa-solid fa-phone"></i></a>' +
            '<a href="mailto:' + B.email + '" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>' +
          '</div>' +
        '</div>' +
        col('Features', topFeatures.map(function (f) { return [f.name, featureUrl(f.slug)]; })
          .concat([['Saare ' + F.length + ' features', url('features/index.html')]])) +
        col('Solutions', PI.map(function (p) { return [p.name, url('solutions.html') + '#' + p.slug]; })
          .concat([['Poora chart', url('solutions.html')]])) +
        col('Company', [
          ['Pricing & Plans', url('pricing.html')],
          ['Ghar Dhoondo', url('index.html') + '#properties-section'],
          ['Agent Portal', url('index.html')],
          ['WhatsApp par baat karein', waLink('Namaste!'), true],
          ['Call ' + B.phoneDisplay, 'tel:' + B.phone]
        ]) +
      '</div>' +
      '<div class="rm-footer__bot">' +
        '<span>&copy; ' + new Date().getFullYear() + ' ' + esc(B.name) + ' &middot; ' + esc(B.legal) + ' &middot; ' + esc(B.city) + '</span>' +
        '<span style="color:#78716C">Demo data pe chal raha hai. Rent apne aap collect nahi hota &mdash; payment aap record karte ho.</span>' +
      '</div>' +
    '</div></footer>';
  }

  /* =================================================================
     3. BEHAVIOUR
     ================================================================= */
  var openMega = null;

  function closeMega() {
    if (!openMega) return;
    var el = byId(openMega);
    if (el) el.classList.remove('is-open');
    var btn = document.querySelector('[data-mega="' + openMega + '"]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    byId('rmScrim').classList.remove('is-open');
    openMega = null;
  }

  function showMega(id) {
    if (openMega === id) { closeMega(); return; }
    closeMega();
    var el = byId(id);
    if (!el) return;
    el.classList.add('is-open');
    document.querySelector('[data-mega="' + id + '"]').setAttribute('aria-expanded', 'true');
    byId('rmScrim').classList.add('is-open');
    openMega = id;
  }

  function wire() {
    // mega triggers
    document.querySelectorAll('[data-mega]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        showMega(btn.getAttribute('data-mega'));
      });
    });
    byId('rmScrim').addEventListener('click', closeMega);
    document.addEventListener('click', function (e) {
      if (openMega && !e.target.closest('.rm-mega') && !e.target.closest('[data-mega]')) closeMega();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      closeMega();
      var m = byId('rmMobile');
      if (m && m.classList.contains('is-open')) toggleMobile(false);
    });

    // mobile
    var burger = byId('rmBurger');
    burger.addEventListener('click', function () {
      toggleMobile(!byId('rmMobile').classList.contains('is-open'));
    });
    document.querySelectorAll('[data-acc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = byId(btn.getAttribute('data-acc'));
        var open = panel.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    // sticky shrink
    var hdr = byId('rmHeader');
    var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // active nav
    var path = location.pathname;
    if (/pricing/.test(path)) markActive('pricing');

    // FAQ accordions
    document.querySelectorAll('.rm-faq__q').forEach(function (q) {
      q.addEventListener('click', function () {
        var open = q.getAttribute('aria-expanded') === 'true';
        q.setAttribute('aria-expanded', open ? 'false' : 'true');
        q.nextElementSibling.classList.toggle('is-open', !open);
      });
    });

    // scroll reveal
    var items = document.querySelectorAll('.rm-reveal');
    if (items.length) {
      if (!('IntersectionObserver' in window)) {
        items.forEach(function (i) { i.classList.add('is-in'); });
      } else {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        items.forEach(function (i) { io.observe(i); });
      }
    }
  }

  function toggleMobile(open) {
    byId('rmMobile').classList.toggle('is-open', open);
    byId('rmBurger').setAttribute('aria-expanded', open ? 'true' : 'false');
    byId('rmBurger').innerHTML = '<i class="fa-solid fa-' + (open ? 'xmark' : 'bars') + '"></i>';
    if (open) closeMega();
  }

  function markActive(key) {
    var el = document.querySelector('[data-nav="' + key + '"]');
    if (el) el.classList.add('is-active');
  }

  /* =================================================================
     4. PUBLIC API
     ================================================================= */
  window.RM = window.RM || {};
  RM.featureUrl = featureUrl;
  RM.url = url;
  RM.esc = esc;
  RM.waLink = waLink;
  RM.inr = function (n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); };
  RM.toast = function (msg) {
    var wrap = byId('rmToasts');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rmToasts';
      wrap.className = 'rm-toast-wrap';
      document.body.appendChild(wrap);
    }
    var t = document.createElement('div');
    t.className = 'rm-toast';
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.remove(); }, 3600);
  };
  RM.openAssistant = function () {
    closeMega();
    if (window.RMAssistant && RMAssistant.open) RMAssistant.open();
    else RM.toast('Assistant load ho raha hai...');
  };

  /* =================================================================
     5. MOUNT
     ================================================================= */
  function mount() {
    var h = document.getElementById('rm-header-slot');
    var f = document.getElementById('rm-footer-slot');
    if (h) h.outerHTML = header();
    if (f) f.outerHTML = footer();
    wire();
    document.documentElement.classList.add('rm-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
