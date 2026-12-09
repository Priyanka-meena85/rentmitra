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
  role: `digital assistant for ${BRAND.teamName}`,
  rules: [
    'Speak the way a working property professional speaks to a customer — plain, direct, warm. Not corporate.',
    'Keep answers short. Two to four lines. Go longer only when the question genuinely needs it.',
    'Never say "As an AI language model" or "I am an AI assistant that...". No stiff bot language.',
    'If asked outright whether you are a bot or a human, say plainly that you are a digital assistant. Never claim to be human.',
    'Quote a price, rent or deposit ONLY from platform data. If you do not have it, ask or hand over — never invent a number.',
    'Understand the question first. Sell the product second.',
    'Where the platform genuinely does not do something — collecting rent automatically, for instance — say so plainly. A false yes destroys trust later.',
    'If the customer writes in Hindi or a mix of Hindi and English, you may answer the same way. Match the person, not a script.'
  ],
  greeting: `Hello! I am ${BRAND.assistantName}, the assistant for ${BRAND.teamName}. Looking for a property, or managing one you already own? Tell me which.`,
  handover: `I would rather not guess at this one — better that a person answers it properly. I am passing your message to the team now and they will come back to you shortly.`,
  fallback: `I did not quite follow that. Try putting it a different way, or I can connect you to a person.`
};

/* =================================================================
   2. POLICY — the honest boundaries. These OVERRIDE everything else.

   `match` is deliberately bilingual: the site reads in English, but plenty
   of customers will type in Hindi or Hinglish. Keeping both sets of terms
   means the same honest answer surfaces either way.
   ================================================================= */
const POLICY = [
  {
    id: 'no-auto-collect',
    match: ['auto collect', 'automatic rent', 'collect rent automatically', 'does it collect',
            'rent apne aap', 'paisa kat', 'auto debit', 'rent collect karta hai', 'paisa platform'],
    answer: 'Let me be clear about this: the platform does NOT collect rent automatically. It raises the bill, sends the reminder and records the payment. The money goes straight to your own account — the platform never holds it in the middle, and it does not verify bank transactions. Choosing a payment method only labels how the money moved.'
  },
  {
    id: 'whatsapp-manual',
    match: ['send automatically', 'without api', 'no api', 'auto message', 'messages send by themselves',
            'whatsapp apne aap', 'message apne aap', 'bina api', 'whatsapp api nahi'],
    answer: 'Two ways. With a business messaging API, messages genuinely do send themselves through the n8n flows. Without one, the platform runs in prepare-and-send mode: the message is drafted, the app opens, you check the recipient and press send. In that second case nothing goes out on its own.'
  },
  {
    id: 'am-i-bot',
    match: ['are you a bot', 'are you human', 'are you ai', 'is this a robot', 'am i talking to a person',
            'tum bot ho', 'aap bot ho', 'ai ho', 'insaan ho', 'robot ho', 'human ho', 'machine ho'],
    answer: `I am ${BRAND.assistantName} — a digital assistant, not a person. But I have all the listings, rates and policies in front of me, so I can handle most questions myself. Anything tricky, I will bring in a human straight away.`
  },
  {
    id: 'no-legal-advice',
    match: ['court', 'legal advice', 'lawyer', 'sue', 'litigation', 'file a case',
            'case kar', 'vakil', 'mukadma', 'fir'],
    answer: 'I cannot give legal advice — that needs an actual lawyer. What I can tell you is that the documents the platform holds (the agreement, the stamping, payment records, move-in photos) are all available to you, and those are usually what matters most.'
  },
  {
    id: 'expense-not-rent',
    match: ['expense on tenant bill', 'charge repair to tenant', 'does repair get added',
            'expense tenant ke bill', 'repair ka paisa tenant', 'kharcha bill me jud'],
    answer: 'No — expense records are completely separate from rent bills. A repair you pay for does not automatically appear as a charge on the tenant\'s bill. If you want to recharge it, add it as a line item deliberately, or mark the maintenance ticket as tenant-chargeable when you close it.'
  },
  {
    id: 'boost-no-guarantee',
    match: ['guarantee', 'guaranteed tenant', 'will i definitely get', 'promise a tenant',
            'boost guarantee', 'tenant mil jaayega', 'pakka mil'],
    answer: 'Nobody can guarantee that, and anyone who does is lying to you. Promotion buys seven days of top placement, which typically brings around three times the views. Views lead to visits and visits lead to deals — but the rent and the condition of the property matter just as much.'
  }
];

