/**
 * RentMitraa — Master Content Catalog
 * =====================================================================
 * SINGLE SOURCE OF TRUTH. Everything reads from this one file:
 *   - assets/js/rm-shell.js      -> header mega-menu + footer links
 *   - build/build-pages.js       -> generates /features/*.html, solutions, pricing
 *   - src/assistant/knowledge.js -> trains the AI assistant
 *   - automation/*.json          -> n8n reply templates
 *
 * To add a feature to the whole platform, add ONE object to FEATURES below,
 * then run: npm run build
 * =====================================================================
 */

const BRAND = {
  name: 'RentMitraa',
  legal: 'Sharma Rentals',
  tagline: 'Delhi-NCR ka sabse bharosemand property partner',
  phone: '+919876543210',
  phoneDisplay: '98765 43210',
  whatsapp: '919876543210',
  email: 'hello@rentmitraa.in',
  city: 'Delhi-NCR',
  domain: 'https://rentmitraa.in',
  agentName: 'Sharma Ji',
  assistantName: 'Mitraa'
};

/* ---------------------------------------------------------------
 * 1. PERSONAS — "BY WHO YOU ARE" column of the mega-menu
 * ------------------------------------------------------------- */
const PERSONAS = [
  {
    slug: 'rental-broker',
    name: 'Rental Brokers & Agents',
    icon: 'fa-handshake',
    blurb: 'Flats, shops aur offices ka rental business — leads se lekar commission tak ek jagah.',
    pain: 'Leads WhatsApp me kho jaate hain, commission ka hisaab diary me hai.',
    features: ['broker-crm', 'property-search', 'visit-booking', 'token-lock', 'digital-agreement', 'whatsapp-automation']
  },
  {
    slug: 'pg-owner',
    name: 'PG & Hostel Owners',
    icon: 'fa-bed',
    blurb: 'Floor, room aur bed level allotment — har bed ka rent, bijli aur khaana alag.',
    pain: '40 bed, 40 alag due date. Kaun ne diya kaun ne nahi, yaad nahi rehta.',
    features: ['pg-bed-management', 'monthly-billing', 'electricity-billing', 'rent-collection', 'whatsapp-automation', 'vacate-management']
  },
  {
    slug: 'landlord',
    name: 'Flat & Building Owners',
    icon: 'fa-building-user',
    blurb: 'Apne 2 flat ho ya 20 — rent status, kharcha aur tenant sab ek dashboard me.',
    pain: 'Broker chabi dekar gayab. Uske baad rent aur repair ka jhanjhat mera.',
    features: ['owner-dashboard', 'rent-collection', 'expense-tracker', 'owner-payouts', 'owner-self-listing', 'maintenance-desk']
  },
  {
    slug: 'resale-dealer',
    name: 'Resale & Plot Dealers',
    icon: 'fa-map-location-dot',
    blurb: 'Plot, kothi, builder floor aur apartment ki sale — sqft rate, EMI aur site visit.',
    pain: 'Sale ke leads rental se alag hain, par track karne ki jagah ek bhi nahi.',
    features: ['resale-plots', 'broker-crm', 'price-intelligence', 'visit-booking', 'locality-map', 'video-tours']
  },
  {
    slug: 'builder',
    name: 'Builders & Society Managers',
    icon: 'fa-city',
    blurb: 'Poori tower ya society — unit-wise occupancy, maintenance aur collection.',
    pain: '60 unit ki society, maintenance collection har mahine ka sir dard.',
    features: ['owner-dashboard', 'monthly-billing', 'maintenance-desk', 'expense-tracker', 'reports-invoices', 'vacancy-intelligence']
  },
  {
    slug: 'tenant',
    name: 'Tenants & Renters',
    icon: 'fa-user-shield',
    blurb: 'Ghar dhoondho, poora kharcha pehle dekho, aur shift ke baad bhi support paao.',
    pain: 'Photo kuch aur, ghar kuch aur. Aur deposit wapas kaun dega, pata nahi.',
    features: ['verified-listings', 'transparent-pricing', 'compare-properties', 'tenant-portal', 'trust-score', 'move-in-checklist']
  }
];

/* ---------------------------------------------------------------
 * 2. GROUPS — "WHAT WE DO" column of the mega-menu
 * ------------------------------------------------------------- */
const GROUPS = [
  { slug: 'trust',      name: 'Trust & Verification', icon: 'fa-shield-halved',   blurb: 'Fake listing aur fake photo ka darr khatam.' },
  { slug: 'discover',   name: 'Search & Discovery',   icon: 'fa-magnifying-glass', blurb: 'Sahi ghar, sahi budget, sahi locality.' },
  { slug: 'booking',    name: 'Visit, Token & Agreement', icon: 'fa-file-signature', blurb: 'Visit se chabi tak, poora digital.' },
  { slug: 'money',      name: 'Rent, Billing & Payments', icon: 'fa-indian-rupee-sign', blurb: 'Har mahine ka paisa, bina pareshani.' },
  { slug: 'manage',     name: 'Property & People', icon: 'fa-people-roof', blurb: 'Tenant, room, bed aur complaint — sab control me.' },
  { slug: 'sales',      name: 'Resale, Plots & Deals', icon: 'fa-signs-post', blurb: 'Sirf rent nahi — sale ka business bhi.' },
  { slug: 'automation', name: 'WhatsApp & AI Assistant', icon: 'fa-robot', blurb: 'Client ka reply 10 second me, 24x7.' },
  { slug: 'insight',    name: 'Reports & Intelligence', icon: 'fa-chart-line', blurb: 'Numbers jo decision lene me kaam aayein.' }
];

module.exports = { BRAND, PERSONAS, GROUPS };
