/** Group: manage — Property & People Management */
module.exports = [

{
  slug: 'tenant-portal',
  name: 'Tenant Self-Service Portal',
  group: 'manage',
  icon: 'fa-user-shield',
  tagline: 'Bill dekho, UPI se bharo, receipt lo, complaint karo — sab khud.',
  priority: 3,
  personas: ['tenant', 'pg-owner', 'landlord'],
  problem: {
    title: 'Shift hone ke baad broker gayab ho jaata hai',
    body: 'Chabi mil gayi, commission mil gaya, baat khatam. Ab tenant ko bill ke liye owner ko call karna padta hai, receipt kabhi milti nahi, aur geyser kharab ho to koi uthata hi nahi phone. Yahi wo jagah hai jahan har broker fail hota hai.',
    bullets: [
      'Har mahine "bill bhejo" ka reminder tenant ko dena padta hai',
      'Rent diya ya nahi — record sirf owner ke paas',
      'Complaint ka koi ticket nahi, sirf phone call'
    ]
  },
  solution: {
    title: 'Tenant ko apna account do',
    body: 'Tenant OTP se login karta hai aur sab kuch khud dekhta hai — is mahine ka bill breakdown ke saath, UPI se pay karne ka option, har payment ki receipt, poori history, aur complaint raise karne ka proper ticket system photo ke saath. Owner ko phone uthana hi nahi padta.'
  },
  outcomes: [
    { metric: '24x7', label: 'Bill aur receipt, bina phone kiye' },
    { metric: 'Photo', label: 'Ke saath complaint ticket' },
    { metric: '70%', label: 'Kam "bill bhejo" wale calls' }
  ],
  steps: [
    { title: 'OTP login', body: 'Mobile number pe OTP. Koi password yaad nahi rakhna.' },
    { title: 'Bill dekho', body: 'Is mahine ka bill — rent, bijli (meter photo ke saath), maintenance, total.' },
    { title: 'UPI se pay', body: 'UPI link ya QR. Payment record hote hi receipt apne aap.' },
    { title: 'Complaint raise', body: '"Geyser kharab hai" + photo. Ticket number milta hai, status track hota hai.' }
  ],
  capabilities: [
    { icon: 'fa-file-invoice', title: 'Monthly bill', body: 'Poora breakdown, meter photo ke saath.' },
    { icon: 'fa-qrcode', title: 'UPI pay', body: 'QR ya link. Receipt turant.' },
    { icon: 'fa-receipt', title: 'Receipt archive', body: 'Saari purani receipts, kabhi bhi download.' },
    { icon: 'fa-screwdriver-wrench', title: 'Complaint with photo', body: 'Ticket number, status aur mistri ka naam.' },
    { icon: 'fa-file-contract', title: 'My agreement', body: 'Signed agreement PDF hamesha available.' },
    { icon: 'fa-door-open', title: 'Move-out notice', body: 'Notice portal se hi, date record ke saath.' }
  ],
  demo: { type: 'portal' },
  faqs: [
    { q: 'Tenant ko app download karna padega?', a: 'Nahi. Browser me khulta hai, aur chaho to home screen pe add kar lo — app jaisa chalega.' },
    { q: 'UPI pay karne se paisa kahan jaata hai?', a: 'Seedha owner ke UPI pe. Platform beech me paisa nahi rakhta. Payment ke baad owner confirm karta hai aur receipt ban jaati hai.' },
    { q: 'Purane tenants ko kaise add karein?', a: 'Tenant ka number daal do, unko link WhatsApp pe chala jaayega. OTP daal ke woh apna portal khol lenge.' }
  ],
  related: ['rent-collection', 'maintenance-desk', 'whatsapp-automation']
},

{
  slug: 'owner-dashboard',
  name: 'Owner Dashboard',
  group: 'manage',
  icon: 'fa-gauge-high',
  tagline: 'Saare flats ka rent status, vacancy ka nuksaan aur next action — ek screen.',
  personas: ['landlord', 'builder', 'pg-owner', 'rental-broker'],
  problem: {
    title: 'Owner ko apni hi property ka status nahi pata',
    body: '5 flat hain. Kaunsa khali hai, kis se rent aana baaki hai, is mahine total kitna aaya — ye jaanne ke liye owner ko broker ko call karna padta hai. Aur broker ka jawab hamesha "ho jaayega sir".',
    bullets: [
      'Khali flat ka nuksaan dikhta hi nahi, isliye urgency nahi hoti',
      'Mahine ka total collection kabhi exact pata nahi',
      'Kaunsa agreement kab khatam ho raha hai, yaad nahi'
    ]
  },
  solution: {
    title: 'Numbers aur next action, dono ek jagah',
    body: 'Dashboard pe collected, expected, pending aur overdue — chaar bade number. Neeche vacancy alert jo sirf rota nahi, solution deta hai: "Flat 302, 15 din khali, ₹6,000 ka nuksaan — rent ₹500 kam karo, 3 din me bhar jaayega". Aur har alert pe ek button jo woh kaam kar deta hai.'
  },
  outcomes: [
    { metric: '4 number', label: 'Collected, expected, pending, overdue' },
    { metric: '₹6,000', label: 'Vacancy ka nuksaan, rupay me' },
    { metric: 'Action', label: 'Har alert pe ek button' }
  ],
  steps: [
    { title: 'Sab kuch ek screen', body: 'Properties, tenants, is mahine ka collection — scroll kiye bina.' },
    { title: 'Vacancy nuksaan', body: 'Khali flat ka daily loss rupay me. Dard dikhega to action hoga.' },
    { title: 'Smart suggestion', body: 'Price intelligence se concrete suggestion, "thoda kam karo" nahi.' },
    { title: 'One-tap action', body: 'Rent update, reminder bhejo, listing boost — sab wahin se.' }
  ],
  capabilities: [
    { icon: 'fa-chart-simple', title: 'Collection summary', body: 'Chaar number jo roz dekhne chahiye.' },
    { icon: 'fa-house-circle-exclamation', title: 'Vacancy loss alert', body: 'Khali din × rent = nuksaan, rupay me.' },
    { icon: 'fa-lightbulb', title: 'Price suggestion', body: 'Concrete number, market data se.' },
    { icon: 'fa-building', title: 'Multi-property', body: 'Plan ke hisaab se kai properties.' },
    { icon: 'fa-calendar-xmark', title: 'Agreement expiry', body: 'Kaunsa agreement kab khatam, 30 din pehle.' },
    { icon: 'fa-bolt', title: 'Quick actions', body: 'Reminder, rent update, boost — ek tap.' }
  ],
  demo: { type: 'dashboard' },
  faqs: [
    { q: 'Owner aur broker dono ko dashboard milta hai?', a: 'Haan, par alag. Owner ko apni properties, broker ko saari managed properties plus leads aur commission.' },
    { q: 'Vacancy loss kaise calculate hota hai?', a: 'Khali din × (monthly rent / 30). Simple, aur isi liye bharosemand.' }
  ],
  related: ['vacancy-intelligence', 'rent-collection', 'owner-payouts']
},

{
  slug: 'pg-bed-management',
  name: 'PG Floor, Room & Bed Management',
  group: 'manage',
  icon: 'fa-bed',
  tagline: 'Property → Floor → Room → Bed. Har bed ka apna tenant, rent aur due date.',
  personas: ['pg-owner', 'builder', 'rental-broker'],
  problem: {
    title: 'PG ka hisaab flat wale software me fit hi nahi hota',
    body: 'Normal rental software ek flat = ek tenant maanta hai. PG me ek room me 3 bed hain, teeno ka rent alag, teeno ki due date alag, aur ek bed khali hai. Excel me ye sab karna roz ka 2 ghanta kaam hai.',
    bullets: [
      'Ek room, teen tenant — software sambhal nahi paata',
      'Kaunsa bed khali hai, ye sirf yaad me rehta hai',
      'Bed badalne pe poora hisaab gadbad'
    ]
  },
  solution: {
    title: 'Bed ko hi unit maano',
    body: 'Property ke andar floor, floor ke andar room, room ke andar bed. Har bed ka apna tenant, rent, due date aur status — occupied, vacant ya notice period. Ek screen pe poore PG ka occupancy grid. Tenant bed badle to history maintain rehti hai.'
  },
  outcomes: [
    { metric: '4 level', label: 'Property → Floor → Room → Bed' },
    { metric: 'Grid view', label: 'Poora PG ek nazar me' },
    { metric: 'History', label: 'Har bed ka poora allotment record' }
  ],
  steps: [
    { title: 'Structure banao', body: 'Property add karo, floors add karo, rooms add karo, har room me beds.' },
    { title: 'Tenant allot', body: 'Tenant add karte waqt hi bed assign. Ek tenant ko do kamre bhi de sakte ho.' },
    { title: 'Occupancy dekho', body: 'Grid pe green occupied, grey vacant, yellow notice period.' },
    { title: 'Shift & history', body: 'Bed badla? Ek drag. Purana record history me safe.' }
  ],
  capabilities: [
    { icon: 'fa-sitemap', title: '4-level hierarchy', body: 'Floor optional hai — chhote PG ke liye skip karo.' },
    { icon: 'fa-table-cells', title: 'Occupancy grid', body: 'Occupied, vacant, notice — colour coded.' },
    { icon: 'fa-user-plus', title: 'Bed allotment', body: 'Tenant aur uska pehla allotment ek saath save.' },
    { icon: 'fa-shuffle', title: 'Room change', body: 'Bed shift, history intact.' },
    { icon: 'fa-door-closed', title: 'Whole room option', body: 'Chaho to poora kamra ek tenant ko.' },
    { icon: 'fa-chart-pie', title: 'Occupancy %', body: 'Kitna bhara, kitna khali — live.' }
  ],
  demo: { type: 'beds' },
  faqs: [
    { q: 'Floor zaroori hai?', a: 'Nahi, optional. Chhote PG me seedha property → room → bed chalega.' },
    { q: 'Ek tenant ko do bed de sakte hain?', a: 'Haan. Ek tenant ke saath kai allotments jud sakti hain, bill combine ya alag.' },
    { q: 'Kitni properties manage kar sakte hain?', a: 'Plan pe depend. Starter me 1, Basic me 3, Pro me 10, Business me unlimited.' }
  ],
  related: ['monthly-billing', 'vacate-management', 'electricity-billing']
},

{
  slug: 'maintenance-desk',
  name: 'Maintenance & Complaint Desk',
  group: 'manage',
  icon: 'fa-screwdriver-wrench',
  tagline: 'Complaint se ticket, ticket se mistri, mistri se photo proof.',
  personas: ['landlord', 'pg-owner', 'builder', 'tenant'],
  problem: {
    title: 'Complaint phone pe aati hai aur phone pe hi mar jaati hai',
    body: 'Tenant call karta hai "nal tapak raha hai". Owner bolta hai "dekhta hoon". Teen din baad tenant dobara call karta hai. Koi record nahi, koi accountability nahi, aur dono ka mood kharab.',
    bullets: [
      'Complaint ka koi number nahi, isliye follow-up mushkil',
      'Mistri ko bhejna, uska paisa, uska kaam — sab unorganized',
      'Kaam hua ya nahi, iska koi proof nahi'
    ]
  },
  solution: {
    title: 'Har complaint ek ticket, har ticket ka anjaam',
    body: 'Tenant portal se complaint + photo. Ticket number turant. Owner category dekhkar mistri assign karta hai — plumber, electrician, carpenter. Mistri ka naam aur number tenant ko dikhta hai. Kaam khatam hone pe after-photo, aur kharcha apne aap expense tracker me.'
  },
  outcomes: [
    { metric: 'TKT-401', label: 'Har complaint ka apna number' },
    { metric: 'Before/After', label: 'Photo proof dono taraf' },
    { metric: 'Auto', label: 'Kharcha expense tracker me' }
  ],
  steps: [
    { title: 'Complaint + photo', body: 'Tenant portal se issue aur photo. Ticket number turant.' },
    { title: 'Mistri assign', body: 'Category ke hisaab se mistri. Uska naam aur number tenant ko.' },
    { title: 'Kaam aur proof', body: 'Kaam khatam, after-photo upload, ticket close.' },
    { title: 'Kharcha record', body: 'Mistri ka paisa apne aap expense me, sahi property ke under.' }
  ],
  capabilities: [
    { icon: 'fa-ticket', title: 'Ticket system', body: 'Number, status aur history har complaint ka.' },
    { icon: 'fa-image', title: 'Photo before/after', body: 'Proof dono taraf se.' },
    { icon: 'fa-user-gear', title: 'Mistri directory', body: 'Plumber, electrician, carpenter — saved contacts.' },
    { icon: 'fa-stopwatch', title: 'Response time', body: 'Kitni der me solve hua, owner score pe asar.' },
    { icon: 'fa-wallet', title: 'Auto expense', body: 'Repair kharcha seedha expense tracker me.' },
    { icon: 'fa-bell', title: 'Status updates', body: 'Tenant ko har step pe WhatsApp.' }
  ],
  demo: { type: 'tickets' },
  faqs: [
    { q: 'Mistri ko bhi login milega?', a: 'Abhi mistri ko WhatsApp pe ticket details jaate hain. Alag login Pro plan me aa raha hai.' },
    { q: 'Kharcha tenant se lena ho to?', a: 'Ticket close karte waqt "tenant chargeable" mark karo — woh amount agle bill me line item ban jaayega.' }
  ],
  related: ['tenant-portal', 'expense-tracker', 'trust-score']
},

{
  slug: 'vacate-management',
  name: 'Vacate & End of Stay',
  group: 'manage',
  icon: 'fa-door-open',
  tagline: 'Notice, final settlement, deposit refund — aur record hamesha safe.',
  personas: ['landlord', 'pg-owner', 'tenant', 'rental-broker'],
  problem: {
    title: 'Tenant nikal gaya, hisaab adhoora reh gaya',
    body: 'Notice zubani diya gaya. Final bijli ka bill baad me aaya. Deposit me se kitna katna hai, ispe do hafte ki behas. Aur jab tenant chala jaata hai to uska record software se gaayab — par purane bills ki zarurat kabhi bhi pad sakti hai.',
    bullets: [
      'Notice period ka exact calculation hamesha vivad',
      'Final bijli reading kisi ne li hi nahi',
      'Purane tenant ka record delete ho jaata hai'
    ]
  },
  solution: {
    title: 'Vacate ko ek proper process banao',
    body: 'Notice portal se, date record ke saath. Notice period apne aap calculate. Move-out checklist se final meter reading aur condition photos. Deposit settlement line-by-line — kya kata aur kyun. Tenant nikal jaane ke baad uska record read-only history me chala jaata hai, delete nahi hota.'
  },
  outcomes: [
    { metric: 'Dated notice', label: 'Zubani nahi, record ke saath' },
    { metric: 'Line by line', label: 'Deposit settlement, proof ke saath' },
    { metric: 'Read-only', label: 'History hamesha available' }
  ],
  steps: [
    { title: 'Notice', body: 'Tenant portal se notice. Date lock. Notice period apne aap.' },
    { title: 'Move-out checklist', body: 'Final meter reading, condition photos, chabi wapsi.' },
    { title: 'Final settlement', body: 'Pending rent, final bijli, damages — sab ek statement me.' },
    { title: 'Archive', body: 'Tenant main list se hat ke read-only history me. Purane bills available rehte hain.' }
  ],
  capabilities: [
    { icon: 'fa-calendar-day', title: 'Dated notice', body: 'Notice period auto-calculate.' },
    { icon: 'fa-gauge', title: 'Final meter reading', body: 'Last bill ka hisaab saaf.' },
    { icon: 'fa-images', title: 'Condition compare', body: 'Move-in ki photos ke saath side-by-side.' },
    { icon: 'fa-file-invoice-dollar', title: 'Settlement statement', body: 'Har deduction ka kaaran likha.' },
    { icon: 'fa-box-archive', title: 'Read-only history', body: 'Tenant gaya, record nahi.' },
    { icon: 'fa-bed', title: 'Bed turant vacant', body: 'Vacate hote hi bed listing me available.' }
  ],
  demo: { type: 'vacate' },
  faqs: [
    { q: 'Tenant delete kar dein to purane bills chale jaayenge?', a: 'Nahi. Saari active stays end hone ke baad tenant main list se read-only history me jaata hai. Purane billing records available rehte hain.' },
    { q: 'Notice period kitna default hai?', a: '1 mahina default, par aap har agreement me alag set kar sakte ho.' }
  ],
  related: ['move-in-checklist', 'pg-bed-management', 'trust-score']
},

{
  slug: 'owner-self-listing',
  name: 'Owner Self-Listing in 2 Minutes',
  group: 'manage',
  icon: 'fa-plus',
  tagline: 'Owner khud photo daale, rent daale, verify ho — listing live.',
  priority: 5,
  personas: ['landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: '50 listing se aage nahi badh sakte',
    body: 'Abhi har listing agent khud banata hai — photo kheencho, details likho, upload karo. Ek listing me 40 minute. Isi wajah se platform pe 50 listing hain, 500 nahi. Aur jitni kam listings, utne kam tenants.',
    bullets: [
      'Har listing agent ke time pe depend karti hai',
      'Owner chahta bhi hai to khud list nahi kar sakta',
      'Growth agent ki capacity pe atak jaati hai'
    ]
  },
  solution: {
    title: 'Owner ko khud listing banane do',
    body: 'Owner link kholta hai, 4 photo daalta hai, rent aur basic details bharta hai — 2 minute. Listing "Pending Verification" me chali jaati hai. Agent verify karke live kar deta hai. Agent ka kaam 40 minute se 5 minute pe aa jaata hai, aur listings 10x ho sakti hain.'
  },
  outcomes: [
    { metric: '2 minute', label: 'Owner ka time' },
    { metric: '5 minute', label: 'Agent ka verification' },
    { metric: '10x', label: 'Listing capacity' }
  ],
  steps: [
    { title: 'Link kholo', body: 'WhatsApp pe link. Browser me khulta hai, koi app nahi.' },
    { title: 'Photo + details', body: '4 photo, rent, deposit, BHK, allowed-for policy. Bas.' },
    { title: 'Submit', body: 'Listing "Pending Verification" me. Owner ko status dikhta hai.' },
    { title: 'Agent verify', body: 'Agent visit karke verify karta hai, listing live ho jaati hai.' }
  ],
  capabilities: [
    { icon: 'fa-link', title: 'No-app link', body: 'WhatsApp link, browser me khulta hai.' },
    { icon: 'fa-camera', title: 'Guided photos', body: 'App batata hai kaunsi photo chahiye.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Smart defaults', body: 'Locality se maintenance aur deposit suggest.' },
    { icon: 'fa-hourglass-half', title: 'Pending queue', body: 'Agent ke liye verification queue.' },
    { icon: 'fa-rocket', title: 'Paid boost', body: '₹499 me 7 din top pe.' },
    { icon: 'fa-pen', title: 'Owner edit', body: 'Rent ya status owner khud update kare.' }
  ],
  demo: { type: 'listing' },
  faqs: [
    { q: 'Owner galat info daale to?', a: 'Listing tab tak live nahi hoti jab tak agent verify na kare. Verification me hi galti pakdi jaati hai.' },
    { q: 'Listing free hai?', a: 'Haan, basic listing free. Top pe dikhana hai to ₹499 ka 7-din boost.' }
  ],
  related: ['verified-listings', 'owner-dashboard', 'subscription-plans']
}

];
