/**
 * RentMitraa — HTML page templates.
 * Pure functions: catalog data in, complete HTML document out.
 */
const { BRAND, PERSONAS, GROUPS } = require('./catalog');
const { FEATURES } = require('./features');
const { PILLARS } = require('./solutions');

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const icon = f => `${f.iconStyle || 'fa-solid'} ${f.icon}`;
const groupOf = slug => GROUPS.find(g => g.slug === slug) || GROUPS[0];
const featureOf = slug => FEATURES.find(f => f.slug === slug);
const wa = txt => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(txt)}`;

/* ------------------------------------------------------------------ */
/* shared document chrome                                              */
/* ------------------------------------------------------------------ */
function head({ title, desc, rel, canonical, jsonld }) {
  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BRAND.domain}${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BRAND.domain}${canonical}">
<meta property="og:image" content="${BRAND.domain}/logo.png">
<meta property="og:site_name" content="${esc(BRAND.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#C2410C">
<link rel="icon" href="${rel}logo.png">
<link rel="manifest" href="${rel}manifest.json">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="${rel}assets/css/rm.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body class="rm-body">
<a href="#rm-main" class="rm-sr">Seedha content par jaayein</a>
<div id="rm-header-slot"></div>`;
}

function tail(rel) {
  return `<div id="rm-footer-slot"></div>
<script src="${rel}assets/js/rm-catalog.js"></script>
<script src="${rel}assets/js/rm-i18n.js"></script>
<script src="${rel}assets/js/rm-shell.js"></script>
<script src="${rel}assets/js/rm-demos.js"></script>
<script src="${rel}assets/js/rm-engine.js"></script>
<script src="${rel}assets/js/rm-kb.js"></script>
<script src="${rel}assets/js/rm-assistant.js"></script>
</body>
</html>`;
}

function crumbs(items) {
  return `<nav class="rm-crumbs" aria-label="Breadcrumb">` + items.map((it, i) =>
    (i ? '<i class="fa-solid fa-chevron-right"></i>' : '') +
    (it[1] ? `<a href="${it[1]}">${esc(it[0])}</a>` : `<span>${esc(it[0])}</span>`)
  ).join('') + `</nav>`;
}

function ctaBlock(title, body) {
  return `<section class="rm-section"><div class="rm-wrap"><div class="rm-cta rm-reveal">
<h2 class="rm-h2">${esc(title)}</h2>
<p>${esc(body)}</p>
<div class="rm-cta__btns">
<a class="rm-btn rm-btn--wa" href="${wa('Hello! I would like to see a demo.')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Book a demo</a>
<button class="rm-btn rm-btn--ghost" onclick="RM.openAssistant()"><i class="fa-solid fa-comments"></i> Ask Mitraa</button>
<a class="rm-btn rm-btn--ghost" href="tel:${BRAND.phone}"><i class="fa-solid fa-phone"></i> ${esc(BRAND.phoneDisplay)}</a>
</div></div></div></section>`;
}

function faqBlock(faqs) {
  if (!faqs || !faqs.length) return '';
  return `<section class="rm-section rm-section--cream"><div class="rm-wrap-sm">
<div class="rm-center" style="margin-bottom:34px">
<span class="rm-eyebrow"><i class="fa-solid fa-circle-question"></i> Frequently asked</span>
<h2 class="rm-h2" style="margin-top:12px">The questions you were going to ask</h2></div>
${faqs.map(f => `<div class="rm-faq rm-reveal">
<button class="rm-faq__q" aria-expanded="false">${esc(f.q)}<i class="fa-solid fa-chevron-down"></i></button>
<div class="rm-faq__a"><p>${esc(f.a)}</p></div></div>`).join('')}
</div></section>`;
}

