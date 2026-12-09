/**
 * RentMitraa — Master Content Catalog
 * =====================================================================
 * SINGLE SOURCE OF TRUTH. Everything reads from this one file:
 *   - assets/js/rm-shell.js      -> header mega-menu + footer links
 *   - build/build-pages.js       -> generates /features/*.html, solutions, pricing
 *   - src/assistant/knowledge.js -> trains the AI assistant
 *   - automation/*.json          -> n8n reply templates
 *
 * To add a feature to the whole platform, add ONE object to build/features/,
 * then run: npm run build
 *
 * LANGUAGE
 * --------
 * English is the source language. Every user-visible string here carries an
 * `hi` sibling used by the language switcher (assets/js/rm-i18n.js). Where a
 * Hindi string is absent the UI falls back to English — that is deliberate,
 * not a bug.
 *
 * LOCATION
 * --------
 * This catalog is deliberately location-free. No city, state or country is
 * named in any shared string. Region-specific capabilities (UPI, Aadhaar
 * e-Sign, e-Stamp, police verification) are tagged with `region` on the
 * feature itself and labelled in the UI, rather than assumed everywhere.
 * =====================================================================
 */

const BRAND = {
  name: 'RentMitraa',
  legal: 'RentMitraa',
  tagline: 'One platform to rent, buy, sell and manage property.',
  taglineHi: 'किराया, खरीद, बिक्री और प्रॉपर्टी मैनेजमेंट — एक ही जगह।',
  phone: '+919876543210',
  phoneDisplay: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@rentmitraa.com',
  domain: 'https://rentmitraa.com',
  // No city. The product is not sold as location-specific.
  teamName: 'the RentMitraa team',
  agentName: 'the RentMitraa team', // legacy alias, kept so older copy resolves
  assistantName: 'Mitraa',
  defaultCurrency: 'INR',
  currencies: [
    { code: 'INR', symbol: '₹', locale: 'en-IN' },
    { code: 'USD', symbol: '$', locale: 'en-US' },
    { code: 'AED', symbol: 'AED ', locale: 'en-AE' },
    { code: 'GBP', symbol: '£', locale: 'en-GB' },
    { code: 'EUR', symbol: '€', locale: 'en-IE' }
  ],
  // EDIT THESE when you set real regional pricing. They are a display guide
  // only — plans are quoted and billed in INR, and the pricing page says so.
  // Nothing fetches a live FX rate: a stale rate shown as fact is worse than
  // showing none at all. Replace this whole block with explicit per-currency
  // prices once you decide what each market should pay.
  fxApprox: {
    USD: 0.012,
    AED: 0.044,
    GBP: 0.0094,
    EUR: 0.011
  }
};

/* ---------------------------------------------------------------
 * 1. PERSONAS — "WHO YOU ARE" column of the mega-menu
 *    Covers every side of a property transaction: renting it out,
 *    renting one, selling, buying, operating and managing.
 * ------------------------------------------------------------- */
