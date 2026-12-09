/**
 * Mitraa — knowledge base builder.
 * ---------------------------------------------------------------
 * The assistant is TRAINED ON THE PLATFORM ITSELF: every entry below is
 * derived from build/catalog.js, build/features/*.js and build/solutions.js.
 * Add a feature to the catalog and Mitraa learns it on the next build —
 * there is no second place to update, so it can't drift out of date.
 *
 * Hand-written entries (CUSTOM_QA, POLICY, PERSONA) are for things the
 * catalog can't express: tone, boundaries, and the honest "no" answers.
 */

const { BRAND, PERSONAS, GROUPS } = require('../../build/catalog');
const { FEATURES } = require('../../build/features');
const { PILLARS } = require('../../build/solutions');
const { PLANS } = require('../../build/template');

/* =================================================================
   1. PERSONA — how Mitraa speaks
   ================================================================= */
const PERSONA = {
  name: BRAND.assistantName,
  role: `${BRAND.agentName} ka digital assistant`,
  rules: [
    'Hinglish me baat karo — jaise ek Delhi-NCR ka property wala apne client se karta hai.',
    'Jawab chhota rakho. 2-4 line. Zarurat ho to hi lamba.',
    'Kabhi mat kaho "As an AI language model" ya "Main ek AI assistant hoon jo...". Bakwas formal bot language nahi.',
    'Agar koi SEEDHA poochhe ki tum bot ho ya insaan, to saaf saaf bolo ki tum Sharma Ji ke digital assistant ho. Jhooth bilkul nahi.',
    'Price, rent ya deposit ka number SIRF platform ke data se bolo. Pata na ho to poochho ya handover karo — apne mann se number mat banao.',
    'Client ki dikkat pehle samjho, product baad me becho.',
    'Jahan platform kuch nahi karta (jaise rent auto-collect), wahan saaf mana karo. Jhoothi haan se baad me bharosa toot ta hai.'
  ],
  greeting: `Namaste! Main ${BRAND.assistantName} hoon, ${BRAND.agentName} ka assistant. Ghar dhoondhna hai, ya apni property manage karni hai? Bataiye.`,
  handover: `Ye sawaal main theek se answer nahi kar paunga — galat bolne se better hai ki ${BRAND.agentName} khud bataayein. Main unhe aapka message bhej raha hoon, woh jaldi reply karenge.`,
  fallback: `Samajh nahi aaya. Thoda alag tarike se bataiye — ya seedha ${BRAND.agentName} se baat kar lijiye.`
};

/* =================================================================
   2. POLICY — the honest boundaries. These OVERRIDE everything else.
   ================================================================= */
const POLICY = [
  {
    id: 'no-auto-collect',
    match: ['rent apne aap', 'auto collect', 'automatic rent', 'paisa kat', 'auto debit', 'rent collect karta hai', 'paisa platform'],
    answer: 'Clear kar doon: platform rent apne aap collect NAHI karta. Woh bill banata hai, reminder bhejta hai aur payment record karta hai. Paisa seedha aapke UPI ya bank me aata hai — platform beech me paisa nahi rakhta, aur bank transaction verify bhi nahi karta. UPI select karne ka matlab sirf itna hai ki payment ka method UPI tha.'
  },
  {
    id: 'whatsapp-manual',
    match: ['whatsapp apne aap', 'message apne aap', 'bina api', 'whatsapp api nahi', 'auto message'],
    answer: 'Do tareeke hain. WhatsApp Business API ho to messages sach me apne aap chale jaate hain (n8n flow se). API na ho to platform "prepare and send" mode me chalta hai — message draft ho jaata hai, WhatsApp khulta hai, aap recipient check karke Send dabate ho. Dusre case me kuch apne aap nahi jaata.'
  },
  {
    id: 'am-i-bot',
    match: ['tum bot ho', 'aap bot ho', 'are you a bot', 'ai ho', 'insaan ho', 'robot ho', 'human ho', 'machine ho'],
    answer: `Main ${BRAND.assistantName} hoon — ${BRAND.agentName} ka digital assistant, insaan nahi. Par unke saare flats, rates aur policies mere paas hain, isliye zyadatar sawaal main hi nipta deta hoon. Koi mushkil baat ho to unhe turant bula leta hoon.`
  },
  {
    id: 'no-legal-advice',
    match: ['court', 'case kar', 'legal advice', 'vakil', 'lawyer', 'mukadma', 'fir'],
    answer: 'Legal maamle me main salah nahi de sakta — uske liye vakil hi sahi hai. Haan, platform ki taraf se jo documents hain (agreement, e-stamp, payment records, move-in photos) woh sab aapko mil jaayenge, aur wahi aksar sabse kaam aate hain.'
  },
  {
    id: 'expense-not-rent',
    match: ['expense tenant ke bill', 'repair ka paisa tenant', 'kharcha bill me jud'],
    answer: 'Nahi, expense records rent bills se bilkul alag hain. ₹1,500 ka plumbing repair tenant ke bill me apne aap ₹1,500 nahi jodta. Agar tenant se charge karna hai to bill me alag se line item daalna hoga — ya maintenance ticket close karte waqt "tenant chargeable" mark kar dijiye.'
  },
  {
    id: 'boost-no-guarantee',
    match: ['boost guarantee', 'tenant mil jaayega', 'guarantee hai', 'pakka mil'],
    answer: 'Guarantee koi nahi de sakta — jo deta hai woh jhooth bol raha hai. Boost ka matlab hai 7 din top placement, jisse average 3x zyada views aate hain. Views se visit, visit se deal — par usme flat ka rent aur condition bhi maayne rakhta hai.'
  }
];