/* ------------------------------------------------------------------ */
/* FEATURE PAGE                                                        */
/* ------------------------------------------------------------------ */
function featurePage(f) {
  const g = groupOf(f.group);
  const rel = '../';
  const title = `${f.name} — ${BRAND.name}`;
  const desc = f.tagline;

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BRAND.domain + '/' },
          { '@type': 'ListItem', position: 2, name: 'Features', item: BRAND.domain + '/features/' },
          { '@type': 'ListItem', position: 3, name: f.name, item: `${BRAND.domain}/features/${f.slug}.html` }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: (f.faqs || []).map(q => ({
          '@type': 'Question', name: q.q,
          acceptedAnswer: { '@type': 'Answer', text: q.a }
        }))
      }
    ]
  };

  const personaList = PERSONAS.filter(p => (f.personas || []).includes(p.slug));
  const related = (f.related || []).map(featureOf).filter(Boolean);

  return head({ title, desc, rel, canonical: `/features/${f.slug}.html`, jsonld }) + `
<main id="rm-main">

<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', '../index.html'], ['Features', 'index.html'], [f.name]])}
<div class="rm-hero__grid">
<div>
  <span class="rm-eyebrow"><i class="fa-solid ${g.icon}"></i> ${esc(g.name)}</span>
  <h1 class="rm-h1">${esc(f.name)}</h1>
  <p class="rm-lead">${esc(f.tagline)}</p>
  <div class="rm-hero__cta">
    <a class="rm-btn rm-btn--primary" href="${wa(`Hello! I would like to know more about "${f.name}".`)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Request a demo</a>
    <a class="rm-btn rm-btn--ghost" href="#rm-how"><i class="fa-solid fa-list-check"></i> How it works</a>
  </div>
  <div class="rm-stats">
    ${f.outcomes.map(o => `<div class="rm-stat"><div class="rm-stat__n">${esc(o.metric)}</div><div class="rm-stat__l">${esc(o.label)}</div></div>`).join('')}
  </div>
</div>
<div class="rm-reveal">
  <div class="rm-demo">
    <div class="rm-demo__bar">
      <span class="rm-demo__dots"><span></span><span></span><span></span></span>
      ${esc(f.name)}
      <span class="rm-demo__live">LIVE DEMO</span>
    </div>
    <div class="rm-demo__body" data-demo="${esc(f.demo.type)}"></div>
    <div class="rm-demo__note"><i class="fa-solid fa-hand-pointer"></i> Try it — the data is sample, but the flow is exactly the real one.</div>
  </div>
</div>
</div></div></section>

<section class="rm-section"><div class="rm-wrap">
<div class="rm-ps">
  <div class="rm-ps__card rm-ps__card--p rm-reveal">
    <span class="rm-ps__tag"><i class="fa-solid fa-circle-exclamation"></i> Problem</span>
    <h3>${esc(f.problem.title)}</h3>
    <p>${esc(f.problem.body)}</p>
    <ul class="rm-ps__list">
      ${f.problem.bullets.map(b => `<li><i class="fa-solid fa-xmark"></i><span>${esc(b)}</span></li>`).join('')}
    </ul>
  </div>
  <div class="rm-ps__card rm-ps__card--s rm-reveal">
    <span class="rm-ps__tag"><i class="fa-solid fa-circle-check"></i> Solution</span>
    <h3>${esc(f.solution.title)}</h3>
    <p>${esc(f.solution.body)}</p>
    <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:8px">
      ${personaList.map(p => `<span class="rm-badge rm-badge--olive"><i class="fa-solid ${p.icon}"></i>${esc(p.name)}</span>`).join('')}
    </div>
  </div>
</div>
</div></section>

<section class="rm-section rm-section--cream" id="rm-how"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:38px">
  <span class="rm-eyebrow"><i class="fa-solid fa-route"></i> How it works</span>
  <h2 class="rm-h2" style="margin-top:12px">${f.steps.length} step, bas</h2>
</div>
<div class="rm-steps rm-steps--${f.steps.length === 3 ? '3' : '4'}">
  ${f.steps.map(s => `<div class="rm-step rm-reveal"><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p></div>`).join('')}
</div>
</div></section>

<section class="rm-section"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:38px">
  <span class="rm-eyebrow"><i class="fa-solid fa-grip"></i> What is included</span>
  <h2 class="rm-h2" style="margin-top:12px">${f.capabilities.length} cheezein jo aapko milti hain</h2>
</div>
<div class="rm-caps">
  ${f.capabilities.map(c => `<div class="rm-cap rm-reveal">
    <span class="rm-cap__i"><i class="fa-solid ${c.icon}"></i></span>
    <div><h4>${esc(c.title)}</h4><p>${esc(c.body)}</p></div></div>`).join('')}
</div>
</div></section>

${personaList.length ? `<section class="rm-section rm-section--cream"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:34px">
  <span class="rm-eyebrow"><i class="fa-solid fa-users"></i> Kiske liye</span>
  <h2 class="rm-h2" style="margin-top:12px">Who this is for</h2>
