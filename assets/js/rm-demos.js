/* =====================================================================
   RentMitraa Interactive Demos  —  assets/js/rm-demos.js
   Each feature page carries <div class="rm-demo__body" data-demo="<type>">.
   This file renders a live, working mini-demo into it.
   All numbers are clearly-labelled sample data.
   ===================================================================== */
(function () {
  'use strict';

  var inr = function (n) { return '₹' + Number(Math.round(n) || 0).toLocaleString('en-IN'); };
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  function row(l, v, cls) {
    return '<div class="rm-row"><span class="rm-row__l">' + l + '</span>' +
      '<span class="rm-row__v" ' + (cls ? 'style="color:' + cls + '"' : '') + '>' + v + '</span></div>';
  }
  function bars(items) {
    var max = Math.max.apply(null, items.map(function (i) { return i.v; }));
    return '<div class="rm-bars">' + items.map(function (i) {
      return '<div><div class="rm-bar__top"><span>' + i.l + '</span><strong>' + i.t + '</strong></div>' +
        '<div class="rm-bar__track"><div class="rm-bar__fill ' + (i.c || '') + '" style="width:' +
        Math.round(i.v / max * 100) + '%"></div></div></div>';
    }).join('') + '</div>';
  }
  function note(txt) {
    return '<div style="margin-top:16px;padding:11px 14px;background:var(--rm-cream-300);' +
      'border-radius:12px;font-size:.78rem;color:var(--rm-stone-600);display:flex;gap:9px;align-items:flex-start">' +
      '<i class="fa-solid fa-circle-info" style="color:var(--rm-terra-700);margin-top:3px"></i><span>' + txt + '</span></div>';
  }

  var D = {};

  /* ---------------- TRUST ---------------- */
  D.verify = function (n) {
    n.innerHTML =
      '<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">' +
        '<div style="position:relative;width:170px;height:122px;border-radius:14px;flex-shrink:0;' +
        'background:linear-gradient(135deg,var(--rm-p-200),#FDE68A);display:grid;place-items:center;border:1px solid var(--rm-line)">' +
          '<i class="fa-solid fa-camera" style="font-size:1.7rem;color:var(--rm-terra-700);opacity:.45"></i>' +
          '<span style="position:absolute;bottom:7px;left:7px;right:7px;background:rgba(15,23,42,.84);color:#FDE68A;' +
          'font-size:.6rem;font-weight:800;padding:4px 7px;border-radius:6px;letter-spacing:.04em">' +
          '04 DEC 2026 &middot; 11:24 AM &middot; VERIFIED ON SITE</span>' +
        '</div>' +
        '<div style="flex:1;min-width:210px">' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px">' +
            '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-circle-check"></i>Verified 5 days ago</span>' +
            '<span class="rm-badge rm-badge--terra"><i class="fa-solid fa-id-card"></i>Owner ID Verified</span>' +
          '</div>' +
          row('<i class="fa-solid fa-user-check" style="color:var(--rm-olive-700)"></i> Verified by', '<strong>R. Mehta</strong>') +
          row('<i class="fa-solid fa-location-dot" style="color:var(--rm-olive-700)"></i> GPS match', 'Yes') +
          row('<i class="fa-solid fa-hourglass-half" style="color:var(--rm-terra-700)"></i> Badge expires', 'in 2 days') +
        '</div>' +
      '</div>' + note('The badge greys out by itself after seven days and the agent is reminded to re-verify.');
  };

  D.tour = function (n) {
    var rooms = ['Hall', 'Bedroom 1', 'Kitchen', 'Bathroom', 'Balcony'], i = 0;
    n.innerHTML =
      '<div id="tourStage" style="height:170px;border-radius:14px;background:linear-gradient(135deg,#0F172A,#334155);' +
      'display:grid;place-items:center;color:#FDE68A;position:relative;overflow:hidden">' +
        '<div style="text-align:center"><i class="fa-solid fa-panorama" style="font-size:2rem;opacity:.6"></i>' +
        '<div id="tourRoom" style="font-weight:800;margin-top:9px;font-size:1.05rem">Hall</div>' +
        '<div style="font-size:.7rem;color:#94A3B8;margin-top:3px">360&deg; &mdash; drag to look around</div></div>' +
        '<span style="position:absolute;top:10px;right:10px;font-size:.62rem;background:rgba(255,255,255,.12);' +
        'padding:4px 9px;border-radius:99px;color:#FDE68A">Shot at 10:40 in the morning</span>' +
      '</div>' +
      '<div class="rm-chips" id="tourChips" style="margin-top:14px">' +
        rooms.map(function (r, k) { return '<button class="rm-chip' + (k === 0 ? ' is-on' : '') + '" data-r="' + r + '">' + r + '</button>'; }).join('') +
      '</div>' +
      '<button class="rm-btn rm-btn--primary rm-btn--block" style="margin-top:14px" id="tourLive">' +
      '<i class="fa-solid fa-video"></i> Request a live video tour</button>';
    n.querySelectorAll('#tourChips .rm-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        n.querySelectorAll('#tourChips .rm-chip').forEach(function (x) { x.classList.remove('is-on'); });
        c.classList.add('is-on');
        n.querySelector('#tourRoom').textContent = c.getAttribute('data-r');
      });
    });
    n.querySelector('#tourLive').addEventListener('click', function () {
      RM.toast('Live tour requested — the agent will confirm a slot.');
    });
  };

  D.score = function (n) {
    function ring(label, val, color, lines) {
      var pct = val / 5 * 100;
      return '<div style="flex:1;min-width:190px;text-align:center">' +
        '<div style="width:102px;height:102px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;' +
        'background:conic-gradient(' + color + ' ' + pct + '%,var(--rm-cream-300) 0)">' +
          '<div style="width:78px;height:78px;border-radius:50%;background:var(--rm-cream-50);display:grid;place-items:center">' +
          '<span style="font-family:var(--rm-serif);font-size:1.5rem;font-weight:800;color:' + color + '">' + val.toFixed(1) + '</span></div>' +
        '</div>' +
        '<div style="font-weight:800;font-size:.88rem;margin-bottom:9px">' + label + '</div>' +
        lines.map(function (l) {
          return '<div style="font-size:.76rem;color:var(--rm-stone-600);display:flex;justify-content:space-between;' +
            'padding:4px 0;border-bottom:1px dashed var(--rm-line)"><span>' + l[0] + '</span><strong>' + l[1] + '</strong></div>';
        }).join('') + '</div>';
    }
    n.innerHTML = '<div style="display:flex;gap:26px;flex-wrap:wrap">' +
      ring('Rahul Verma &mdash; Tenant', 4.8, 'var(--rm-olive-600)', [
        ['Paid on time', '11 of 12 months'], ['Property condition', 'Good'], ['Notice given', 'Yes, 30 days']
      ]) +
      ring('Sunil Gupta &mdash; Owner', 4.2, 'var(--rm-terra-600)', [
        ['Deposit returned', '18 days average'], ['Repair response', '2.4 days'], ['Agreement honesty', 'Clean']
      ]) +
      '</div>' + note('Scores are built only from recorded events — payment dates, complaint logs, refund timestamps. Nobody can award a star at will.');
  };

  D.reviews = function (n) {
    var rs = [
      { nm: 'Priya S.', st: 5, fl: 'Riverside Court, 1 bed', mo: 'Feb 2026', tx: 'The listing said sharers were welcome and that is exactly what I got. Deposit came back in 16 days.' },
      { nm: 'Anonymous', st: 3, fl: 'Maple Heights, 2 bed', mo: 'Nov 2025', tx: 'The flat is fine, but water pressure is poor on the upper floors. That should have been on the listing.' },
      { nm: 'Mohit K.', st: 5, fl: 'Oak Street Studio', mo: 'Jan 2026', tx: 'The receipt arrived the moment I paid. First time that has ever happened.' }
    ];
    n.innerHTML = rs.map(function (r) {
      return '<div style="padding:15px 0;border-bottom:1px dashed var(--rm-line)">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:7px">' +
          '<div style="width:32px;height:32px;border-radius:50%;background:var(--rm-terra-100);color:var(--rm-terra-700);' +
          'display:grid;place-items:center;font-weight:800;font-size:.8rem">' + r.nm.charAt(0) + '</div>' +
          '<strong style="font-size:.88rem">' + r.nm + '</strong>' +
          '<span style="color:#F59E0B;font-size:.76rem;letter-spacing:1px">' +
          '★'.repeat(r.st) + '<span style="color:var(--rm-stone-400)">' + '★'.repeat(5 - r.st) + '</span></span>' +
          '<span class="rm-badge rm-badge--olive" style="margin-left:auto"><i class="fa-solid fa-circle-check"></i>Verified move-in</span>' +
        '</div>' +
        '<p style="font-size:.86rem;color:var(--rm-stone-700);line-height:1.6">' + r.tx + '</p>' +
        '<div style="font-size:.72rem;color:var(--rm-stone-500);margin-top:6px">' + r.fl + ' &middot; moved in ' + r.mo + '</div>' +
      '</div>';
    }).join('') + note('A 3-star review stays public too. Nobody has the option to hide a negative one — that is exactly why the rest of the reviews can be trusted.');
  };

  /* ---------------- DISCOVER ---------------- */
  D.search = function (n) {
    var all = [
      { t: '1 bed, Riverside Court', r: 12000, a: 'Bachelor Allowed', nv: true, pet: false },
      { t: '2 bed, Maple Heights', r: 14500, a: 'Family / Bachelor Both', nv: true, pet: true },
      { t: '2BHK Parkside Residency', r: 16000, a: 'Family Only', nv: false, pet: false },
      { t: 'Women-only shared room, Oak Street', r: 7500, a: 'Women Only', nv: false, pet: false },
      { t: '3BHK Pristine Residences', r: 24000, a: 'Family Only', nv: true, pet: true }
    ];
    var filters = { a: null, nv: false, pet: false, max: 30000 };
    n.innerHTML =
      '<label class="rm-field"><span>Budget tak: <b id="sBud">₹30,000</b></span>' +
      '<input class="rm-slider" type="range" id="sRange" min="6000" max="30000" step="500" value="30000"></label>' +
      '<div class="rm-chips" style="margin-bottom:10px" id="sWho">' +
        ['Bachelor Allowed', 'Family Only', 'Girls Only'].map(function (x) {
          return '<button class="rm-chip" data-a="' + x + '">' + x + '</button>'; }).join('') +
      '</div>' +
      '<div class="rm-chips" style="margin-bottom:16px">' +
        '<button class="rm-chip" id="sNv"><i class="fa-solid fa-drumstick-bite"></i> Non-veg OK</button>' +
        '<button class="rm-chip" id="sPet"><i class="fa-solid fa-paw"></i> Pet friendly</button>' +
      '</div><div id="sOut"></div>';
    function render() {
      var out = all.filter(function (p) {
        return p.r <= filters.max && (!filters.a || p.a === filters.a) &&
          (!filters.nv || p.nv) && (!filters.pet || p.pet);
      });
      n.querySelector('#sOut').innerHTML = out.length
        ? out.map(function (p) {
            return row('<i class="fa-solid fa-house" style="color:var(--rm-terra-700)"></i> ' + p.t +
              ' <span class="rm-badge rm-badge--cream">' + p.a + '</span>', inr(p.r) + '/mo');
          }).join('') + '<div style="margin-top:12px;font-size:.8rem;color:var(--rm-olive-700);font-weight:700">' +
            '<i class="fa-solid fa-circle-check"></i> ' + out.length + ' matches found — ' + (5 - out.length) + ' filtered out</div>'
        : '<div style="padding:22px;text-align:center;color:var(--rm-stone-500);font-size:.86rem">' +
          '<i class="fa-solid fa-bell" style="font-size:1.4rem;color:var(--rm-terra-600);margin-bottom:9px;display:block"></i>' +
          'No matches. Save this search — get a WhatsApp alert the moment a new flat is listed.</div>';
    }
    n.querySelector('#sRange').addEventListener('input', function (e) {
      filters.max = +e.target.value;
      n.querySelector('#sBud').textContent = inr(filters.max);
      render();
    });
    n.querySelectorAll('#sWho .rm-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        var v = c.getAttribute('data-a'), on = filters.a === v;
        n.querySelectorAll('#sWho .rm-chip').forEach(function (x) { x.classList.remove('is-on'); });
        filters.a = on ? null : v;
        if (!on) c.classList.add('is-on');
        render();
      });
    });
    ['sNv', 'sPet'].forEach(function (id) {
      var key = id === 'sNv' ? 'nv' : 'pet';
      n.querySelector('#' + id).addEventListener('click', function () {
        filters[key] = !filters[key];
        n.querySelector('#' + id).classList.toggle('is-on', filters[key]);
        render();
      });
    });
    render();
  };

  D.compare = function (n) {
    var a = { nm: 'Riverside Court, 1 bed', rent: 12000, dep: 24000, maint: 1000, brok: 0, metro: 6 };
    var b = { nm: 'Maple Heights, 2 bed', rent: 14500, dep: 29000, maint: 2000, brok: 14500, metro: 14 };
    function tot(x) { return x.rent + x.dep + x.maint + x.brok; }
    function cmp(l, va, vb, lower) {
      var aw = lower ? va < vb : va > vb;
      var style = 'font-weight:700;font-variant-numeric:tabular-nums;';
      var win = 'color:var(--rm-olive-700);';
      return '<tr><td style="padding:10px 8px;font-size:.84rem;color:var(--rm-stone-600)">' + l + '</td>' +
        '<td style="padding:10px 8px;text-align:right;' + style + (aw ? win : '') + '">' + va.disp + '</td>' +
        '<td style="padding:10px 8px;text-align:right;' + style + (!aw ? win : '') + '">' + vb.disp + '</td></tr>';
    }
    function v(x, d) { return { valueOf: function () { return x; }, disp: d }; }
    n.innerHTML = '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse">' +
      '<thead><tr><th></th>' +
      '<th style="padding:10px 8px;text-align:right;font-size:.82rem">' + a.nm + '</th>' +
      '<th style="padding:10px 8px;text-align:right;font-size:.82rem">' + b.nm + '</th></tr></thead><tbody>' +
      cmp('Monthly rent', v(a.rent, inr(a.rent)), v(b.rent, inr(b.rent)), true) +
      cmp('Security deposit', v(a.dep, inr(a.dep)), v(b.dep, inr(b.dep)), true) +
      cmp('Maintenance', v(a.maint, inr(a.maint)), v(b.maint, inr(b.maint)), true) +
      cmp('Brokerage', v(a.brok, a.brok ? inr(a.brok) : 'ZERO'), v(b.brok, inr(b.brok)), true) +
      cmp('Metro walk', v(-a.metro, a.metro + ' min'), v(-b.metro, b.metro + ' min'), false) +
      '<tr style="background:var(--rm-char-900);color:#fff"><td style="padding:14px 8px;font-size:.76rem;' +
      'letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:var(--rm-cream-400)">Total move-in</td>' +
      '<td style="padding:14px 8px;text-align:right;font-weight:800;font-family:var(--rm-serif);font-size:1.1rem;color:var(--rm-h-300)">' + inr(tot(a)) + '</td>' +
      '<td style="padding:14px 8px;text-align:right;font-weight:800;font-family:var(--rm-serif);font-size:1.1rem">' + inr(tot(b)) + '</td></tr>' +
      '</tbody></table></div>' +
      note('The rent difference was only ₹2,500 — but the total move-in cost differed by ' + inr(tot(b) - tot(a)) + '.');
  };

  D.map = function (n) {
    var pts = [
      ['fa-train-subway', 'Metro Station', '6 min walk'],
      ['fa-school', 'St. Andrews School', '11 min'],
      ['fa-cart-shopping', 'City Mall', '8 min'],
      ['fa-hospital', 'City Hospital', '14 min'],
      ['fa-building-columns', 'ATM / Bank', '4 min'],
      ['fa-bus', 'Bus Stop', '3 min']
    ];
    n.innerHTML =
      '<div style="height:140px;border-radius:14px;background:' +
      'repeating-linear-gradient(45deg,#FEF3C7,#FEF3C7 11px,var(--rm-cream-200) 11px,var(--rm-cream-200) 22px);' +
      'border:1px solid var(--rm-line);display:grid;place-items:center;position:relative;margin-bottom:18px">' +
        '<div style="width:44px;height:44px;border-radius:50%;background:var(--rm-terra-700);color:#fff;' +
        'display:grid;place-items:center;box-shadow:0 0 0 10px rgba(55,48,163,.16)"><i class="fa-solid fa-house"></i></div>' +
        '<span style="position:absolute;bottom:9px;left:11px;font-size:.68rem;color:var(--rm-stone-600);' +
        'background:rgba(255,255,255,.9);padding:3px 9px;border-radius:99px">Approx location — exact address shared once the visit is confirmed</span>' +
      '</div>' +
      pts.map(function (p) {
        return row('<i class="fa-solid ' + p[0] + '" style="color:var(--rm-terra-700);width:16px"></i> ' + p[1], p[2]);
      }).join('') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">' +
        '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-droplet"></i>24h water</span>' +
        '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-plug-circle-bolt"></i>Zero power cut</span>' +
        '<span class="rm-badge rm-badge--terra"><i class="fa-solid fa-shield-halved"></i>Night safety 9.2/10</span>' +
      '</div>';
  };

  D.bar = function (n) {
    n.innerHTML = bars([
      { l: 'Society average (2BHK)', v: 13500, t: inr(13500), c: '' },
      { l: 'This flat', v: 12000, t: inr(12000) + ' ↓ 11%', c: 'rm-bar__fill--olive' },
      { l: 'Most expensive in this society', v: 16500, t: inr(16500), c: 'rm-bar__fill--maroon' }
    ]) +
    '<div style="margin-top:18px;padding:16px;background:var(--rm-olive-50);border:1px solid rgba(67,56,202,.24);' +
    'border-radius:14px;display:flex;gap:12px;align-items:flex-start">' +
      '<i class="fa-solid fa-tag" style="color:var(--rm-olive-700);margin-top:3px"></i>' +
      '<div><strong style="font-size:.88rem;color:var(--rm-olive-700)">Below Market</strong>' +
      '<p style="font-size:.83rem;color:var(--rm-stone-600);margin-top:3px">The average rent for a 2BHK in this society is ' + inr(13500) +
      '. This flat is ' + inr(12000) + ' — ' + inr(1500) + ' cheaper.</p></div></div>' +
      note('Where data for an area is thin, it says "limited data" — a guess is never presented as fact.');
  };

  /* ---------------- BOOKING ---------------- */
  D['movein-cost'] = function (n) {
    var rent = 12000, maint = 2000, brok = 0, agree = 1100, dep = 1;
    n.innerHTML =
      '<label class="rm-field"><span>Monthly rent: <b id="mcR">' + inr(rent) + '</b></span>' +
      '<input class="rm-slider" type="range" id="mcRent" min="5000" max="40000" step="500" value="12000"></label>' +
      '<label class="rm-field"><span>Security deposit: <b id="mcDm">1 month</b></span>' +
      '<input class="rm-slider" type="range" id="mcDep" min="0" max="3" step="1" value="1"></label>' +
      '<div id="mcRows" style="margin-top:6px"></div>' +
      '<div class="rm-total"><span class="rm-total__l">Total move-in cost</span>' +
      '<span class="rm-total__v" id="mcTot">₹0</span></div>' +
      note('This is the exact number that appears in the agreement. If an owner asks for anything extra later, the tenant\'s token is 100% refundable.');
    function calc() {
      var d = rent * dep;
      n.querySelector('#mcRows').innerHTML =
        row('First month rent', inr(rent)) +
        row('Maintenance', inr(maint)) +
        row('Security deposit (' + dep + ' month/s)', inr(d)) +
        row('Brokerage', brok ? inr(brok) : '<span style="color:var(--rm-olive-700)">ZERO</span>') +
        row('Agreement + e-stamp', inr(agree));
      n.querySelector('#mcTot').textContent = inr(rent + maint + d + brok + agree);
    }
    n.querySelector('#mcRent').addEventListener('input', function (e) {
      rent = +e.target.value; n.querySelector('#mcR').textContent = inr(rent); calc();
    });
    n.querySelector('#mcDep').addEventListener('input', function (e) {
      dep = +e.target.value;
      n.querySelector('#mcDm').textContent = dep === 0 ? 'Zero deposit' : dep + ' month/s';
      calc();
    });
    calc();
  };

  D.slots = function (n) {
    var slots = ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM'];
    var taken = ['11:30 AM'], picked = null;
    n.innerHTML =
      '<div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:9px;margin-bottom:16px" id="slDays"></div>' +
      '<div class="rm-chips" id="slTimes" style="margin-bottom:16px"></div>' +
      '<div id="slOut"></div>' +
      '<button class="rm-btn rm-btn--primary rm-btn--block" id="slGo" disabled>Select a slot</button>';
    var days = ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5'], dsel = 0;
    n.querySelector('#slDays').innerHTML = days.map(function (d, i) {
      return '<button class="rm-chip' + (i === 0 ? ' is-on' : '') + '" data-d="' + i + '" style="flex-shrink:0">' + d + '</button>';
    }).join('');
    n.querySelector('#slTimes').innerHTML = slots.map(function (s) {
      var t = taken.indexOf(s) > -1;
      return '<button class="rm-chip" data-s="' + s + '"' + (t ? ' disabled style="opacity:.4;cursor:not-allowed"' : '') + '>' +
        s + (t ? ' <span style="font-size:.66rem">(booked)</span>' : '') + '</button>';
    }).join('');
    n.querySelectorAll('#slDays .rm-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        n.querySelectorAll('#slDays .rm-chip').forEach(function (x) { x.classList.remove('is-on'); });
        c.classList.add('is-on'); dsel = +c.getAttribute('data-d');
      });
    });
    n.querySelectorAll('#slTimes .rm-chip').forEach(function (c) {
      if (c.disabled) return;
      c.addEventListener('click', function () {
        n.querySelectorAll('#slTimes .rm-chip').forEach(function (x) { x.classList.remove('is-on'); });
        c.classList.add('is-on'); picked = c.getAttribute('data-s');
        n.querySelector('#slGo').disabled = false;
        n.querySelector('#slGo').textContent = 'Confirm visit';
      });
    });
    n.querySelector('#slGo').addEventListener('click', function () {
      var id = 'VISIT-' + (1020 + Math.floor(Math.random() * 60));
      n.querySelector('#slOut').innerHTML =
        '<div style="padding:18px;background:var(--rm-olive-50);border:1px solid rgba(67,56,202,.26);border-radius:14px;margin-bottom:14px">' +
          '<div style="display:flex;align-items:center;gap:9px;margin-bottom:12px">' +
          '<i class="fa-solid fa-circle-check" style="color:var(--rm-olive-700)"></i>' +
          '<strong style="font-size:.9rem">' + id + ' confirm</strong></div>' +
          row('When', days[dsel] + ', ' + picked) +
          row('Agent', '<strong>R. Mehta</strong> ★ 4.8') +
          row('Number', '98765 43210') +
          '<div style="font-size:.76rem;color:var(--rm-stone-600);margin-top:11px">' +
          '<i class="fa-brands fa-whatsapp" style="color:#25D366"></i> Confirmation sent on WhatsApp. Reminder 2 hours before.</div>' +
        '</div>';
      RM.toast(id + ' booked.');
    });
  };

  D.countdown = function (n) {
    var end = Date.now() + 24 * 3600 * 1000 - 37 * 60 * 1000;
    n.innerHTML =
      '<div style="text-align:center;padding:22px;background:var(--rm-char-900);border-radius:16px;color:#fff;margin-bottom:18px">' +
        '<div style="font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--rm-cream-400);font-weight:800">' +
        'This flat is locked for you</div>' +
        '<div id="cdT" style="font-family:var(--rm-serif);font-size:2.5rem;font-weight:800;margin:9px 0;font-variant-numeric:tabular-nums">--:--:--</div>' +
        '<div style="font-size:.76rem;color:#94A3B8">No one else can place a token during this time</div>' +
      '</div>' +
      '<div style="border:1px dashed var(--rm-line);border-radius:14px;padding:18px;background:#fff">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
        '<strong style="font-family:var(--rm-serif);font-size:1rem">Token Receipt</strong>' +
        '<span class="rm-badge rm-badge--olive">TKN-2048</span></div>' +
        row('Flat', 'Riverside Court, 1 bed') +
        row('Token amount', '<strong>' + inr(2000) + '</strong>') +
        row('Set against first month', 'Yes') +
        row('Refund policy', '<span style="color:var(--rm-olive-700)">100% within 24h</span>') +
        '<button class="rm-btn rm-btn--wa rm-btn--block" style="margin-top:14px" id="cdSend">' +
        '<i class="fa-brands fa-whatsapp"></i> Send receipt on WhatsApp</button>' +
      '</div>';
    function tick() {
      var d = Math.max(0, end - Date.now());
      var h = Math.floor(d / 3600000), m = Math.floor(d / 60000) % 60, s = Math.floor(d / 1000) % 60;
      var t = n.querySelector('#cdT');
      if (t) t.textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    tick(); var iv = setInterval(tick, 1000);
    window.addEventListener('beforeunload', function () { clearInterval(iv); });
    n.querySelector('#cdSend').addEventListener('click', function () { RM.toast('Receipt PDF sent.'); });
  };

  D.agreement = function (n) {
    var steps = [
      ['fa-wand-magic-sparkles', 'Auto-fill', 'Rent, deposit and policy flow from the listing', 'done'],
      ['fa-stamp', 'E-stamp', 'e-stamp of ₹100 — IN-DL98237465', 'done'],
      ['fa-fingerprint', 'Owner e-Sign', 'Sunil Gupta — Aadhaar OTP verified', 'done'],
      ['fa-fingerprint', 'Tenant e-Sign', 'Rahul Verma — awaiting OTP', 'wait'],
      ['fa-user-check', 'Witness e-Sign', 'Link sent', 'pending']
    ];
    n.innerHTML = steps.map(function (s) {
      var c = s[3] === 'done' ? 'var(--rm-olive-700)' : s[3] === 'wait' ? 'var(--rm-terra-700)' : 'var(--rm-stone-400)';
      var ic = s[3] === 'done' ? 'fa-circle-check' : s[3] === 'wait' ? 'fa-circle-notch fa-spin' : 'fa-circle';
      return '<div style="display:flex;gap:13px;align-items:flex-start;padding:12px 0;border-bottom:1px dashed var(--rm-line)">' +
        '<i class="fa-solid ' + ic + '" style="color:' + c + ';margin-top:4px;width:16px"></i>' +
        '<div style="flex:1"><div style="font-weight:700;font-size:.88rem">' + s[1] + '</div>' +
        '<div style="font-size:.79rem;color:var(--rm-stone-500)">' + s[2] + '</div></div>' +
        '<i class="fa-solid ' + s[0] + '" style="color:var(--rm-stone-400);font-size:.82rem;margin-top:4px"></i></div>';
    }).join('') +
    '<div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">' +
      '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-shield-halved"></i>IT Act valid e-Sign</span>' +
      '<span class="rm-badge rm-badge--terra"><i class="fa-solid fa-clock"></i>14 minutes so far</span>' +
    '</div>' + note('If there is no Aadhaar-linked mobile, draw-signature mode is used instead — a canvas signature plus ID proof.');
  };

  D.form = function (n) {
    var f = [["Tenant's name", 'Rahul Verma'], ["Father's name", 'Suresh Verma'], ['Permanent address', 'Village Rampur, Dist. Sitapur, UP'],
      ['ID type', 'Aadhaar'], ['ID number', 'XXXX XXXX 4821'], ['Mobile', '98111 22334'],
      ['Rented property', 'Unit 204, Maple Heights'], ['Owner', 'Sunil Gupta'], ['Move-in date', '01 Dec 2026']];
    n.innerHTML =
      '<div style="display:flex;align-items:center;gap:9px;margin-bottom:14px">' +
      '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-wand-magic-sparkles"></i>Showing 9 of 30 fields</span>' +
      '<span class="rm-badge rm-badge--terra">Region-specific format</span></div>' +
      f.map(function (x) { return row(x[0], '<span style="color:var(--rm-olive-700)">' + x[1] + '</span>'); }).join('') +
      '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' +
      '<button class="rm-btn rm-btn--ghost rm-btn--sm"><i class="fa-solid fa-print"></i> Print PDF</button>' +
      '<button class="rm-btn rm-btn--primary rm-btn--sm"><i class="fa-solid fa-pen"></i> Review & edit</button></div>' +
      note('The platform fills the form, it does not submit it — filing it at the police station or portal is the owner\'s legal responsibility.');
  };

  D.checklist = function (n) {
    var items = [['Hall', 'ok'], ['Bedroom 1', 'ok'], ['Kitchen', 'ok'], ['Bathroom', 'note'], ['Electricity meter', 'ok'], ['Keys (3 nos)', 'ok']];
    n.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(102px,1fr));gap:10px;margin-bottom:18px">' +
      items.map(function (i) {
        var warn = i[1] === 'note';
        return '<div style="border:1px solid ' + (warn ? 'rgba(100,116,139,.3)' : 'var(--rm-line)') + ';border-radius:12px;' +
          'padding:12px 9px;text-align:center;background:' + (warn ? 'var(--rm-maroon-50)' : 'var(--rm-cream-50)') + '">' +
          '<i class="fa-solid fa-camera" style="color:var(--rm-stone-400);font-size:1.1rem"></i>' +
          '<div style="font-size:.75rem;font-weight:700;margin-top:7px">' + i[0] + '</div>' +
          '<div style="font-size:.66rem;color:' + (warn ? 'var(--rm-maroon-800)' : 'var(--rm-olive-700)') + ';margin-top:2px">' +
          (warn ? 'Noted' : 'OK') + '</div></div>';
      }).join('') + '</div>' +
      row('Electricity meter reading', '<strong>4,281 units</strong>') +
      row('Inventory items', 'AC 1, Geyser 1, Fan 4, Almari 2') +
      row('Both signatures', '<span style="color:var(--rm-olive-700)">Done</span>') +
      note('The same checklist opens side by side at move-out. Deductions apply only to what genuinely changed.');
  };

  /* ---------------- MONEY ---------------- */
  D.collection = function (n) {
    var ts = [
      { nm: 'Rahul Verma', bill: 7000, paid: 7000 },
      { nm: 'Amit Singhal', bill: 8200, paid: 4000 },
      { nm: 'Neha Gupta', bill: 6500, paid: 0, over: 6 },
      { nm: 'Saurabh M.', bill: 12000, paid: 12000 }
    ];
    var c = 0, p = 0, o = 0;
    ts.forEach(function (t) { c += t.paid; p += t.bill - t.paid; if (t.over) o += t.bill - t.paid; });
    n.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:18px">' +
      [['Collected', c, 'var(--rm-olive-700)'], ['Pending', p, 'var(--rm-terra-700)'], ['Overdue', o, 'var(--rm-maroon-800)']]
        .map(function (x) {
          return '<div style="background:var(--rm-cream-200);border:1px solid var(--rm-line);border-radius:13px;padding:14px;text-align:center">' +
            '<div style="font-family:var(--rm-serif);font-size:1.25rem;font-weight:800;color:' + x[2] + '">' + inr(x[1]) + '</div>' +
            '<div style="font-size:.7rem;color:var(--rm-stone-500);margin-top:3px">' + x[0] + '</div></div>';
        }).join('') + '</div>' +
      ts.map(function (t) {
        var rem = t.bill - t.paid;
        var st = rem === 0 ? ['Paid', 'var(--rm-olive-700)'] : t.over ? [t.over + ' days overdue', 'var(--rm-maroon-800)'] : ['Partial', 'var(--rm-terra-700)'];
        return row('<span style="width:7px;height:7px;border-radius:50%;background:' + st[1] + ';display:inline-block"></span> ' +
          t.nm + ' <span style="font-size:.73rem;color:' + st[1] + '">' + st[0] + '</span>',
          inr(t.paid) + ' / ' + inr(t.bill) + (rem ? ' <span style="color:' + st[1] + ';font-size:.78rem">(' + inr(rem) + ' remaining)</span>' : ''));
      }).join('') +
      note('Partial payments are tracked properly too. Rent is not auto-collected — you record it once the money reaches you.');
  };

  D.invoice = function (n) {
    n.innerHTML =
      '<div style="border:1px solid var(--rm-line);border-radius:14px;padding:20px;background:#fff">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;' +
        'padding-bottom:14px;border-bottom:2px solid var(--rm-char-900)">' +
          '<div><strong style="font-family:var(--rm-serif);font-size:1.05rem">Rent Bill — Dec 2026</strong>' +
          '<div style="font-size:.76rem;color:var(--rm-stone-500);margin-top:2px">Rahul Verma &middot; Room 204, Floor 2</div></div>' +
          '<span class="rm-badge rm-badge--terra">INV-1204</span>' +
        '</div>' +
        row('Rent', inr(6000)) +
        row('Electricity (112 units @ ₹7)', inr(784)) +
        row('Water', inr(150)) +
        row('Maintenance', inr(200)) +
        row('Food (mess)', inr(2500)) +
        '<div style="display:flex;justify-content:space-between;padding:13px 0;margin-top:5px;border-top:2px solid var(--rm-char-900)">' +
        '<strong style="font-size:.95rem">Total</strong><strong style="font-size:1.05rem;font-family:var(--rm-serif)">' + inr(9634) + '</strong></div>' +
        row('Paid', '<span style="color:var(--rm-olive-700)">' + inr(5000) + '</span>') +
        row('Remaining', '<span style="color:var(--rm-maroon-800)">' + inr(4634) + '</span>') +
      '</div>' +
      '<div style="display:flex;gap:9px;margin-top:14px;flex-wrap:wrap">' +
      '<button class="rm-btn rm-btn--ghost rm-btn--sm"><i class="fa-solid fa-file-pdf"></i> PDF invoice</button>' +
      '<button class="rm-btn rm-btn--wa rm-btn--sm"><i class="fa-brands fa-whatsapp"></i> Share</button></div>';
  };

  D.electricity = function (n) {
    var prev = 4281, cur = 4393, rate = 7;
    n.innerHTML =
      '<div class="rm-chips" style="margin-bottom:16px" id="elMode">' +
      '<button class="rm-chip is-on" data-m="meter">Meter reading</button>' +
      '<button class="rm-chip" data-m="units">Direct units</button></div>' +
      '<div id="elFields"></div>' +
      '<div class="rm-total"><span class="rm-total__l">Electricity bill</span>' +
      '<span class="rm-total__v" id="elTot">₹0</span></div>' +
      '<div style="margin-top:14px;display:flex;align-items:center;gap:10px;padding:11px 14px;' +
      'background:var(--rm-cream-200);border:1px dashed var(--rm-line);border-radius:12px">' +
      '<i class="fa-solid fa-camera" style="color:var(--rm-terra-700)"></i>' +
      '<span style="font-size:.79rem;color:var(--rm-stone-600)">Attach a photo of the meter — it goes to the tenant along with the bill</span></div>';
    var mode = 'meter';
    function fields() {
      n.querySelector('#elFields').innerHTML = mode === 'meter'
        ? '<label class="rm-field"><span>Previous reading</span><input class="rm-input" type="number" id="elP" value="' + prev + '"></label>' +
          '<label class="rm-field"><span>New reading</span><input class="rm-input" type="number" id="elC" value="' + cur + '"></label>' +
          '<label class="rm-field"><span>Per unit rate (₹)</span><input class="rm-input" type="number" id="elR" value="' + rate + '"></label>'
        : '<label class="rm-field"><span>Units</span><input class="rm-input" type="number" id="elU" value="' + (cur - prev) + '"></label>' +
          '<label class="rm-field"><span>Per unit rate (₹)</span><input class="rm-input" type="number" id="elR" value="' + rate + '"></label>';
      n.querySelectorAll('#elFields input').forEach(function (i) { i.addEventListener('input', calc); });
      calc();
    }
    function calc() {
      var r = +(n.querySelector('#elR') || {}).value || 0, u;
      if (mode === 'meter') {
        var p = +(n.querySelector('#elP') || {}).value || 0, c = +(n.querySelector('#elC') || {}).value || 0;
        u = Math.max(0, c - p);
      } else u = +(n.querySelector('#elU') || {}).value || 0;
      n.querySelector('#elTot').textContent = inr(u * r) + ' ';
      n.querySelector('#elTot').innerHTML = inr(u * r) +
        ' <span style="font-size:.78rem;font-family:var(--rm-sans);color:var(--rm-cream-400)">(' + u + ' units)</span>';
    }
    n.querySelectorAll('#elMode .rm-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        n.querySelectorAll('#elMode .rm-chip').forEach(function (x) { x.classList.remove('is-on'); });
        c.classList.add('is-on'); mode = c.getAttribute('data-m'); fields();
      });
    });
    fields();
  };

  D.expense = function (n) {
    var ex = [['Plumbing repair', 'Repair', 1500], ['Cleaning staff', 'Staff', 3000], ['Water tanker', 'Water', 2000],
      ['Society maintenance', 'Maintenance', 1200], ['Paint touch-up', 'Repair', 2400]];
    var spent = ex.reduce(function (a, e) { return a + e[2]; }, 0), got = 80000;
    n.innerHTML = ex.map(function (e) {
      return row('<i class="fa-solid fa-paperclip" style="color:var(--rm-stone-400)"></i> ' + e[0] +
        ' <span class="rm-badge rm-badge--cream">' + e[1] + '</span>', inr(e[2]));
    }).join('') +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px">' +
    [['Rent received', got, 'var(--rm-olive-700)'], ['Expenses', spent, 'var(--rm-maroon-800)'], ['Balance', got - spent, 'var(--rm-terra-700)']]
      .map(function (x) {
        return '<div style="background:var(--rm-cream-200);border:1px solid var(--rm-line);border-radius:13px;padding:14px;text-align:center">' +
          '<div style="font-family:var(--rm-serif);font-size:1.15rem;font-weight:800;color:' + x[2] + '">' + inr(x[1]) + '</div>' +
          '<div style="font-size:.7rem;color:var(--rm-stone-500);margin-top:3px">' + x[0] + '</div></div>';
      }).join('') + '</div>' +
    note('Expense records are kept separate from rent bills. A ' + inr(1500) + ' plumbing repair does not automatically get added to a tenant\'s bill.');
  };

  D.payout = function (n) {
    var rent = 29000, exp = 4500;
    var owners = [['Sunil Gupta', 60, exp], ['Rakesh Gupta', 40, 0]];
    n.innerHTML =
      row("This month's rent", inr(rent)) +
      row('Total expenses', '<span style="color:var(--rm-maroon-800)">− ' + inr(exp) + '</span>') +
      row('Available to split', '<strong>' + inr(rent - exp) + '</strong>') +
      '<div style="margin-top:18px">' + owners.map(function (o) {
        var share = (rent - exp) * o[1] / 100 + (o[2] ? o[2] : 0) * 0;
        var credit = o[2];
        return '<div style="padding:15px;background:var(--rm-cream-200);border:1px solid var(--rm-line);' +
          'border-radius:13px;margin-bottom:10px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px">' +
          '<strong style="font-size:.9rem">' + o[0] + '</strong>' +
          '<span class="rm-badge rm-badge--terra">' + o[1] + '%</span></div>' +
          row('Share', inr(share)) +
          (credit ? row('Expense credit', '<span style="color:var(--rm-olive-700)">+ ' + inr(credit) + '</span>') : '') +
          '<div style="display:flex;justify-content:space-between;padding-top:10px;margin-top:6px;border-top:1px solid var(--rm-line)">' +
          '<strong style="font-size:.84rem">Payout</strong>' +
          '<strong style="font-family:var(--rm-serif);font-size:1.02rem;color:var(--rm-terra-700)">' + inr(share + credit) + '</strong></div></div>';
      }).join('') + '</div>' +
      note('The platform calculates the split and generates the statement. You transfer the money from your own bank/UPI, then record it.');
  };

  /* ---------------- MANAGE ---------------- */
  D.portal = function (n) {
    n.innerHTML =
      '<div style="display:flex;align-items:center;gap:11px;padding:14px;background:var(--rm-char-900);' +
      'border-radius:14px;color:#fff;margin-bottom:16px">' +
        '<div style="width:38px;height:38px;border-radius:50%;background:var(--rm-terra-700);display:grid;place-items:center;font-weight:800">R</div>' +
        '<div><div style="font-weight:700;font-size:.9rem">Rahul Verma</div>' +
        '<div style="font-size:.72rem;color:#94A3B8">Flat 204 &middot; Logged in via OTP</div></div>' +
        '<span class="rm-badge rm-badge--dark" style="margin-left:auto">Dec 2026</span>' +
      '</div>' +
      row("This month's bill", '<strong>' + inr(7000) + '</strong>') +
      row('Electricity (meter photo)', inr(800) + ' <i class="fa-solid fa-image" style="color:var(--rm-terra-700)"></i>') +
      row('Already paid', '<span style="color:var(--rm-olive-700)">' + inr(4000) + '</span>') +
      row('Remaining', '<span style="color:var(--rm-maroon-800)">' + inr(3000) + '</span>') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px">' +
        '<button class="rm-btn rm-btn--primary rm-btn--sm" id="pPay"><i class="fa-solid fa-qrcode"></i> Pay via UPI</button>' +
        '<button class="rm-btn rm-btn--ghost rm-btn--sm" id="pCom"><i class="fa-solid fa-screwdriver-wrench"></i> Complaint</button>' +
      '</div><div id="pOut"></div>';
    n.querySelector('#pPay').addEventListener('click', function () {
      n.querySelector('#pOut').innerHTML = '<div style="margin-top:14px;padding:15px;background:var(--rm-olive-50);' +
        'border:1px solid rgba(67,56,202,.26);border-radius:13px;font-size:.84rem">' +
        '<i class="fa-solid fa-circle-check" style="color:var(--rm-olive-700)"></i> The UPI app will open. Once the owner confirms the payment, the receipt is generated automatically.</div>';
    });
    n.querySelector('#pCom').addEventListener('click', function () {
      n.querySelector('#pOut').innerHTML = '<div style="margin-top:14px;padding:15px;background:var(--rm-cream-200);' +
        'border:1px solid var(--rm-line);border-radius:13px;font-size:.84rem">' +
        '<strong>TKT-403 created</strong><br><span style="color:var(--rm-stone-600)">"Water heater not working" plus a photo. Status updates are messaged to you.</span></div>';
    });
  };

  D.dashboard = function (n) {
    n.innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:16px">' +
      [['Collected', inr(64000), 'var(--rm-olive-700)'], ['Expected', inr(82000), 'var(--rm-char-900)'],
       ['Pending', inr(18000), 'var(--rm-terra-700)'], ['Overdue', inr(6500), 'var(--rm-maroon-800)']]
        .map(function (x) {
          return '<div style="background:var(--rm-cream-200);border:1px solid var(--rm-line);border-radius:13px;padding:15px">' +
            '<div style="font-size:.7rem;color:var(--rm-stone-500);letter-spacing:.08em;text-transform:uppercase;font-weight:800">' + x[0] + '</div>' +
            '<div style="font-family:var(--rm-serif);font-size:1.4rem;font-weight:800;color:' + x[2] + ';margin-top:4px">' + x[1] + '</div></div>';
        }).join('') + '</div>' +
      '<div style="padding:17px;background:var(--rm-maroon-50);border:1px solid rgba(100,116,139,.24);border-radius:14px">' +
        '<div style="display:flex;align-items:center;gap:9px;margin-bottom:9px">' +
        '<i class="fa-solid fa-triangle-exclamation" style="color:var(--rm-maroon-800)"></i>' +
        '<strong style="font-size:.89rem;color:var(--rm-maroon-800)">Flat 302 &mdash; 15 days vacant</strong></div>' +
        '<p style="font-size:.84rem;color:var(--rm-stone-700);line-height:1.6">A loss of ' + inr(6000) + ' so far. ' +
        'The society average is ' + inr(13500) + ', your rent is ' + inr(14000) + '.</p>' +
        '<div style="margin-top:12px;padding:12px;background:var(--rm-cream-50);border-radius:11px;font-size:.84rem">' +
        '<i class="fa-solid fa-lightbulb" style="color:var(--rm-terra-700)"></i> <strong>Lower the rent by ' + inr(500) +
        '</strong> — flats like this in the area fill up within 3 days.</div>' +
        '<div style="display:flex;gap:9px;margin-top:12px;flex-wrap:wrap">' +
        '<button class="rm-btn rm-btn--primary rm-btn--sm" id="dbFix">Set rent to ' + inr(13500) + '</button>' +
        '<button class="rm-btn rm-btn--ghost rm-btn--sm">Get a boost — ' + inr(499) + '</button></div>' +
      '</div>';
    n.querySelector('#dbFix').addEventListener('click', function () { RM.toast('Rent updated. The listing is refreshing.'); });
  };

  D.beds = function (n) {
    var rooms = [
      { r: '201', beds: ['o', 'o', 'v'] }, { r: '202', beds: ['o', 'n', 'o'] },
      { r: '203', beds: ['v', 'v', 'v'] }, { r: '204', beds: ['o', 'o', 'o'] }
    ];
    var map = { o: ['Occupied', 'var(--rm-olive-600)'], v: ['Vacant', 'var(--rm-stone-400)'], n: ['Notice', '#F59E0B'] };
    var tot = 0, occ = 0;
    rooms.forEach(function (r) { r.beds.forEach(function (b) { tot++; if (b === 'o') occ++; }); });
    n.innerHTML =
      '<div style="font-size:.74rem;color:var(--rm-stone-500);letter-spacing:.1em;text-transform:uppercase;' +
      'font-weight:800;margin-bottom:12px">Sunrise PG &rsaquo; Floor 2</div>' +
      rooms.map(function (r) {
        return '<div style="display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px dashed var(--rm-line)">' +
          '<strong style="font-size:.85rem;width:62px">Room ' + r.r + '</strong>' +
          '<div style="display:flex;gap:7px">' + r.beds.map(function (b, i) {
            return '<div title="' + map[b][0] + '" style="width:40px;height:40px;border-radius:11px;background:' + map[b][1] +
              ';display:grid;place-items:center;color:#fff;font-size:.68rem;font-weight:800">B' + (i + 1) + '</div>';
          }).join('') + '</div></div>';
      }).join('') +
      '<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:16px">' +
      Object.keys(map).map(function (k) {
        return '<span style="display:inline-flex;align-items:center;gap:6px;font-size:.76rem;color:var(--rm-stone-600)">' +
          '<span style="width:11px;height:11px;border-radius:4px;background:' + map[k][1] + '"></span>' + map[k][0] + '</span>';
      }).join('') +
      '<span style="margin-left:auto;font-size:.82rem;font-weight:800;color:var(--rm-terra-700)">' +
      Math.round(occ / tot * 100) + '% occupancy (' + occ + '/' + tot + ')</span></div>';
  };

  D.tickets = function (n) {
    var ts = [
      ['TKT-401', 'Dripping tap in the main bathroom', 'Plumbing', 'Raju', 'In Progress', 'var(--rm-terra-700)'],
      ['TKT-402', 'Balcony light socket is sparking', 'Electricity', 'Sonu', 'Done', 'var(--rm-olive-700)'],
      ['TKT-403', 'Water heater is not heating', 'Plumbing', 'Assign pending', 'New', 'var(--rm-maroon-800)']
    ];
    n.innerHTML = ts.map(function (t) {
      return '<div style="padding:14px;border:1px solid var(--rm-line);border-radius:13px;margin-bottom:10px;background:var(--rm-cream-50)">' +
        '<div style="display:flex;align-items:center;gap:9px;margin-bottom:7px;flex-wrap:wrap">' +
        '<span class="rm-badge rm-badge--cream">' + t[0] + '</span>' +
        '<span style="font-size:.73rem;font-weight:800;color:' + t[5] + '">' + t[4] + '</span>' +
        '<i class="fa-solid fa-image" style="margin-left:auto;color:var(--rm-stone-400);font-size:.8rem"></i></div>' +
        '<div style="font-size:.88rem;font-weight:700;margin-bottom:5px">' + t[1] + '</div>' +
        '<div style="font-size:.78rem;color:var(--rm-stone-500)">' + t[2] + ' &middot; ' + t[3] + '</div></div>';
    }).join('') + note('The moment a ticket closes, the technician\'s cost lands automatically in the expense tracker, under the right property.');
  };

  D.vacate = function (n) {
    n.innerHTML =
      row('Notice given', '12 Nov 2026') +
      row('Notice period', '30 days') +
      row('Vacate date', '12 Dec 2026') +
      '<div style="margin-top:18px;padding:17px;background:var(--rm-cream-200);border:1px solid var(--rm-line);border-radius:14px">' +
        '<strong style="font-size:.88rem;display:block;margin-bottom:11px">Final Settlement</strong>' +
        row('Security deposit', inr(24000)) +
        row('Pending rent', '<span style="color:var(--rm-maroon-800)">− ' + inr(3000) + '</span>') +
        row('Final bijli (88 units)', '<span style="color:var(--rm-maroon-800)">− ' + inr(616) + '</span>') +
        row('Bathroom tile damage <span style="font-size:.7rem;color:var(--rm-stone-500)">(photo proof)</span>',
            '<span style="color:var(--rm-maroon-800)">− ' + inr(800) + '</span>') +
        '<div style="display:flex;justify-content:space-between;padding-top:12px;margin-top:7px;border-top:2px solid var(--rm-char-900)">' +
        '<strong style="font-size:.9rem">Refundable amount</strong>' +
        '<strong style="font-family:var(--rm-serif);font-size:1.15rem;color:var(--rm-olive-700)">' + inr(19584) + '</strong></div>' +
      '</div>' + note('Every deduction comes with photo proof. The tenant moves to archive, but their past bills stay available.');
  };

  D.listing = function (n) {
    var steps = [['Photo upload', '4/4', 'done'], ['Rent & deposit', 'Filled in', 'done'],
      ['Allowed-for policy', 'Bachelor Allowed', 'done'], ['Agent verification', 'In queue — by this evening', 'wait']];
    n.innerHTML =
      '<div style="height:8px;background:var(--rm-cream-300);border-radius:99px;overflow:hidden;margin-bottom:18px">' +
      '<div style="width:75%;height:100%;background:var(--rm-terra-600)"></div></div>' +
      steps.map(function (s) {
        var done = s[2] === 'done';
        return '<div style="display:flex;gap:12px;align-items:center;padding:11px 0;border-bottom:1px dashed var(--rm-line)">' +
          '<i class="fa-solid ' + (done ? 'fa-circle-check' : 'fa-circle-notch fa-spin') + '" style="color:' +
          (done ? 'var(--rm-olive-700)' : 'var(--rm-terra-700)') + '"></i>' +
          '<span style="font-size:.87rem;font-weight:700;flex:1">' + s[0] + '</span>' +
          '<span style="font-size:.79rem;color:var(--rm-stone-500)">' + s[1] + '</span></div>';
      }).join('') +
      '<div style="margin-top:16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<span class="rm-badge rm-badge--terra"><i class="fa-solid fa-clock"></i>Owner\'s time: 2 min</span>' +
      '<span class="rm-badge rm-badge--olive"><i class="fa-solid fa-user-check"></i>Agent\'s time: 5 min</span></div>' +
      note('A listing does not go live until an agent verifies it — so self-listing never comes at the cost of quality.');
  };

  /* ---------------- SALES ---------------- */
  D.emi = function (n) {
    var price = 4500000, dp = 20, rate = 8.5, yrs = 20;
    n.innerHTML =
      '<label class="rm-field"><span>Property price: <b id="emP">' + inr(price) + '</b></span>' +
      '<input class="rm-slider" type="range" id="emPr" min="1000000" max="20000000" step="100000" value="4500000"></label>' +
      '<label class="rm-field"><span>Down payment: <b id="emD">20%</b></span>' +
      '<input class="rm-slider" type="range" id="emDp" min="10" max="60" step="5" value="20"></label>' +
      '<label class="rm-field"><span>Interest: <b id="emR">8.5%</b> &middot; Tenure: <b id="emY">20 years</b></span>' +
      '<input class="rm-slider" type="range" id="emRt" min="7" max="12" step="0.25" value="8.5"></label>' +
      '<div id="emRows"></div>' +
      '<div class="rm-total"><span class="rm-total__l">Monthly EMI</span><span class="rm-total__v" id="emE">₹0</span></div>';
    function calc() {
      var loan = price * (1 - dp / 100);
      var r = rate / 1200, nm = yrs * 12;
      var emi = loan * r * Math.pow(1 + r, nm) / (Math.pow(1 + r, nm) - 1);
      var stamp = price * 0.06, reg = price * 0.01;
      n.querySelector('#emRows').innerHTML =
        row('Down payment', inr(price * dp / 100)) +
        row('Loan amount', inr(loan)) +
        row('Stamp duty (~6%)', inr(stamp)) +
        row('Registry (~1%)', inr(reg)) +
        row('<strong>Payable up front</strong>', '<strong>' + inr(price * dp / 100 + stamp + reg) + '</strong>');
      n.querySelector('#emE').textContent = inr(emi);
    }
    n.querySelector('#emPr').addEventListener('input', function (e) {
      price = +e.target.value; n.querySelector('#emP').textContent = inr(price); calc();
    });
    n.querySelector('#emDp').addEventListener('input', function (e) {
      dp = +e.target.value; n.querySelector('#emD').textContent = dp + '%'; calc();
    });
    n.querySelector('#emRt').addEventListener('input', function (e) {
      rate = +e.target.value; n.querySelector('#emR').textContent = rate + '%'; calc();
    });
    calc();
  };

  D.pipeline = function (n) {
    var stages = [['New', 8, 'var(--rm-stone-500)'], ['Visit Done', 5, 'var(--rm-terra-600)'],
      ['Token Done', 3, 'var(--rm-terra-700)'], ['Agreement', 2, 'var(--rm-olive-600)'], ['Rented', 2, 'var(--rm-olive-700)']];
    n.innerHTML =
      '<div style="display:flex;gap:9px;overflow-x:auto;padding-bottom:10px;margin-bottom:16px">' +
      stages.map(function (s) {
        return '<div style="flex:1;min-width:98px;background:var(--rm-cream-200);border:1px solid var(--rm-line);' +
          'border-top:3px solid ' + s[2] + ';border-radius:12px;padding:13px 10px;text-align:center">' +
          '<div style="font-family:var(--rm-serif);font-size:1.5rem;font-weight:800;color:' + s[2] + '">' + s[1] + '</div>' +
          '<div style="font-size:.68rem;color:var(--rm-stone-500);margin-top:3px">' + s[0] + '</div></div>';
      }).join('') + '</div>' +
      row('Conversion (lead → rented)', '<strong>10%</strong>') +
      row('Commission this month', inr(60000)) +
      row('Pending settlement', '<span style="color:var(--rm-terra-700)">' + inr(22000) + '</span>') +
      note('A message arriving at eleven at night lands in the "New" stage by itself, through the n8n flow.');
  };

  D.plans = function (n) {
    var plans = [['Starter', 1199, '1 property', '10 reminders a day'], ['Basic', 2399, '3 properties', 'Unlimited + Excel'],
      ['Pro', 4799, '10 properties', 'Everything, plus multi-owner'], ['Business', 8999, 'Unlimited', 'Team logins + API']];
    n.innerHTML = plans.map(function (p, i) {
      var best = i === 1;
      return '<div style="padding:16px;border:' + (best ? '2px solid var(--rm-terra-700)' : '1px solid var(--rm-line)') +
        ';border-radius:14px;margin-bottom:10px;background:var(--rm-cream-50);position:relative">' +
        (best ? '<span class="rm-badge rm-badge--terra" style="position:absolute;top:-10px;right:14px">Popular</span>' : '') +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:7px">' +
        '<strong style="font-size:.95rem">' + p[0] + '</strong>' +
        '<span><strong style="font-family:var(--rm-serif);font-size:1.25rem;color:var(--rm-terra-700)">' + inr(p[1]) + '</strong>' +
        '<span style="font-size:.74rem;color:var(--rm-stone-500)">/yr</span></span></div>' +
        '<div style="font-size:.8rem;color:var(--rm-stone-600)">' + p[2] + ' &middot; ' + p[3] + '</div></div>';
    }).join('') +
    note('All plans are annual. The owner subscription at ' + inr(599) + '/yr is separate, and the listing boost is ' + inr(499) + ' for 7 days.');
  };

  /* ---------------- AUTOMATION ---------------- */
  D.flow = function (n) {
    var nodes = [
      ['fa-brands fa-whatsapp', 'WhatsApp message received', '"How much is a 2 bed near the park?"', '#25D366'],
      ['fa-solid fa-diagram-project', 'n8n Webhook', 'Trigger fire — 0.3s', 'var(--rm-terra-600)'],
      ['fa-solid fa-robot', 'Mitraa Assistant', 'Intent: rent enquiry — confidence 0.91', 'var(--rm-char-900)'],
      ['fa-solid fa-paper-plane', 'Auto reply sent', '"Two-bed units near the park start at..."', 'var(--rm-olive-600)'],
      ['fa-solid fa-chart-gantt', 'Lead in CRM', 'Stage: New &middot; Source: WhatsApp', 'var(--rm-terra-700)']
    ];
    n.innerHTML = nodes.map(function (nd, i) {
      return '<div style="display:flex;gap:13px;align-items:flex-start">' +
        '<div style="display:flex;flex-direction:column;align-items:center">' +
          '<div style="width:38px;height:38px;border-radius:11px;background:' + nd[3] + ';color:#fff;' +
          'display:grid;place-items:center;flex-shrink:0"><i class="' + nd[0] + '"></i></div>' +
          (i < nodes.length - 1 ? '<div style="width:2px;flex:1;min-height:20px;background:var(--rm-line)"></div>' : '') +
        '</div>' +
        '<div style="padding-bottom:' + (i < nodes.length - 1 ? '14px' : '0') + ';flex:1">' +
        '<div style="font-weight:700;font-size:.88rem">' + nd[1] + '</div>' +
        '<div style="font-size:.79rem;color:var(--rm-stone-500);margin-top:2px">' + nd[2] + '</div></div></div>';
    }).join('') +
    '<div style="margin-top:14px;text-align:center;padding:12px;background:var(--rm-olive-50);' +
    'border:1px solid rgba(67,56,202,.24);border-radius:13px;font-size:.84rem;font-weight:700;color:var(--rm-olive-700)">' +
    '<i class="fa-solid fa-stopwatch"></i> Total: 10 seconds &mdash; while you were asleep</div>' +
    note('These 4 workflows are ready in the automation/ folder. Import them into n8n, add the WhatsApp token, and switch them on.');
  };

  D.chat = function (n) {
    var script = [
      ['me', 'looking for a 2 bed near the park, sharers ok?'],
      ['bot', 'Two places near the park take sharers right now.\n\nMaple Heights, 2 bed — ₹14,500/mo, deposit ₹29,000, families and sharers both welcome.\n\nMoving in works out at around ₹45,000 all in. Want the breakdown?'],
      ['me', 'yes please. and is this a bot?'],
      ['bot', 'I am Mitraa — a digital assistant, not a person. But I have every listing and rate in front of me.\n\nAnything tricky and I bring in a human straight away.']
    ];
    n.innerHTML = '<div id="chLog" style="display:flex;flex-direction:column;gap:11px;min-height:270px"></div>';
    var log = n.querySelector('#chLog'), i = 0;
    function next() {
      if (i >= script.length) return;
      var m = script[i++];
      if (m[0] === 'bot') {
        var t = el('<div class="rm-typing"><span></span><span></span><span></span></div>');
        log.appendChild(t);
        setTimeout(function () {
          t.remove();
          log.appendChild(el('<div class="rm-msg rm-msg--bot">' + RM.esc(m[1]) + '</div>'));
          setTimeout(next, 900);
        }, 1100);
      } else {
        log.appendChild(el('<div class="rm-msg rm-msg--me">' + RM.esc(m[1]) + '</div>'));
        setTimeout(next, 700);
      }
    }
    var started = false;
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && !started) { started = true; next(); io.disconnect(); }
    }, { threshold: .3 });
    io.observe(n);
  };

  /* ---------------- INSIGHT ---------------- */
  D.report = function (n) {
    n.innerHTML = bars([
      { l: 'Collected', v: 64000, t: inr(64000), c: 'rm-bar__fill--olive' },
      { l: 'Pending', v: 18000, t: inr(18000) },
      { l: 'Overdue', v: 6500, t: inr(6500), c: 'rm-bar__fill--maroon' }
    ]) +
    '<div style="margin-top:20px">' +
    row('Bills generated', '12') +
    row('Payments recorded', '9') +
    row('Occupancy', '83% (10/12)') +
    '</div>' +
    '<div style="display:flex;gap:9px;margin-top:16px;flex-wrap:wrap">' +
    '<button class="rm-btn rm-btn--ghost rm-btn--sm"><i class="fa-solid fa-file-excel"></i> Excel export</button>' +
    '<button class="rm-btn rm-btn--ghost rm-btn--sm"><i class="fa-solid fa-file-pdf"></i> PDF report</button></div>' +
    note('Spreadsheet export is available from the Basic plan upwards. Starter includes PDF and sharing.');
  };

  D.vacancy = function (n) {
    var days = 15, rent = 12000;
    n.innerHTML =
      '<div style="text-align:center;padding:24px;background:var(--rm-maroon-50);' +
      'border:1px solid rgba(100,116,139,.24);border-radius:16px;margin-bottom:16px">' +
        '<div style="font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--rm-maroon-800)">' +
        'Flat 302 &mdash; ' + days + ' days empty</div>' +
        '<div style="font-family:var(--rm-serif);font-size:2.4rem;font-weight:800;color:var(--rm-maroon-800);margin:7px 0">' +
        inr(days * rent / 30) + '</div>' +
        '<div style="font-size:.8rem;color:var(--rm-stone-600)">loss so far &middot; ' + inr(rent / 30) + ' more each day</div>' +
      '</div>' +
      bars([
        { l: 'Society average', v: 13500, t: inr(13500) },
        { l: 'Your rent', v: 14000, t: inr(14000) + ' ↑ 4%', c: 'rm-bar__fill--maroon' },
        { l: 'Suggested', v: 13500, t: inr(13500), c: 'rm-bar__fill--olive' }
      ]) +
      '<div style="margin-top:16px;padding:15px;background:var(--rm-olive-50);border:1px solid rgba(67,56,202,.24);border-radius:13px">' +
      '<i class="fa-solid fa-lightbulb" style="color:var(--rm-olive-700)"></i> ' +
      '<strong style="font-size:.87rem">Lower the rent by ' + inr(500) + '</strong>' +
      '<p style="font-size:.82rem;color:var(--rm-stone-600);margin-top:4px">In this area, flats at ' + inr(13500) +
      ' fill up in 3 days on average. Giving up ' + inr(500) + ' saves the equivalent of ' + inr(1200) + '.</p></div>';
  };

  /* ---------------- MOUNT ---------------- */
  function boot() {
    document.querySelectorAll('[data-demo]').forEach(function (n) {
      var t = n.getAttribute('data-demo');
      var fn = D[t];
      if (fn) {
        try { fn(n); }
        catch (e) { console.error('[rm-demos] ' + t, e); n.innerHTML = '<p class="rm-muted">Demo failed to load.</p>'; }
      } else {
        n.innerHTML = '<p class="rm-muted">A live demo of this feature is shown during the walkthrough with the team.</p>';
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