const PERSONAS = [
  {
    slug: 'rental-broker',
    name: 'Rental Brokers & Agents',
    icon: 'fa-handshake',
    blurb: 'Homes, shops and offices on rent — every lead, visit and commission in one place.',
    pain: 'Leads get buried in chat threads and commission lives in a notebook.',
    hi: {
      name: 'रेंटल ब्रोकर और एजेंट',
      blurb: 'घर, दुकान और ऑफिस किराए पर — लीड से कमीशन तक सब एक जगह।'
    },
    features: ['broker-crm', 'property-search', 'visit-booking', 'token-lock', 'digital-agreement', 'whatsapp-automation']
  },
  {
    slug: 'sales-agent',
    name: 'Sales & Resale Agents',
    icon: 'fa-map-location-dot',
    blurb: 'Land, villas, new builds and resale units — pricing, site visits and a deal pipeline.',
    pain: 'Sale leads behave nothing like rental leads, but there is nowhere separate to track them.',
    hi: {
      name: 'सेल्स और रीसेल एजेंट',
      blurb: 'ज़मीन, विला, नए प्रोजेक्ट और रीसेल — प्राइसिंग, साइट विज़िट और डील पाइपलाइन।'
    },
    features: ['resale-plots', 'broker-crm', 'price-intelligence', 'visit-booking', 'locality-map', 'video-tours']
  },
  {
    slug: 'landlord',
    name: 'Landlords & Property Owners',
    icon: 'fa-building-user',
    blurb: 'Two units or twenty — rent status, expenses and tenants on one dashboard.',
    pain: 'The agent hands over the keys and disappears. Rent and repairs become your problem.',
    hi: {
      name: 'मकान मालिक और प्रॉपर्टी ओनर',
      blurb: 'दो यूनिट हों या बीस — रेंट, खर्च और किराएदार एक ही डैशबोर्ड पर।'
    },
    features: ['owner-dashboard', 'rent-collection', 'expense-tracker', 'owner-payouts', 'owner-self-listing', 'maintenance-desk']
  },
  {
    slug: 'pg-owner',
    name: 'Co-living & PG Operators',
    icon: 'fa-bed',
    blurb: 'Allotment down to floor, room and bed — with rent, utilities and meals billed separately.',
    pain: 'Forty beds, forty different due dates. Remembering who paid is a full-time job.',
    hi: {
      name: 'को-लिविंग और पीजी ऑपरेटर',
      blurb: 'फ्लोर, रूम और बेड तक अलॉटमेंट — रेंट, बिजली और खाना अलग-अलग।'
    },
    features: ['pg-bed-management', 'monthly-billing', 'electricity-billing', 'rent-collection', 'whatsapp-automation', 'vacate-management']
  },
  {
    slug: 'builder',
    name: 'Developers & Community Managers',
    icon: 'fa-city',
    blurb: 'A whole tower or community — unit-level occupancy, maintenance and collection.',
    pain: 'Sixty units, and maintenance collection is a headache every single month.',
    hi: {
      name: 'बिल्डर और सोसाइटी मैनेजर',
      blurb: 'पूरा टावर या सोसाइटी — यूनिट-वाइज़ ऑक्यूपेंसी, मेंटेनेंस और कलेक्शन।'
    },
    features: ['owner-dashboard', 'monthly-billing', 'maintenance-desk', 'expense-tracker', 'reports-invoices', 'vacancy-intelligence']
  },
  {
    slug: 'buyer-seller',
    name: 'Buyers & Sellers',
    icon: 'fa-file-contract',
    blurb: 'Buying or selling your own property — real pricing, verified listings and no hidden fees.',
    pain: 'Every quoted price is negotiable and nobody will tell you what the place is actually worth.',
    hi: {
      name: 'खरीदार और विक्रेता',
      blurb: 'अपनी प्रॉपर्टी खरीदें या बेचें — सही कीमत, वेरिफाइड लिस्टिंग, कोई छुपा चार्ज नहीं।'
    },
    features: ['resale-plots', 'price-intelligence', 'verified-listings', 'compare-properties', 'transparent-pricing', 'locality-map']
  },
  {
    slug: 'tenant',
    name: 'Tenants & Renters',
    icon: 'fa-user-shield',
    blurb: 'Find a home, see the full cost before you commit, and get support after you move in.',
    pain: 'The photos show one place, the visit shows another. And nobody says who returns the deposit.',
    hi: {
      name: 'किराएदार',
      blurb: 'घर ढूंढें, पूरा खर्च पहले देखें, और शिफ्ट के बाद भी सपोर्ट पाएं।'
    },
    features: ['verified-listings', 'transparent-pricing', 'compare-properties', 'tenant-portal', 'trust-score', 'move-in-checklist']
  }
];

/* ---------------------------------------------------------------
 * 2. GROUPS — "WHAT WE DO" column of the mega-menu
 * ------------------------------------------------------------- */
const GROUPS = [
  { slug: 'trust',      name: 'Trust & Verification',       icon: 'fa-shield-halved',    blurb: 'No more fake listings or stale photos.',              hi: { name: 'भरोसा और वेरिफिकेशन', blurb: 'फेक लिस्टिंग और पुरानी फोटो का डर खत्म।' } },
  { slug: 'discover',   name: 'Search & Discovery',         icon: 'fa-magnifying-glass', blurb: 'The right property, budget and neighbourhood.',       hi: { name: 'सर्च और डिस्कवरी', blurb: 'सही घर, सही बजट, सही इलाका।' } },
  { slug: 'booking',    name: 'Visits, Booking & Agreements', icon: 'fa-file-signature', blurb: 'From first visit to signed agreement, fully digital.', hi: { name: 'विज़िट, बुकिंग और एग्रीमेंट', blurb: 'विज़िट से चाबी तक, पूरा डिजिटल।' } },
  { slug: 'money',      name: 'Rent, Billing & Payments',   icon: 'fa-credit-card',      blurb: 'Money in on time, every cycle, without chasing.',     hi: { name: 'रेंट, बिलिंग और पेमेंट', blurb: 'हर महीने का पैसा, बिना परेशानी।' } },
  { slug: 'manage',     name: 'Property & Tenant Management', icon: 'fa-people-roof',    blurb: 'Tenants, rooms, beds and complaints — under control.', hi: { name: 'प्रॉपर्टी और टेनेंट मैनेजमेंट', blurb: 'किराएदार, कमरा, बेड और शिकायत — सब कंट्रोल में।' } },
  { slug: 'sales',      name: 'Sales, Land & Deals',        icon: 'fa-signs-post',       blurb: 'Not just rentals — run the sales side too.',          hi: { name: 'सेल्स, ज़मीन और डील', blurb: 'सिर्फ किराया नहीं — बिक्री का काम भी।' } },
  { slug: 'automation', name: 'Messaging & AI Assistant',   icon: 'fa-robot',            blurb: 'Clients get an answer in ten seconds, around the clock.', hi: { name: 'मैसेजिंग और एआई असिस्टेंट', blurb: 'क्लाइंट को जवाब दस सेकंड में, चौबीसों घंटे।' } },
  { slug: 'insight',    name: 'Reports & Intelligence',     icon: 'fa-chart-line',       blurb: 'Numbers you can actually make decisions on.',         hi: { name: 'रिपोर्ट और इनसाइट', blurb: 'ऐसे नंबर जो फैसला लेने में काम आएं।' } }
];

module.exports = { BRAND, PERSONAS, GROUPS };