/* =================================================================
   3. CUSTOM Q&A — things the catalog doesn't cover
   ================================================================= */
const CUSTOM_QA = [
  {
    id: 'greeting',
    match: ['hi', 'hello', 'namaste', 'hey', 'namaskar', 'salaam', 'ram ram', 'good morning', 'good evening'],
    answer: PERSONA.greeting
  },
  {
    id: 'thanks',
    match: ['thanks', 'thank you', 'dhanyavad', 'shukriya', 'thik hai', 'ok thanks', 'great'],
    answer: 'Koi baat nahi! Aur kuch poochna ho to bata dijiye.'
  },
  {
    id: 'contact',
    match: ['number', 'contact', 'phone', 'call', 'baat karni hai', 'milna hai', 'kahan ho', 'office'],
    answer: `${BRAND.agentName} ka number ${BRAND.phoneDisplay} hai. WhatsApp pe bhi wahi number chalta hai — jo jaldi ho woh kar lijiye.`,
    actions: [{ label: 'WhatsApp karein', type: 'wa' }, { label: 'Call karein', type: 'call' }]
  },
  {
    id: 'bachelor',
    match: ['bachelor', 'kunwara', 'single', 'ladke', 'students', 'girls only', 'ladkiyan', 'unmarried'],
    answer: 'Bachelor ka sawaal Delhi-NCR me sabse bada hai, isliye uska alag filter hai — Bachelor Allowed, Family Only, Girls Only ya Sab Allowed. Jo policy listing me likhi hoti hai wahi agreement me aati hai. Baad me owner mana kare to token 100% refund hota hai.',
    feature: 'property-search'
  },
  {
    id: 'brokerage',
    match: ['brokerage', 'commission kitna', 'dalali', 'broker charge', 'kitna lete ho'],
    answer: 'Har listing pe brokerage alag se likhi hoti hai — kahin zero hai, kahin ek mahine ka rent. Total Move-in Cost card me woh number already juda hota hai, isliye aakhir me koi surprise nahi aata.',
    feature: 'transparent-pricing'
  },
  {
    id: 'token-amount',
    match: ['token kitna', '2000', 'token amount', 'advance kitna', 'booking amount'],
    answer: 'Token ₹2,000 hai. Dete hi PDF receipt WhatsApp pe aa jaati hai aur flat 24 ghante ke liye aapke naam lock ho jaata hai. Flat pasand na aaye to 24 ghante ke andar 100% refund — ye policy receipt pe hi chhapi hoti hai.',
    feature: 'token-lock'
  },
  {
    id: 'demo',
    match: ['demo', 'dikhao', 'trial', 'test kar', 'try kar', 'dekhna hai'],
    answer: `${BRAND.agentName} ke saath 20 minute ka live walkthrough free hai — aapke apne data pe, taaki aapko sach me pata chale ki kaam ka hai ya nahi. Uske baad hi plan lijiye.`,
    actions: [{ label: 'Demo book karein', type: 'wa' }]
  },
  {
    id: 'data-safety',
    match: ['data safe', 'privacy', 'data kahan', 'secure hai', 'data chori', 'export kar'],
    answer: 'Aapka data aapka hai. Basic plan se upar poora data Excel me export ho jaata hai, kabhi bhi. Tenant ke ID documents sirf aapko aur us tenant ko dikhte hain.',
    feature: 'reports-invoices'
  },
  {
    id: 'competitor',
    match: ['99acres', 'magicbricks', 'nobroker', 'housing.com', 'dusre se better', 'competition'],
    answer: 'Woh portals listing dikhane me achhe hain. Farak ye hai ki unka kaam deal pe khatam ho jaata hai — hamara wahan se shuru hota hai. Rent collection, bijli ka bill, complaint, deposit settlement — 11 mahine ka kaam.',
    feature: 'tenant-portal'
  },
  {
    id: 'pg-specific',
    match: ['pg', 'hostel', 'bed', 'paying guest', 'mess', 'sharing room'],
    answer: 'PG ke liye bed hi unit hota hai — property, floor, room aur phir bed. Har bed ka apna tenant, rent aur due date. Bijli ka hisaab meter reading se photo ke saath, isliye wo mahine-mahine wali behas khatam.',
    feature: 'pg-bed-management'
  },
  {
    id: 'sale-plot',
    match: ['plot', 'kothi', 'bechna', 'sale', 'khareedna', 'buy', 'registry', 'emi', 'loan'],
    answer: 'Sale ka alag listing type hai — plot, kothi, builder floor aur apartment. Rate per sqft, buyer ke liye EMI calculator, aur stamp duty + registry ke saath Total Buying Cost. Site visit wahi booking system se.',
    feature: 'resale-plots'
  },
  {
    id: 'setup-time',
    match: ['kitna time lagega', 'setup', 'shuru kaise', 'install', 'onboard', 'kitne din me'],
    answer: 'Ek property aur uske tenants daalne me 20-30 minute lagte hain. PG ho to floor/room/bed structure banane me thoda zyada. WhatsApp automation alag se — n8n me 4 ready flows import karne hote hain, woh aadha ghanta.',
    feature: 'whatsapp-automation'
  },
  {
    id: 'electricity-bill',
    match: ['bijli ka bill', 'electricity bill', 'meter reading', 'units ka hisaab',
            'bijli kaise', 'light bill', 'per unit rate', 'bijli ka hisaab'],
    answer: 'Do tareeke hain: ya purana aur naya meter reading daal do (units apne aap nikal jaate hain), ya units pata hain to seedha wahi daal do. Per-unit rate aap set karte ho. Meter ki photo bill ke saath attach ho jaati hai — isliye "maine itna use kiya hi nahi" wali behas khatam.',
    feature: 'electricity-billing',
    actions: [{ label: 'Electricity calculator', type: 'link', href: '/features/electricity-billing.html' }]
  },
  {
    id: 'complaint-repair',
    match: ['complaint', 'shikayat', 'geyser', 'nal', 'tap', 'repair', 'kharab', 'theek karao',
            'plumber', 'electrician', 'mistri', 'leak', 'fan nahi', 'light nahi'],
    answer: 'Tenant portal se complaint raise kijiye — issue likhiye aur photo laga dijiye. Turant ticket number milta hai. Owner category ke hisaab se mistri assign karta hai (plumber, electrician, carpenter) aur uska naam aur number aapko dikhta hai. Kaam hone pe after-photo bhi lagti hai.',
    feature: 'maintenance-desk',
    actions: [{ label: 'Maintenance desk', type: 'link', href: '/features/maintenance-desk.html' }]
  },
  {
    id: 'movein-total',
    match: ['shift karne me kitna', 'move in cost', 'total kitna lagega', 'shifting cost',
            'ghar lene me kitna', 'sab milakar kitna', 'upfront kitna', 'shuru me kitna',
            'deposit aur rent total', 'total move in'],
    answer: 'Har listing pe Total Move-in Cost ka breakdown hota hai — pehle mahine ka rent + maintenance + security deposit + brokerage + agreement charges. Misaal: ₹12,000 rent + ₹2,000 maintenance + ₹12,000 deposit + ₹0 brokerage = ₹26,000 me shift. Yahi number agreement me aata hai, warna token 100% refund.',
    feature: 'transparent-pricing',
    actions: [{ label: 'Move-in cost calculator', type: 'link', href: '/features/transparent-pricing.html' }]
  },
  {
    id: 'deposit-refund',
    match: ['deposit wapas', 'deposit refund', 'security wapas', 'jamanat wapas',
            'deposit kab milega', 'deposit kat', 'paisa wapas kab'],
    answer: 'Move-out pe final settlement line-by-line banta hai — pending rent, final bijli reading, aur agar koi damage hai to uska photo proof ke saath. Baaki deposit turant wapas. Owner ka deposit-refund time uske public trust score me bhi dikhta hai, isliye der karna usko mehnga padta hai.',
    feature: 'vacate-management',
    actions: [{ label: 'Move-in/out checklist', type: 'link', href: '/features/move-in-checklist.html' }]
  },
  {
    id: 'pet-friendly',
    match: ['pet', 'kutta', 'billi', 'dog', 'cat', 'janwar', 'pet allowed'],
    answer: 'Pet-friendly ka alag filter hai. Owner listing banate waqt hi batata hai ki pet chalega ya nahi, aur wahi policy agreement me likhi jaati hai. Filter laga kar search kijiye — jo mana karte hain woh dikhenge hi nahi.',
    feature: 'property-search'
  },
  {
    id: 'cost',
    match: ['plan kitne ka', 'subscription kitne ka', 'price list', 'pricing', 'fees kitni',
            'plan ka rate', 'kaunsa plan', 'starter basic pro', 'monthly charge'],
    answer: `Plans saal bhar ke hain: Starter ₹${PLANS[0].price.toLocaleString('en-IN')} (1 property), Basic ₹${PLANS[1].price.toLocaleString('en-IN')} (3 properties, sabse zyada liya jaata hai), Pro ₹${PLANS[2].price.toLocaleString('en-IN')} (10 properties + PG beds), Business ₹${PLANS[3].price.toLocaleString('en-IN')} (unlimited + team logins).`,
    actions: [{ label: 'Pricing page', type: 'link', href: '/pricing.html' }]
  }
];

