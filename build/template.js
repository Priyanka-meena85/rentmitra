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
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,700;9..144,800&family=Outfit:wght@300;400;600;700;800&display=swap" rel="stylesheet">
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
<a class="rm-btn rm-btn--wa" href="${wa('Namaste ' + BRAND.agentName + '! Mujhe demo dekhna hai.')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp par demo lein</a>
<button class="rm-btn rm-btn--ghost" onclick="RM.openAssistant()"><i class="fa-solid fa-comments"></i> Mitraa se poochhein</button>
<a class="rm-btn rm-btn--ghost" href="tel:${BRAND.phone}"><i class="fa-solid fa-phone"></i> ${esc(BRAND.phoneDisplay)}</a>
</div></div></div></section>`;
}

function faqBlock(faqs) {
  if (!faqs || !faqs.length) return '';
  return `<section class="rm-section rm-section--cream"><div class="rm-wrap-sm">
<div class="rm-center" style="margin-bottom:34px">
<span class="rm-eyebrow"><i class="fa-solid fa-circle-question"></i> Aksar poochhe jaane wale sawaal</span>
<h2 class="rm-h2" style="margin-top:12px">Jo aap poochhna chahte the</h2></div>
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
    <a class="rm-btn rm-btn--primary" href="${wa(`Namaste! Mujhe "${f.name}" ke baare me jaanna hai.`)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Demo maangein</a>
    <a class="rm-btn rm-btn--ghost" href="#rm-how"><i class="fa-solid fa-list-check"></i> Kaise kaam karta hai</a>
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
    <div class="rm-demo__note"><i class="fa-solid fa-hand-pointer"></i> Chalakar dekhiye — ye sample data hai, par flow bilkul asli hai.</div>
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
  <span class="rm-eyebrow"><i class="fa-solid fa-route"></i> Kaise kaam karta hai</span>
  <h2 class="rm-h2" style="margin-top:12px">${f.steps.length} step, bas</h2>
</div>
<div class="rm-steps rm-steps--${f.steps.length === 3 ? '3' : '4'}">
  ${f.steps.map(s => `<div class="rm-step rm-reveal"><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p></div>`).join('')}
</div>
</div></section>

<section class="rm-section"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:38px">
  <span class="rm-eyebrow"><i class="fa-solid fa-grip"></i> Isme kya-kya hai</span>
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
  <h2 class="rm-h2" style="margin-top:12px">Ye feature inke kaam ka hai</h2>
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

${ctaBlock(`${f.name} chalu karna hai?`, `${BRAND.agentName} ko WhatsApp karein ya Mitraa se poochhein — 10 minute me pata chal jaayega ki ye aapke business me fit hota hai ya nahi.`)}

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
  <p class="rm-lead">Har feature ka apna page hai — problem kya thi, solution kya hai, aur ek live demo jo aap abhi chalakar dekh sakte ho.</p>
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

${ctaBlock('Kaunsa feature aapke kaam ka hai?', 'Apni dikkat bataiye — Mitraa bata dega ki kaunsa feature usko theek karta hai, ya seedha ' + BRAND.agentName + ' se baat karwa dega.')}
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
    desc: `Property business ki ${total} asli dikkatein aur har ek ka solution — trust, paisa, shift ke baad aur scale.`,
    rel, canonical: '/solutions.html'
  }) + `
<main id="rm-main">
<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', 'index.html'], ['Solutions']])}
<div class="rm-center" style="max-width:760px;margin:0 auto">
  <span class="rm-eyebrow"><i class="fa-solid fa-lightbulb"></i> Problem &rarr; Solution</span>
  <h1 class="rm-h1" style="margin:14px 0 16px">${total} dikkatein jo har property wale ko aati hain</h1>
  <p class="rm-lead">Har problem ke saamne uska solution, aur us solution ko chalane wala feature. Koi jargon nahi — jo sach me hota hai wahi likha hai.</p>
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

${ctaBlock('Aapki problem is list me nahi hai?', 'Koi baat nahi. Apne shabdon me bataiye — hum woh flow aapke business ke liye bana denge.')}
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
    name: 'Starter', price: 1199, tag: 'Naya shuru kar rahe ho',
    bullets: ['1 property', 'Unlimited tenants us property me', 'Monthly billing + rent tracking',
      'WhatsApp reminders — 10/din', 'PDF invoice aur receipt share', 'Core dashboard'],
    missing: ['Excel export', 'Multi-owner payouts', 'Team logins']
  },
  {
    name: 'Basic', price: 2399, tag: 'Sabse zyada liya jaata hai', popular: true,
    bullets: ['3 properties', 'Sab Starter wala', 'WhatsApp reminders — unlimited', 'Excel export',
      'Expense tracker + receipts', 'Electricity billing with photo', 'Tenant self-service portal'],
    missing: ['Multi-owner payouts', 'Team logins']
  },
  {
    name: 'Pro', price: 4799, tag: 'PG aur multi-property ke liye',
    bullets: ['10 properties', 'Sab Basic wala', 'PG floor/room/bed management', 'Multi-owner split & payouts',
      'Maintenance desk + mistri directory', 'Price & vacancy intelligence', 'n8n WhatsApp automation flows'],
    missing: ['Team logins']
  },
  {
    name: 'Business', price: 8999, tag: 'Brokerage firms ke liye',
    bullets: ['Unlimited properties', 'Sab Pro wala', 'Team logins — har agent ka apna', 'Broker CRM + commission ledger',
      'Resale, plots aur sale listings', 'Owner subscriptions aur listing boost bechein', 'Priority support'],
    missing: []
  }
];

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
    desc: 'Saare plans 1 saal ke. Starter ₹1,199 se Business ₹8,999 tak — properties, reminders aur export plan ke hisaab se.',
    rel, canonical: '/pricing.html', jsonld
  }) + `