</div>
<div class="rm-grid rm-grid--${Math.min(personaList.length, 3)}">
  ${personaList.map(p => `<div class="rm-card rm-card--hover rm-reveal">
    <div class="rm-card__icon"><i class="fa-solid ${p.icon}"></i></div>
    <h3 class="rm-h4">${esc(p.name)}</h3>
    <p style="font-style:italic;color:var(--rm-maroon-800);font-size:.86rem;margin-bottom:9px">&ldquo;${esc(p.pain)}&rdquo;</p>
    <p>${esc(p.blurb)}</p></div>`).join('')}
</div>
</div></section>` : ''}

${faqBlock(f.faqs)}

${related.length ? `<section class="rm-section"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:34px">
  <span class="rm-eyebrow"><i class="fa-solid fa-link"></i> Iske saath</span>
  <h2 class="rm-h2" style="margin-top:12px">Ye features isko poora karte hain</h2>
</div>
<div class="rm-related">
  ${related.map(r => `<a class="rm-fcard rm-reveal" href="${r.slug}.html">
    <div class="rm-fcard__top"><span class="rm-fcard__i"><i class="${icon(r)}"></i></span>
    <h3>${esc(r.name)}</h3></div>
    <p>${esc(r.tagline)}</p>
    <span class="rm-fcard__more">Dekhein <i class="fa-solid fa-arrow-right"></i></span></a>`).join('')}
</div>
</div></section>` : ''}

${ctaBlock(`Want to switch on ${f.name}?`, `Message the team or ask Mitraa — ten minutes is enough to tell whether this fits your business.`)}

</main>
` + tail(rel);
}

/* ------------------------------------------------------------------ */
/* FEATURES INDEX                                                      */
/* ------------------------------------------------------------------ */
function featuresIndex() {
  const rel = '../';
  return head({
    title: `Saare ${FEATURES.length} Features — ${BRAND.name}`,
    desc: `Rental brokers, PG owners, landlords, resale dealers aur tenants ke liye ${FEATURES.length} features — verification se lekar WhatsApp automation tak.`,
    rel, canonical: '/features/index.html'
  }) + `
<main id="rm-main">
<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', '../index.html'], ['Features']])}
<div class="rm-center" style="max-width:720px;margin:0 auto">
  <span class="rm-eyebrow"><i class="fa-solid fa-grip"></i> Poora feature list</span>
  <h1 class="rm-h1" style="margin:14px 0 16px">${FEATURES.length} features, ${GROUPS.length} hisso me</h1>
  <p class="rm-lead">Every feature has its own page — the problem it addresses, how it solves it, and a live demo you can try right now.</p>
</div>
</div></section>

<section class="rm-section rm-section--tight"><div class="rm-wrap">
<div class="rm-groupbar" id="rmGroupBar">
  <button class="rm-chip is-on" data-g="all">Sab (${FEATURES.length})</button>
  ${GROUPS.map(g => `<button class="rm-chip" data-g="${g.slug}"><i class="fa-solid ${g.icon}"></i> ${esc(g.name)} (${FEATURES.filter(f => f.group === g.slug).length})</button>`).join('')}
</div>
</div></section>

${GROUPS.map(g => `<section class="rm-section rm-section--tight rm-gsec" data-g="${g.slug}"><div class="rm-wrap">
<div style="display:flex;align-items:center;gap:14px;margin-bottom:24px">
  <span class="rm-card__icon" style="margin:0"><i class="fa-solid ${g.icon}"></i></span>
  <div><h2 class="rm-h3">${esc(g.name)}</h2><p class="rm-muted">${esc(g.blurb)}</p></div>
</div>
<div class="rm-grid rm-grid--3">
  ${FEATURES.filter(f => f.group === g.slug).map(f => `<a class="rm-fcard rm-reveal" href="${f.slug}.html">
    <div class="rm-fcard__top"><span class="rm-fcard__i"><i class="${icon(f)}"></i></span><h3>${esc(f.name)}</h3></div>
    <p>${esc(f.tagline)}</p>
    <span class="rm-fcard__more">Poora page dekhein <i class="fa-solid fa-arrow-right"></i></span></a>`).join('')}
</div>
</div></section>`).join('')}

${ctaBlock('Not sure which feature you need?', 'Describe the problem in your own words. Mitraa will tell you which feature solves it, or connect you to a human.')}
</main>
<script>
(function(){
  var bar=document.getElementById('rmGroupBar');
  if(!bar)return;
  bar.addEventListener('click',function(e){
    var b=e.target.closest('[data-g]'); if(!b)return;
    bar.querySelectorAll('.rm-chip').forEach(function(x){x.classList.remove('is-on')});
    b.classList.add('is-on');
    var g=b.getAttribute('data-g');
    document.querySelectorAll('.rm-gsec').forEach(function(s){
      s.style.display=(g==='all'||s.getAttribute('data-g')===g)?'':'none';
    });
  });
})();
</script>
` + tail(rel);
}