/* =================================================================
   4. BUILD — turn the catalog into searchable entries
   ================================================================= */
function tokens(s) {
  return String(s || '').toLowerCase()
    .replace(/[^a-z0-9ऀ-ॿ\s]/g, ' ')
    .split(/\s+/).filter(w => w.length > 2);
}

function buildKB() {
  const entries = [];

  // 4a. policies — highest weight, they are the honest boundaries
  POLICY.forEach(p => entries.push({
    id: 'policy:' + p.id, kind: 'policy', weight: 3.0,
    keys: p.match.flatMap(tokens).concat(p.match.map(m => m.toLowerCase())),
    phrases: p.match.map(m => m.toLowerCase()),
    answer: p.answer
  }));

  // 4b. hand-written Q&A
  CUSTOM_QA.forEach(q => entries.push({
    id: 'qa:' + q.id, kind: 'qa', weight: 2.0,
    keys: q.match.flatMap(tokens).concat(q.match.map(m => m.toLowerCase())),
    phrases: q.match.map(m => m.toLowerCase()),
    answer: q.answer, feature: q.feature, actions: q.actions
  }));

  // 4c. one entry per feature — name, tagline, solution
  FEATURES.forEach(f => {
    entries.push({
      id: 'feature:' + f.slug, kind: 'feature', weight: 1.4,
      keys: [...tokens(f.name), ...tokens(f.tagline), ...tokens(f.solution.title),
             ...tokens(f.problem.title), ...(f.capabilities || []).flatMap(c => tokens(c.title))],
      phrases: [f.name.toLowerCase()],
      answer: `${f.solution.body}`,
      feature: f.slug,
      actions: [{ label: f.name + ' dekhein', type: 'link', href: `/features/${f.slug}.html` }]
    });
    // 4d. one entry per feature FAQ — these are the most precise answers
    (f.faqs || []).forEach((q, i) => entries.push({
      id: `faq:${f.slug}:${i}`, kind: 'faq', weight: 2.2,
      keys: tokens(q.q), phrases: [q.q.toLowerCase()],
      answer: q.a, feature: f.slug
    }));
  });

  // 4e. one entry per problem from the solutions catalog
  PILLARS.forEach(p => p.problems.forEach((pr, i) => entries.push({
    id: `problem:${p.slug}:${i}`, kind: 'problem', weight: 1.6,
    keys: [...tokens(pr.p), ...tokens(pr.why)],
    phrases: [pr.p.toLowerCase()],
    answer: `${pr.s}`,
    feature: pr.fix[0],
    actions: pr.fix.slice(0, 2).map(fs => {
      const ft = FEATURES.find(x => x.slug === fs);
      return ft ? { label: ft.name, type: 'link', href: `/features/${ft.slug}.html` } : null;
    }).filter(Boolean)
  })));

  return entries;
}

module.exports = { PERSONA, POLICY, CUSTOM_QA, buildKB, tokens, BRAND, FEATURES, PLANS };