<main id="rm-main">
<section class="rm-hero"><div class="rm-wrap">
${crumbs([['Home', 'index.html'], ['Pricing']])}
<div class="rm-center" style="max-width:700px;margin:0 auto">
  <span class="rm-eyebrow"><i class="fa-solid fa-tag"></i> Pricing</span>
  <h1 class="rm-h1" style="margin:14px 0 16px">Saaf pricing, chhupa hua kuch nahi</h1>
  <p class="rm-lead">Saare plans <strong>1 saal</strong> ke hain. Jo plan me likha hai wahi milta hai — aur jo nahi milta woh bhi saaf likha hai.</p>
</div>
</div></section>

<section class="rm-section rm-section--tight"><div class="rm-wrap">
<div class="rm-grid rm-grid--4">
${PLANS.map(p => `<div class="rm-card rm-reveal" style="${p.popular ? 'border:2px solid var(--rm-terra-700);position:relative' : ''};display:flex;flex-direction:column">
  ${p.popular ? '<span class="rm-badge rm-badge--terra" style="position:absolute;top:-12px;left:50%;transform:translateX(-50%)">Sabse popular</span>' : ''}
  <h3 class="rm-h3">${esc(p.name)}</h3>
  <p class="rm-tiny" style="margin-bottom:14px">${esc(p.tag)}</p>
  <div style="margin-bottom:18px">
    <span style="font-family:var(--rm-serif);font-size:2rem;font-weight:800;color:var(--rm-terra-700)">₹${p.price.toLocaleString('en-IN')}</span>
    <span class="rm-muted"> / saal</span>
  </div>
  <ul style="display:grid;gap:9px;margin-bottom:18px">
    ${p.bullets.map(b => `<li style="display:flex;gap:9px;font-size:.85rem;color:var(--rm-stone-700);line-height:1.5"><i class="fa-solid fa-check" style="color:var(--rm-olive-700);margin-top:4px;font-size:.75rem"></i><span>${esc(b)}</span></li>`).join('')}
    ${p.missing.map(b => `<li style="display:flex;gap:9px;font-size:.85rem;color:var(--rm-stone-400);line-height:1.5"><i class="fa-solid fa-xmark" style="margin-top:4px;font-size:.75rem"></i><span>${esc(b)}</span></li>`).join('')}
  </ul>
  <a class="rm-btn ${p.popular ? 'rm-btn--primary' : 'rm-btn--ghost'} rm-btn--block" style="margin-top:auto" href="${wa(`Namaste! Mujhe ${p.name} plan chahiye.`)}" target="_blank" rel="noopener">${esc(p.name)} lein</a>
</div>`).join('')}
</div>
</div></section>

<section class="rm-section rm-section--cream"><div class="rm-wrap">
<div class="rm-center" style="margin-bottom:34px">
  <span class="rm-eyebrow"><i class="fa-solid fa-coins"></i> Add-ons</span>
  <h2 class="rm-h2" style="margin-top:12px">Plan ke upar, jab zarurat ho</h2>
</div>
<div class="rm-grid rm-grid--2" style="max-width:800px;margin:0 auto">
  <div class="rm-card rm-reveal"><div class="rm-card__icon"><i class="fa-solid fa-crown"></i></div>
    <h3 class="rm-h4">Owner Subscription — ₹599/saal</h3>
    <p>Owner apna account leta hai aur khud apne flats ka rent, bill aur tenant manage karta hai. Aapke liye recurring income, uske liye control.</p></div>
  <div class="rm-card rm-reveal"><div class="rm-card__icon"><i class="fa-solid fa-rocket"></i></div>
    <h3 class="rm-h4">Listing Boost — ₹499 / 7 din</h3>
    <p>Khali flat ko 7 din top placement. Average 3x zyada views milte hain — par ye placement hai, result ki guarantee nahi.</p></div>
</div>
</div></section>

${faqBlock([
  { q: 'Plan ki validity kitni hai?', a: 'Saare plans 1 saal ke hain. Monthly option abhi nahi hai — saal bhar ka lena hi sasta padta hai.' },
  { q: 'Beech saal me upgrade kar sakte hain?', a: 'Haan. Bacha hua amount adjust ho jaata hai, sirf difference dena hota hai.' },
  { q: 'Kya platform rent collect karta hai?', a: 'Nahi. Platform bill banata hai, reminder bhejta hai aur payment record karta hai. Paisa seedha aapke UPI/bank me aata hai — platform beech me nahi hota, aur bank transaction verify nahi karta.' },
  { q: 'WhatsApp automation ke liye extra kharcha?', a: 'n8n self-host karo to free. WhatsApp Business API ka kharcha Meta/BSP ka apna hota hai, jo aapke message volume pe depend karta hai. Platform uspe koi margin nahi leta.' },
  { q: 'Data export kar sakte hain agar chhodna ho?', a: 'Haan. Basic plan se upar poora data Excel me export hota hai. Aapka data aapka hai.' },
  { q: 'Trial milta hai?', a: BRAND.agentName + ' ke saath 20 minute ka live walkthrough free hai — apne hi data pe. Uske baad hi plan lein.' }
])}

${ctaBlock('Kaunsa plan aapke liye sahi hai?', 'Bataiye kitni properties hain aur kya problem hai — hum seedha bata denge ki Starter kaafi hai ya Pro chahiye. Upar bechne ki koshish nahi karenge.')}
</main>
` + tail(rel);
}

module.exports = { featurePage, featuresIndex, solutionsPage, pricingPage, PLANS, esc };