/* ------------------------------------------------------------------ */
/* SOLUTIONS PAGE                                                      */
/* ------------------------------------------------------------------ */
function solutionsPage() {
  const rel = './';
  const total = PILLARS.reduce((a, p) => a + p.problems.length, 0);
  return head({
    title: `Solutions — har problem ka jawab | ${BRAND.name}`,
    desc: `${total} real problems in the property business and the solution to each — trust, money, life after the move, and scale.`,
    rel, canonical: '/solutions.html'
  }) + `
<main id="rm-main">
<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', 'index.html'], ['Solutions']])}
<div class="rm-center" style="max-width:760px;margin:0 auto">
  <span class="rm-eyebrow"><i class="fa-solid fa-lightbulb"></i> Problem &rarr; Solution</span>
  <h1 class="rm-h1" style="margin:14px 0 16px">${total} problems every property business runs into</h1>
  <p class="rm-lead">Each problem next to its solution, and the feature that delivers it. No jargon — just what actually happens.</p>
</div>
<div class="rm-stats" style="max-width:700px;margin:34px auto 0;grid-template-columns:repeat(4,1fr)">
  ${PILLARS.map(p => `<div class="rm-stat rm-center"><div class="rm-stat__n">${p.problems.length}</div><div class="rm-stat__l">${esc(p.name)}</div></div>`).join('')}
</div>
</div></section>

<div class="rm-wrap">
<nav class="rm-pillarnav" id="rmPillarNav" aria-label="Solution sections">
  ${PILLARS.map((p, i) => `<a href="#${p.slug}" class="${i === 0 ? 'is-active' : ''}"><i class="fa-solid ${p.icon}"></i> ${esc(p.name)}</a>`).join('')}
</nav>
</div>

${PILLARS.map(p => `<section class="rm-section rm-section--tight" id="${p.slug}"><div class="rm-wrap">
<div style="margin-bottom:28px;max-width:760px">
  <span class="rm-eyebrow"><i class="fa-solid ${p.icon}"></i> ${esc(p.name)}</span>
  <h2 class="rm-h2" style="margin:12px 0 12px">${esc(p.headline)}</h2>
  <p class="rm-lead">${esc(p.summary)}</p>
</div>
${p.problems.map(pr => `<div class="rm-solve rm-reveal">
  <div class="rm-solve__p">
    <span class="rm-solve__tag"><i class="fa-solid fa-circle-exclamation"></i> Problem</span>
    <h4>${esc(pr.p)}</h4>
    <p>${esc(pr.why)}</p>
  </div>
  <div class="rm-solve__arrow"><i class="fa-solid fa-arrow-right"></i></div>
  <div class="rm-solve__s">
    <span class="rm-solve__tag"><i class="fa-solid fa-circle-check"></i> Solution</span>
    <p style="color:var(--rm-char-900);font-weight:600;font-size:.9rem;margin-bottom:4px">${esc(pr.s)}</p>
    <div class="rm-solve__fix">
      ${pr.fix.map(fs => { const ft = featureOf(fs); return ft ? `<a href="features/${ft.slug}.html"><i class="${icon(ft)}"></i>${esc(ft.name)}</a>` : ''; }).join('')}
    </div>
  </div>
</div>`).join('')}
</div></section>`).join('')}

${ctaBlock('Your problem is not on this list?', 'Describe it in your own words and we will build that flow for your business.')}
</main>
<script>
(function(){
  var links=[].slice.call(document.querySelectorAll('#rmPillarNav a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
  if(!secs.length)return;
  function sync(){
    var y=window.scrollY+160,cur=0;
    secs.forEach(function(s,i){if(s.offsetTop<=y)cur=i});
    links.forEach(function(a,i){a.classList.toggle('is-active',i===cur)});
  }
  window.addEventListener('scroll',sync,{passive:true});sync();
})();
</script>
` + tail(rel);
}