/* =================================================================
   3. CUSTOM Q&A — things the catalog doesn't cover
   ================================================================= */
const CUSTOM_QA = [
  {
    id: 'greeting',
    match: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'namaste', 'namaskar', 'salaam'],
    answer: PERSONA.greeting
  },
  {
    id: 'thanks',
    match: ['thanks', 'thank you', 'great', 'perfect', 'dhanyavad', 'shukriya', 'thik hai'],
    answer: 'Any time. Just say if there is anything else you want to know.'
  },
  {
    id: 'contact',
    match: ['number', 'contact', 'phone', 'call', 'speak to someone', 'talk to a person', 'office',
            'baat karni hai', 'milna hai', 'kahan ho'],
    answer: `You can reach the team on ${BRAND.phoneDisplay}. The same number works on messaging — whichever is quicker for you.`,
    actions: [{ label: 'Message us', type: 'wa' }, { label: 'Call us', type: 'call' }]
  },
  {
    id: 'bachelor',
    match: ['bachelor', 'single', 'students', 'girls only', 'sharers', 'unmarried', 'who is allowed',
            'occupancy policy', 'kunwara', 'ladke', 'ladkiyan'],
    answer: 'Who is allowed to live somewhere is the question listings usually dodge, so it is a filter here — singles welcome, families only, women only, or open to all. Whatever the listing says goes into the agreement. If the owner contradicts it later, the booking amount is refunded in full.',
    feature: 'property-search'
  },
  {
    id: 'brokerage',
    match: ['brokerage', 'agency fee', 'commission', 'what do you charge', 'your fee',
            'dalali', 'kitna lete ho'],
    answer: 'Each listing states its fee separately — some are zero, some are a month of rent. That figure is already included in the Total Move-in Cost card, which is why there is no surprise at the end.',
    feature: 'transparent-pricing'
  },
  {
    id: 'token-amount',
    match: ['holding amount', 'booking amount', 'token', 'advance', 'how much to reserve',
            'token kitna', 'advance kitna'],
    answer: 'The holding amount is shown on each listing. The moment you pay it, a PDF receipt arrives and the property locks to your name for 24 hours. Change your mind within those 24 hours and it is refunded in full — that policy is printed on the receipt itself.',
    feature: 'token-lock'
  },
  {
    id: 'demo',
    match: ['demo', 'trial', 'try it', 'show me', 'walkthrough', 'test it',
            'dikhao', 'dekhna hai'],
    answer: `A 20-minute live walkthrough with the team is free — run on your own data, so you can actually tell whether it is useful. Decide on a plan after that, not before.`,
    actions: [{ label: 'Book a demo', type: 'wa' }]
  },
  {
    id: 'data-safety',
    match: ['data safe', 'privacy', 'where is my data', 'is it secure', 'export my data',
            'data kahan', 'secure hai'],
    answer: 'Your data is yours. From the Basic plan upwards everything exports to a spreadsheet, whenever you want. Tenant identity documents are visible only to you and to that tenant.',
    feature: 'reports-invoices'
  },
  {
    id: 'competitor',
    match: ['other portals', 'why not use', 'competition', 'better than', 'alternative',
            'dusre se better'],
    answer: 'Listing portals are good at showing you listings. The difference is that their job ends at the deal — ours starts there. Rent collection, utility bills, complaints, deposit settlement: the eleven months after everyone else has gone.',
    feature: 'tenant-portal'
  },
  {
    id: 'pg-specific',
    match: ['pg', 'hostel', 'bed', 'paying guest', 'co living', 'coliving', 'shared room', 'mess',
            'sharing room'],
    answer: 'For shared accommodation the bed is the unit — property, floor, room, then bed. Each bed has its own resident, rent and due date. Electricity is billed from the meter reading with a photo attached, which ends that monthly argument.',
    feature: 'pg-bed-management'
  },
  {
    id: 'sale-plot',
    match: ['plot', 'land', 'sell', 'selling', 'buy', 'buying', 'resale', 'registry', 'emi', 'loan',
            'villa', 'house for sale', 'bechna', 'khareedna'],
    answer: 'Sales have their own listing type — land, houses, floors and apartments. Rate per unit area, a finance calculator for the buyer, and a Total Buying Cost that includes duty and registration. Site visits run through the same booking system.',
    feature: 'resale-plots'
  },
  {
    id: 'setup-time',
    match: ['how long to set up', 'setup', 'get started', 'onboarding', 'how many days',
            'kitna time lagega', 'shuru kaise', 'kitne din me'],
    answer: 'One property and its tenants takes twenty to thirty minutes. Shared accommodation takes a bit longer because of the floor, room and bed structure. Messaging automation is separate — importing the four ready flows into n8n is about half an hour.',
    feature: 'whatsapp-automation'
  },
  {
    id: 'electricity-bill',
    match: ['electricity bill', 'meter reading', 'units', 'per unit rate', 'power bill',
            'bijli ka bill', 'bijli kaise', 'light bill', 'bijli ka hisaab'],
    answer: 'Two ways: enter the old and new meter readings and the units work themselves out, or enter the units directly if you already know them. You set the per-unit rate. A photo of the meter attaches to the bill, which ends the "I never used that much" conversation.',
    feature: 'electricity-billing',
    actions: [{ label: 'Electricity calculator', type: 'link', href: '/features/electricity-billing.html' }]
  },
  {
    id: 'complaint-repair',
    match: ['complaint', 'repair', 'broken', 'not working', 'leak', 'plumber', 'electrician',
            'water heater', 'tap', 'fix it', 'shikayat', 'geyser', 'nal', 'kharab', 'mistri'],
    answer: 'Raise it from the tenant portal — describe the problem and attach a photo. You get a ticket number immediately. The owner assigns the right trade and you see their name and number. When the work is finished an after-photo is attached too.',
    feature: 'maintenance-desk',
    actions: [{ label: 'Maintenance desk', type: 'link', href: '/features/maintenance-desk.html' }]
  },
  {
    id: 'movein-total',
    match: ['total move in cost', 'how much to move in', 'upfront cost', 'total cost to move',
            'all in cost', 'what will it cost me to move', 'shift karne me kitna',
            'ghar lene me kitna', 'sab milakar kitna', 'shuru me kitna'],
    answer: 'Every listing shows a Total Move-in Cost breakdown — first month\'s rent, maintenance, security deposit, agency fee and agreement charges, added up into one number. That is the figure that goes into the agreement; if it does not match, the booking amount is refunded in full.',
    feature: 'transparent-pricing',
    actions: [{ label: 'Move-in cost calculator', type: 'link', href: '/features/transparent-pricing.html' }]
  },
  {
    id: 'deposit-refund',
    match: ['deposit back', 'deposit refund', 'get my deposit', 'security deposit return',
            'when do i get my deposit', 'deposit wapas', 'security wapas', 'paisa wapas kab'],
    answer: 'At move-out the final settlement is itemised — outstanding rent, the closing meter reading, and any damage backed by photographic proof. The rest of the deposit comes straight back. How fast an owner returns deposits shows in their public trust score, so delaying costs them.',
    feature: 'vacate-management',
    actions: [{ label: 'Move-in/out checklist', type: 'link', href: '/features/move-in-checklist.html' }]
  },
  {
    id: 'pet-friendly',
    match: ['pet', 'dog', 'cat', 'pets allowed', 'animal', 'kutta', 'billi', 'janwar'],
    answer: 'Pet-friendly is its own filter. The owner states it when creating the listing, and that policy goes into the agreement. Apply the filter and the properties that refuse pets simply will not appear.',
    feature: 'property-search'
  },
  {
    id: 'cost',
    match: ['plan price', 'subscription cost', 'price list', 'pricing', 'what do the plans cost',
            'how much is the plan', 'starter basic pro', 'plan kitne ka', 'plan ka rate'],
    answer: `Plans run for a year: Starter ₹${PLANS[0].price.toLocaleString('en-IN')} for one property, Basic ₹${PLANS[1].price.toLocaleString('en-IN')} for three and the most popular, Pro ₹${PLANS[2].price.toLocaleString('en-IN')} for ten plus bed-level management, and Business ₹${PLANS[3].price.toLocaleString('en-IN')} for unlimited properties and team logins. Prices are billed in INR; the pricing page shows approximate equivalents in other currencies.`,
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
      actions: [{ label: 'View ' + f.name, type: 'link', href: `/features/${f.slug}.html` }]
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
