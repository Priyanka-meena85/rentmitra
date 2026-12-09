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

  /* ---- i18n -------------------------------------------------------
     English is the source language and the fallback. t() returns the
     English string whenever a Hindi one is missing, so untranslated copy
     degrades to readable English rather than to a blank or a key.
     ----------------------------------------------------------------- */
  var LANGS = window.RM_LANGS || [{ code: 'en', label: 'English', short: 'EN' }];
  var STR = window.RM_STRINGS || { en: {} };
  var LANG_KEY = 'rm.lang';

  function currentLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && STR[saved]) return saved;
    } catch (e) { /* private mode — fall through to the default */ }
    return 'en';
  }
  var LANG = currentLang();

  function t(key, vars) {
    var s = (STR[LANG] && STR[LANG][key]) || (STR.en && STR.en[key]) || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(vars[k]);
      });
    }
    return s;
  }
  /* Catalog entries carry their translations inline as `hi: {name, blurb}`.
     Pick the localised field when present, else the English one. */
  function loc(obj, field) {
    if (LANG !== 'en' && obj && obj[LANG] && obj[LANG][field] != null) return obj[LANG][field];
    return obj ? obj[field] : '';
  }
  function setLang(code) {
    if (!STR[code] || code === LANG) return;
    LANG = code;
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* ignore */ }
    document.documentElement.setAttribute('lang', code);
    render();
    toast(t('ui.langChanged'));
  }

  /* =================================================================
     1. HEADER
     ================================================================= */
  function featuresMega() {
    var personaItems = P.map(function (p) {
      var first = p.features[0];
      return '<a class="rm-mega__item" href="' + featureUrl(first) + '">' +
        '<span class="rm-mega__ico"><i class="fa-solid ' + p.icon + '"></i></span>' +
        '<span class="rm-mega__body"><span class="rm-mega__name">' + esc(loc(p, 'name')) + '</span>' +
        '<span class="rm-mega__desc">' + esc(loc(p, 'blurb')) + '</span></span></a>';
    }).join('');

    // "What we do" column: group headings, each with its features
    var groupLinks = G.map(function (g) {
      var items = F.filter(function (f) { return f.group === g.slug; })
        .map(function (f) {
          return '<a class="rm-mega__link" href="' + featureUrl(f.slug) + '" title="' + esc(loc(f, 'name')) + '">' +
            '<i class="' + icon(f) + '"></i><span>' + esc(loc(f, 'name')) + '</span></a>';
        }).join('');
      return '<div class="rm-mega__grp">' +
        '<div class="rm-mega__grp-h">' +
        '<i class="fa-solid ' + g.icon + '"></i>' + esc(loc(g, 'name')) + '</div>' +
        '<div class="rm-mega__cols2">' + items + '</div></div>';
    }).join('');

    return '<div class="rm-mega" id="rmMegaFeatures" role="region" aria-label="Features menu">' +
      '<div class="rm-mega__inner">' +
        '<div class="rm-mega__col">' +
          '<div class="rm-mega__title">' + esc(t('mega.whoYouAre')) + '</div>' +
          '<div class="rm-mega__list">' + personaItems + '</div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">' + esc(t('mega.allSolutions')) + ' <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:.66rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__col--scroll">' +
          '<div class="rm-mega__title">' + esc(t('mega.whatWeDo')) + '</div>' +
          '<div class="rm-mega__scroll">' + groupLinks + '</div>' +
          '<a class="rm-mega__all" href="' + url('features/index.html') + '">' + esc(t('mega.allFeatures', { n: F.length })) + ' <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__promo">' +
          '<div class="rm-mega__spark"><i class="fa-solid fa-wand-magic-sparkles"></i></div>' +
          '<div class="rm-mega__title">' + esc(t('mega.notOnList')) + '</div>' +
          '<h4>' + esc(t('mega.customTitle')) + '</h4>' +
          '<p>' + esc(t('mega.customBody')) + '</p>' +
          '<a class="rm-promo-cta" href="' + waLink(t('mega.customWaMsg')) + '" target="_blank" rel="noopener">' + esc(t('mega.customCta')) + ' <i class="fa-solid fa-arrow-right"></i></a>' +
        '</div>' +
      '</div></div>';
  }

  function solutionsMega() {
    var pillarItems = PI.map(function (p) {
      return '<a class="rm-mega__item" href="' + url('solutions.html') + '#' + p.slug + '">' +
        '<span class="rm-mega__ico"><i class="fa-solid ' + p.icon + '"></i></span>' +
        '<span class="rm-mega__body"><span class="rm-mega__name">' + esc(loc(p, 'name')) + '</span>' +
        '<span class="rm-mega__desc">' + esc(loc(p, 'headline')) + '</span></span></a>';
    }).join('');

    var allProblems = PI.reduce(function (a, p) { return a.concat(p.problems); }, []);
    var topProblems = allProblems.slice(0, 12).map(function (pr, i) {
      var pillar = PI.find(function (p) { return p.problems.indexOf(pr) > -1; });
      return '<a class="rm-mega__link" href="' + url('solutions.html') + '#' + pillar.slug + '" title="' + esc(pr.p) + '">' +
        '<i class="fa-solid fa-circle-dot"></i><span>' + esc(pr.p) + '</span></a>';
    }).join('');

    return '<div class="rm-mega" id="rmMegaSolutions" role="region" aria-label="Solutions menu">' +
      '<div class="rm-mega__inner">' +
        '<div class="rm-mega__col">' +
          '<div class="rm-mega__title">' + esc(t('mega.fourProblems')) + '</div>' +
          '<div class="rm-mega__list">' + pillarItems + '</div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">' + esc(t('mega.fullChart')) + ' <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__col--scroll">' +
          '<div class="rm-mega__title">' + esc(t('mega.yourProblem')) + '</div>' +
          '<div class="rm-mega__scroll"><div class="rm-mega__cols2">' + topProblems + '</div></div>' +
          '<a class="rm-mega__all" href="' + url('solutions.html') + '">' + esc(t('mega.moreProblems', { n: allProblems.length - 12 })) + ' <i class="fa-solid fa-arrow-right" style="font-size:.7rem"></i></a>' +
        '</div>' +
        '<div class="rm-mega__col rm-mega__promo">' +
          '<div class="rm-mega__spark"><i class="fa-solid fa-comments"></i></div>' +
          '<div class="rm-mega__title">' + esc(t('mega.justAsk')) + '</div>' +
          '<h4>' + esc(t('mega.talkTitle')) + '</h4>' +
          '<p>Apni dikkat apne shabdon me likhiye. Mitraa bata dega ki kaunsa feature usko theek karta hai — ya seedha ' + esc(B.agentName) + ' se baat karwa dega.</p>' +
          '<a class="rm-promo-cta" href="javascript:void(0)" onclick="RM.openAssistant()">' + esc(t('mega.talkCta')) + ' <i class="fa-solid fa-arrow-right"></i></a>' +
        '</div>' +
      '</div></div>';
  }

  function waLink(text) {
    return 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function mobileNav() {
    var personaRows = P.map(function (p) {
      return '<a class="rm-mob__row" href="' + featureUrl(p.features[0]) + '">' +
        '<i class="fa-solid ' + p.icon + '"></i>' + esc(loc(p, 'name')) + '</a>';
    }).join('');

    var groupRows = G.map(function (g, i) {
      var items = F.filter(function (f) { return f.group === g.slug; })
        .map(function (f) {
          return '<a class="rm-mob__row" href="' + featureUrl(f.slug) + '" style="font-weight:600;font-size:.82rem">' +
            '<i class="' + icon(f) + '"></i>' + esc(loc(f, 'name')) + '</a>';
        }).join('');
      return '<button class="rm-mob__row" aria-expanded="false" data-acc="mobg' + i + '">' +
          '<i class="fa-solid ' + g.icon + '"></i>' + esc(loc(g, 'name')) +
          '<i class="fa-solid fa-chevron-down rm-mob__chev"></i></button>' +
        '<div class="rm-mob__acc" id="mobg' + i + '">' + items + '</div>';
    }).join('');

    var pillarRows = PI.map(function (p) {
      return '<a class="rm-mob__row" href="' + url('solutions.html') + '#' + p.slug + '">' +
        '<i class="fa-solid ' + p.icon + '"></i>' + esc(loc(p, 'name')) + '</a>';
    }).join('');

    return '<div class="rm-mobile" id="rmMobile">' +
      '<a class="rm-mob__row" href="' + url('index.html') + '"><i class="fa-solid fa-house"></i>' + esc(t('nav.home')) + '</a>' +
      '<a class="rm-mob__row" href="' + url('features/index.html') + '"><i class="fa-solid fa-grip"></i>' + esc(t('mob.allFeatures', { n: F.length })) + '</a>' +
      '<a class="rm-mob__row" href="' + url('pricing.html') + '"><i class="fa-solid fa-tag"></i>' + esc(t('nav.pricing')) + '</a>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">' + esc(t('mega.whoYouAre')) + '</div>' + personaRows + '</div>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">' + esc(t('mega.whatWeDo')) + '</div>' + groupRows + '</div>' +
      '<div class="rm-mob__group"><div class="rm-mega__title">' + esc(t('mob.solutions')) + '</div>' + pillarRows + '</div>' +
      '<div class="rm-mob__group">' +
        (window.RM_EXTRA_MOBILE || []).join('') +
        '<a class="rm-mob__row" style="background:var(--rm-char-900);color:#fff" href="' + url('index.html') + '#properties-section"><i class="fa-solid fa-magnifying-glass" style="color:var(--rm-h-300)"></i>' + esc(t('nav.search')) + '</a>' +
        '<a class="rm-mob__row" href="tel:' + B.phone + '"><i class="fa-solid fa-phone"></i>' + esc(t('nav.call')) + ' ' + esc(B.phoneDisplay) + '</a>' +
      '</div></div>';
  }

  // Segmented language switch. Shows every configured language at once —
  // a one-tap change, no dropdown to discover.
  function langToggle() {
    if (LANGS.length < 2) return '';
    return '<div class="rm-langtog" role="group" aria-label="' + esc(t('nav.language')) + '">' +
      LANGS.map(function (l) {
        return '<button type="button" data-lang="' + l.code + '"' +
          (l.code === LANG ? ' class="is-on" aria-current="true"' : '') +
          ' title="' + esc(l.label) + '">' + esc(l.short) + '</button>';
      }).join('') + '</div>';
  }

  function header() {
    return '<header class="rm-header" id="rmHeader">' +
      '<nav class="rm-nav" aria-label="Main navigation">' +
        '<a class="rm-brand" href="' + url('index.html') + '" aria-label="' + esc(B.name) + ' home">' +
          '<img src="' + url('logo.png') + '" alt="" width="36" height="36">' +
          '<span class="rm-brand__text"><span class="rm-brand__name">Rent<span class="rm-hi">Mitraa</span></span>' +
          '<span class="rm-brand__sub">' + esc(B.legal) + '</span></span>' +
        '</a>' +
        '<div class="rm-navlinks">' +
          '<button class="rm-navlink" data-mega="rmMegaFeatures" aria-expanded="false" aria-haspopup="true">' + esc(t('nav.features')) + ' <i class="fa-solid fa-chevron-down rm-caret"></i></button>' +
          '<button class="rm-navlink" data-mega="rmMegaSolutions" aria-expanded="false" aria-haspopup="true">' + esc(t('nav.solutions')) + ' <i class="fa-solid fa-chevron-down rm-caret"></i></button>' +
          '<a class="rm-navlink" href="' + url('pricing.html') + '" data-nav="pricing">' + esc(t('nav.pricing')) + '</a>' +
          '<a class="rm-navlink" href="' + url('index.html') + '#properties-section" data-nav="search">' + esc(t('nav.search')) + '</a>' +
        '</div>' +
        '<div class="rm-nav__right">' +
          // Pages can inject their own buttons (the homepage keeps Wishlist and
          // Agent Portal here) by setting window.RM_EXTRA_NAV before this script.
          (window.RM_EXTRA_NAV || []).join('') +
          langToggle() +
          '<a class="rm-iconbtn rm-only-wide" href="tel:' + B.phone + '" aria-label="' + esc(t('nav.call')) + '"><i class="fa-solid fa-phone"></i></a>' +
          '<a class="rm-btn rm-btn--dark rm-btn--sm" href="' + waLink('Hello! I would like to know more about ' + B.name + '.') + '" target="_blank" rel="noopener">' +
            '<i class="fa-brands fa-whatsapp" style="color:#25D366"></i><span class="rm-only-wide">' + esc(t('nav.whatsapp')) + '</span></a>' +
          '<button class="rm-iconbtn rm-burger" id="rmBurger" aria-label="' + esc(t('nav.openMenu')) + '" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>' +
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
          '</p>' +
          '<div class="rm-footer__social" style="margin-top:20px">' +
            '<a href="' + waLink('Hello!') + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
            '<a href="tel:' + B.phone + '" aria-label="Call"><i class="fa-solid fa-phone"></i></a>' +
            '<a href="mailto:' + B.email + '" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>' +
          '</div>' +
        '</div>' +
        col('Features', topFeatures.map(function (f) { return [loc(f, 'name'), featureUrl(f.slug)]; })
          .concat([[t('mega.allFeatures', { n: F.length }), url('features/index.html')]])) +
        col('Solutions', PI.map(function (p) { return [loc(p, 'name'), url('solutions.html') + '#' + p.slug]; })
          .concat([[t('mega.fullChart'), url('solutions.html')]])) +
        col('Company', [
          [t('nav.pricing'), url('pricing.html')],
          [t('nav.search'), url('index.html') + '#properties-section'],
          ['Agent Portal', url('index.html')],
          [t('nav.whatsapp'), waLink('Hello!'), true],
          [t('nav.call') + ' ' + B.phoneDisplay, 'tel:' + B.phone]
        ]) +
      '</div>' +
      '<div class="rm-footer__bot">' +
        '<span>&copy; ' + new Date().getFullYear() + ' ' + esc(B.name) + '</span>' +
        '<span style="color:var(--rm-s-500)">Running on demo data. Rent is never auto-collected &mdash; you record every payment yourself.</span>' +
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
    document.body.classList.remove('rm-mega-open');
    openMega = null;
  }

  function showMega(id) {
    if (openMega === id) { closeMega(); return; }
    closeMega();
    var el = byId(id);
    if (!el) return;
    el.classList.add('is-open');
    // Always open at the top of the list — otherwise the browser restores the
    // previous scroll position and the panel opens mid-way down the groups.
    el.querySelectorAll('.rm-mega__scroll').forEach(function (s) { s.scrollTop = 0; });
    document.querySelector('[data-mega="' + id + '"]').setAttribute('aria-expanded', 'true');
    byId('rmScrim').classList.add('is-open');
    document.body.classList.add('rm-mega-open');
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
    document.querySelectorAll('.rm-langtog [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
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
  function toast(msg) {
    var wrap = byId('rmToasts');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rmToasts';
      wrap.className = 'rm-toast-wrap';
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'rm-toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { el.remove(); }, 3600);
  }
  RM.toast = toast;
  RM.setLang = setLang;
  RM.lang = function () { return LANG; };
  RM.t = t;
  RM.openAssistant = function () {
    closeMega();
    if (window.RMAssistant && RMAssistant.open) RMAssistant.open();
    else RM.toast('Assistant is loading\u2026');
  };

  /* =================================================================
     5. MOUNT
     ================================================================= */
  var headerRoot = null, footerRoot = null;

  // Re-renders the whole shell in the current language. Called by setLang().
  function render() {
    if (headerRoot) headerRoot.innerHTML = header();
    if (footerRoot) footerRoot.innerHTML = footer();
    wire();
  }

  function mount() {
    var h = document.getElementById('rm-header-slot');
    var f = document.getElementById('rm-footer-slot');
    // Replace the slot with a stable container we can re-render into, rather
    // than blowing it away with outerHTML (which made language switching
    // impossible — the slot no longer existed after the first render).
    if (h) {
      headerRoot = document.createElement('div');
      headerRoot.id = 'rmHeaderRoot';
      h.parentNode.replaceChild(headerRoot, h);
    }
    if (f) {
      footerRoot = document.createElement('div');
      footerRoot.id = 'rmFooterRoot';
      f.parentNode.replaceChild(footerRoot, f);
    }
    document.documentElement.setAttribute('lang', LANG);
    render();
    document.documentElement.classList.add('rm-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