/* ------------------------------------------------------------------ */
/* PRICING PAGE                                                        */
/* ------------------------------------------------------------------ */
const PLANS = [
  {
    name: 'Starter', price: 1199, tag: 'Just getting started',
    bullets: ['1 property', 'Unlimited tenants on it', 'Monthly billing and rent tracking',
      'Automated reminders — 10 a day', 'PDF invoices and receipt sharing', 'Core dashboard'],
    missing: ['Spreadsheet export', 'Multi-owner payouts', 'Team logins']
  },
  {
    name: 'Basic', price: 2399, tag: 'Most popular', popular: true,
    bullets: ['3 properties', 'Everything in Starter', 'Unlimited automated reminders', 'Spreadsheet export',
      'Expense tracker with receipts', 'Electricity billing with meter photos', 'Tenant self-service portal'],
    missing: ['Multi-owner payouts', 'Team logins']
  },
  {
    name: 'Pro', price: 4799, tag: 'Co-living and multi-property',
    bullets: ['10 properties', 'Everything in Basic', 'Floor, room and bed management', 'Multi-owner split and payouts',
      'Maintenance desk and trades directory', 'Price and vacancy intelligence', 'n8n automation flows'],
    missing: ['Team logins']
  },
  {
    name: 'Business', price: 8999, tag: 'For agencies',
    bullets: ['Unlimited properties', 'Everything in Pro', 'Team logins, one per agent', 'Agent CRM and commission ledger',
      'Resale, land and sale listings', 'Resell owner subscriptions and promotion', 'Priority support'],
    missing: []
  }
];

/* Prices are set and billed in INR. Other currencies are shown as an
   approximate guide only, using the clearly-labelled rates in BRAND.fxApprox
   — edit those when you set real regional pricing. Nothing here converts at a
   live rate, because a stale rate presented as fact is worse than none. */
function priceIn(amountInr, cur) {
  const fx = (BRAND.fxApprox || {})[cur.code];
  if (!fx || cur.code === 'INR') return cur.symbol + amountInr.toLocaleString('en-IN');
  const v = Math.round(amountInr * fx);
  return cur.symbol + v.toLocaleString(cur.locale || 'en-US');
}

function currencyNote() {
  const others = (BRAND.currencies || []).filter(c => c.code !== 'INR');
  if (!others.length) return '';
  return `<p class="rm-tiny rm-center" style="margin-top:18px;color:var(--rm-stone-500)">
    Billed in INR. Approximate equivalents: ` +
    others.map(c => `<strong>${esc(c.code)}</strong> ${esc(priceIn(PLANS[1].price, c))}`).join(' &middot; ') +
    ` for the Basic plan. These are a guide, not a quote.</p>`;
}

function pricingPage() {
  const rel = './';
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'Product', name: BRAND.name,
    description: BRAND.tagline,
    offers: PLANS.map(p => ({
      '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'INR',
      url: `${BRAND.domain}/pricing.html`
    }))
  };
  return head({
    title: `Pricing & Plans — ${BRAND.name}`,
    desc: 'All plans run for one year, from Starter to Business — scaled by properties, reminders and export.',
    rel, canonical: '/pricing.html', jsonld
  }) + `
<main id="rm-main">
<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', 'index.html'], ['Pricing']])}
<div class="rm-center" style="max-width:700px;margin:0 auto">
  <span class="rm-eyebrow"><i class="fa-solid fa-tag"></i> Pricing</span>
  <h1 class="rm-h1" style="margin:14px 0 16px">Clear pricing, nothing hidden</h1>
  <p class="rm-lead">Every plan runs for <strong>one year</strong>. You get exactly what the plan lists — and what it does not include is listed just as plainly.</p>
</div>
</div></section>

<section class="rm-section rm-section--tight"><div class="rm-wrap">
<div class="rm-grid rm-grid--4">
${PLANS.map(p => `<div class="rm-card rm-reveal" style="${p.popular ? 'border:2px solid var(--rm-terra-700);position:relative' : ''};display:flex;flex-direction:column">
  ${p.popular ? '<span class="rm-badge rm-badge--terra" style="position:absolute;top:-12px;left:50%;transform:translateX(-50%)">Most popular</span>' : ''}
  <h3 class="rm-h3">${esc(p.name)}</h3>
  <p class="rm-tiny" style="margin-bottom:14px">${esc(p.tag)}</p>
  <div style="margin-bottom:18px">
    <span style="font-family:var(--rm-serif);font-size:2rem;font-weight:800;color:var(--rm-terra-700)">₹${p.price.toLocaleString('en-IN')}</span>
    <span class="rm-muted"> / year</span>
  </div>
  <ul style="display:grid;gap:9px;margin-bottom:18px">
    ${p.bullets.map(b => `<li style="display:flex;gap:9px;font-size:.85rem;color:var(--rm-stone-700);line-height:1.5"><i class="fa-solid fa-check" style="color:var(--rm-olive-700);margin-top:4px;font-size:.75rem"></i><span>${esc(b)}</span></li>`).join('')}
    ${p.missing.map(b => `<li style="display:flex;gap:9px;font-size:.85rem;color:var(--rm-stone-400);line-height:1.5"><i class="fa-solid fa-xmark" style="margin-top:4px;font-size:.75rem"></i><span>${esc(b)}</span></li>`).join('')}
  </ul>
  <a class="rm-btn ${p.popular ? 'rm-btn--primary' : 'rm-btn--ghost'} rm-btn--block" style="margin-top:auto" href="${wa(`Hello! I am interested in the ${p.name} plan.`)}" target="_blank" rel="noopener">Choose ${esc(p.name)}</a>
</div>`).join('')}
</div>
${currencyNote()}
</div></section>

<section class="rm-section rm-section--cream"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:34px">
  <span class="rm-eyebrow"><i class="fa-solid fa-coins"></i> Add-ons</span>
  <h2 class="rm-h2" style="margin-top:12px">On top of a plan, when you need it</h2>
</div>
<div class="rm-grid rm-grid--2" style="max-width:800px;margin:0 auto">
  <div class="rm-card rm-reveal"><div class="rm-card__icon"><i class="fa-solid fa-crown"></i></div>
    <h3 class="rm-h4">Owner Subscription</h3>
    <p>The owner takes their own account and manages rent, bills and tenants themselves. Recurring income for you, control for them. Easiest to sell to owners who already found a tenant through you.</p></div>
  <div class="rm-card rm-reveal"><div class="rm-card__icon"><i class="fa-solid fa-rocket"></i></div>
    <h3 class="rm-h4">Listing Promotion</h3>
    <p>Seven days of top placement for an empty property. Typically around three times the views — but this buys placement, not a guaranteed result.</p></div>
</div>
</div></section>

${faqBlock([
  { q: 'How long does a plan run?', a: 'All plans run for one year. There is no monthly option — the annual price is deliberately the better deal.' },
  { q: 'Can I upgrade mid-year?', a: 'Yes. The unused balance is credited and you pay only the difference.' },
  { q: 'Does the platform collect rent?', a: 'No. The platform raises the bill, sends the reminder and records the payment. The money goes directly to your own account — the platform is never in the middle, and it does not verify bank transactions.' },
  { q: 'Does messaging automation cost extra?', a: 'Self-hosting n8n is free. The business messaging API is billed by your provider based on message volume. The platform takes no margin on it.' },
  { q: 'Can I export my data if I leave?', a: 'Yes. From the Basic plan upwards everything exports to a spreadsheet. Your data is yours.' },
  { q: 'Is there a trial?', a: 'A 20-minute live walkthrough on your own data, free. Decide on a plan after that, not before.' }
])}

${ctaBlock('Which plan is right for you?', 'Tell us how many properties you have and what the problem is. We will say plainly whether Starter is enough or you need Pro. We will not try to sell you up.')}
</main>
` + tail(rel);
}

module.exports = { featurePage, featuresIndex, solutionsPage, pricingPage, PLANS, esc };
