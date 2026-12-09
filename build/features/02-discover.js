/** Group: discover — Search & Discovery */
module.exports = [

{
  slug: 'property-search',
  name: 'Smart Search & Occupancy Filters',
  group: 'discover',
  icon: 'fa-magnifying-glass',
  tagline: 'The question every listing dodges — who is actually allowed to live here — is now a filter.',
  hi: { name: 'स्मार्ट सर्च और ऑक्यूपेंसी फिल्टर', tagline: 'सबसे बड़ा सवाल — "यहां कौन रह सकता है" — अब एक फिल्टर है।' },
  personas: ['tenant', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Finding a home takes forty calls when you are single',
    body: 'Every portal filters by size, budget and furnishing. None of them filters by the restriction that actually decides the outcome: who the owner will accept. People shortlist forty properties, and thirty-five conversations end on the first question.',
    bullets: [
      'Single people, students and sharers are refused by most listings',
      'Dietary and lifestyle restrictions are never written down anywhere',
      'Anyone with a pet has no way to filter at all'
    ]
  },
  solution: {
    title: 'Give people the filter they actually need',
    body: 'When a listing is created the owner answers it directly: families only, singles welcome, women only, or open to all — alongside pet, couple and dietary policy. The renter filters on it before they call. Forty calls becomes four.'
  },
  outcomes: [
    { metric: '4 calls', label: 'Instead of forty, for renters who get filtered out' },
    { metric: '9 filters', label: 'That no other portal offers' },
    { metric: 'Live', label: 'Keyword search returns results as you type' }
  ],
  steps: [
    { title: 'Owner sets the policy', body: 'One screen at listing time: who is welcome, pets, couples, dietary rules.' },
    { title: 'Renter applies filters', body: 'Tap the chips — singles welcome, one bedroom, under budget, furnished. Results update instantly.' },
    { title: 'Save the search', body: 'No match today? Save it and get an alert the moment something matching is listed.' },
    { title: 'Shortlist and compare', body: 'Save to a wishlist, then put the finalists side by side.' }
  ],
  capabilities: [
    { icon: 'fa-users', title: 'Occupancy policy filter', body: 'Families, singles, women-only or open to all — one tap.' },
    { icon: 'fa-utensils', title: 'Dietary policy', body: 'Stated upfront so it never becomes an argument later.' },
    { icon: 'fa-paw', title: 'Pet friendly', body: 'A filter of its own, instead of a question asked forty times.' },
    { icon: 'fa-bolt', title: 'Live keyword search', body: 'Results as you type — area, landmark or budget.' },
    { icon: 'fa-bell', title: 'Saved search alerts', body: 'A message as soon as something matching goes live.' },
    { icon: 'fa-train-subway', title: 'Transit proximity', body: 'Distance to public transport, built into the filters.' }
  ],
  demo: { type: 'search' },
  faqs: [
    { q: 'What if the owner states a policy and then refuses anyway?', a: 'The policy goes into the agreement. If it is contradicted later, the booking amount is refunded in full and the owner\'s score is affected.' },
    { q: 'How often do saved-search alerts arrive?', a: 'Once a day at most, and only for genuinely new matches. It is not a notification stream.' },
    { q: 'Does this cover shared and co-living rooms too?', a: 'Yes. Beds and whole properties sit in the same search, and the occupancy filters apply to both.' }
  ],
  related: ['compare-properties', 'price-intelligence', 'locality-map']
},

{
  slug: 'compare-properties',
  name: 'Side-by-Side Compare',
  group: 'discover',
  icon: 'fa-code-compare',
  tagline: 'Two properties, one screen — rent, deposit, commute and the real total cost.',
  hi: { name: 'साइड-बाय-साइड तुलना', tagline: 'दो प्रॉपर्टी, एक स्क्रीन — किराया, डिपॉज़िट, दूरी और कुल खर्च।' },
  personas: ['buyer-seller', 'tenant', 'rental-broker', 'sales-agent'],
  problem: {
    title: 'The decision gets made from screenshots',
    body: 'Someone views three properties, goes home and sends screenshots to their family. Which one was cheaper overall, which had the bigger deposit, which was closer to work — all of it compared from memory. Memory is reliably wrong.',
    bullets: [
      'Lower rent, double the deposit — discovered far too late',
      'Whether maintenance is included is never clear',
      'A five-minute commute turns out to be twenty'
    ]
  },
  solution: {
    title: 'Put the numbers next to each other',
    body: 'Select two or three properties and everything lines up in one table — monthly rent, deposit, maintenance, total move-in cost, commute time, water supply, power reliability and occupancy policy. The one that looked cheaper usually is not.'
  },
  outcomes: [
    { metric: '3 properties', label: 'Compared at once' },
    { metric: '12 points', label: 'From rent through to night-time safety' },
    { metric: '1 tap', label: 'To share the comparison with whoever else decides' }
  ],
  steps: [
    { title: 'Select', body: 'Tap the compare icon on any listing card. A floating bar shows the running count.' },
    { title: 'Open the comparison', body: 'A table opens — one row per factor, one column per property.' },
    { title: 'See the winner', body: 'The lowest total move-in cost is highlighted automatically.' },
    { title: 'Send it on', body: 'Share the comparison as an image so the decision can happen at home.' }
  ],
  capabilities: [
    { icon: 'fa-table-columns', title: 'Three-way compare', body: 'Three properties on one screen without scrolling.' },
    { icon: 'fa-receipt', title: 'Total cost row', body: 'Not just rent — the entire cost of moving in.' },
    { icon: 'fa-trophy', title: 'Automatic winner', body: 'The best value in each row is highlighted for you.' },
    { icon: 'fa-route', title: 'Distance comparison', body: 'Transport, schools and shops, in minutes.' },
    { icon: 'fa-share-nodes', title: 'Share as an image', body: 'A comparison card that sends cleanly over any messenger.' },
    { icon: 'fa-heart', title: 'Compare from wishlist', body: 'Go straight from saved properties into a comparison.' }
  ],
  demo: { type: 'compare' },
  faqs: [
    { q: 'Can I compare more than three?', a: 'Three is as many as reads well on a screen. Selecting a fourth drops the first — and you choose which one goes.' },
    { q: 'Does this work for properties being sold?', a: 'Yes. For land and resale it compares rate per unit area, loan instalments and registration costs instead.' }
  ],
  related: ['property-search', 'transparent-pricing', 'price-intelligence']
},

{
  slug: 'locality-map',
  name: 'Neighbourhood Map & Distances',
  group: 'discover',
  icon: 'fa-map-location-dot',
  tagline: 'Transport, schools, shops and hospitals — measured in minutes, not adjectives.',
  hi: { name: 'नेबरहुड मैप और दूरी', tagline: 'ट्रांसपोर्ट, स्कूल, बाज़ार, अस्पताल — मिनटों में, अंदाज़े में नहीं।' },
  personas: ['buyer-seller', 'tenant', 'sales-agent', 'rental-broker'],
  problem: {
    title: '"Very close to transport" can mean anything at all',
    body: 'The listing says walking distance. On the visit it turns out to be twenty-two minutes, with no pavement for most of it. How far the schools are, whether the shops stay open after dark — none of it is anywhere.',
    bullets: [
      'Distance is always described as "close", never given as a number',
      'There is no way to judge how the area feels after dark',
      'The real commute only becomes clear once you have signed'
    ]
  },
  solution: {
    title: 'A scorecard for every neighbourhood',
    body: 'The property\'s exact point on the map, with a scorecard around it — minutes to transport, to the nearest school, shops, hospital and cash machine. Plus water supply, power reliability and a night-safety rating. Numbers rather than adjectives.'
  },
  outcomes: [
    { metric: '6 landmarks', label: 'Measured around every property' },
    { metric: 'In minutes', label: 'Real distances, not "nearby"' },
    { metric: 'Night score', label: 'After-dark safety rated separately' }
  ],
  steps: [
    { title: 'Pin the property', body: 'Exact coordinates for every listing, not a vague area.' },
    { title: 'Scan the landmarks', body: 'Transport, schools, hospitals, shops, cash machines and bus stops — in walking minutes.' },
    { title: 'Score the utilities', body: 'Water supply pattern, backup power, and the area\'s outage history.' },
    { title: 'Rate the safety', body: 'Gated access, security presence and street lighting combine into a night-safety score.' }
  ],
  capabilities: [
    { icon: 'fa-train-subway', title: 'Transport walk time', body: 'Real walking minutes, not a straight line on a map.' },
    { icon: 'fa-school', title: 'Schools and colleges', body: 'The single biggest factor for families.' },
    { icon: 'fa-cart-shopping', title: 'Shops and delivery', body: 'Daily essentials and how long delivery takes.' },
    { icon: 'fa-droplet', title: 'Water supply', body: 'Continuous, scheduled or tankered — stated plainly.' },
    { icon: 'fa-plug-circle-bolt', title: 'Power reliability', body: 'Whether there is backup, and how often supply drops.' },
    { icon: 'fa-shield-halved', title: 'Night-safety score', body: 'Gating, security and lighting as one combined score.' }
  ],
  demo: { type: 'map' },
  faqs: [
    { q: 'Does the exact address become public?', a: 'No. The map shows an approximate circle. The full address is shared only once a visit is confirmed, to protect the owner\'s privacy.' },
    { q: 'Where do these distances come from?', a: 'The agent records them during verification, and they are cross-checked against map data.' }
  ],
  related: ['property-search', 'price-intelligence', 'video-tours']
},

{
  slug: 'price-intelligence',
  name: 'Price Intelligence',
  group: 'discover',
  icon: 'fa-chart-simple',
  tagline: 'The average here is 13,500 a month. This one is listed at 12,000 — and that is why.',
  hi: { name: 'प्राइस इंटेलिजेंस', tagline: 'इस इलाके का औसत किराया क्या है, और ये प्रॉपर्टी उससे कितनी सस्ती या महंगी है।' },
  personas: ['buyer-seller', 'tenant', 'landlord', 'rental-broker', 'sales-agent'],
  problem: {
    title: 'Nobody knows whether the price is fair',
    body: 'The renter cannot tell whether the asking price is high or normal for the building. The owner cannot tell why their property has sat empty for twenty days. Both are guessing, and both are losing money doing it.',
    bullets: [
      'Owners overprice and leave a property empty for a month',
      'Renters cannot negotiate because they have no idea what the baseline is',
      'Agents spend a week talking both sides into the same number'
    ]
  },
  solution: {
    title: 'Show everyone the real local rate',
    body: 'Every listing shows the median for that building and property size. Priced below it, the listing earns a "Below Market" badge; above it, an honest warning. The owner sees exactly the same number — which ends the pricing argument in about two minutes.'
  },
  outcomes: [
    { metric: 'Below/Above', label: 'A market badge on every listing' },
    { metric: 'Small cuts', label: 'Fill a vacancy in days rather than weeks' },
    { metric: 'Sales too', label: 'Rate-per-unit-area benchmarks for land and resale' }
  ],
  steps: [
    { title: 'Build the baseline', body: 'The median of all active and recently-let listings of that size in that area.' },
    { title: 'Compare the listing', body: 'How far above or below the median this one sits, as a percentage.' },
    { title: 'Suggest to the owner', body: 'If a property sits empty, a concrete number — not "try lowering it a bit".' },
    { title: 'Benchmark sales', body: 'Rate per unit area for land and resale, alongside the official guideline value.' }
  ],
  capabilities: [
    { icon: 'fa-scale-balanced', title: 'Market median', body: 'By building and property size. Measured, not estimated.' },
    { icon: 'fa-tag', title: 'Below-market badge', body: 'Well-priced properties stand out and get more visits.' },
    { icon: 'fa-lightbulb', title: 'Price suggestions', body: 'A specific figure for an empty property, not vague advice.' },
    { icon: 'fa-ruler-combined', title: 'Rate per unit area', body: 'A separate benchmark for properties being sold.' },
    { icon: 'fa-arrow-trend-up', title: 'Six-month trend', body: 'Which way prices in the area have actually moved.' },
    { icon: 'fa-handshake-angle', title: 'Negotiation range', body: 'A realistic band for the renter to work within.' }
  ],
  demo: { type: 'bar' },
  faqs: [
    { q: 'Where does this data come from?', a: 'Actual lettings and active listings on the platform. The more deals, the sharper the number. Where data is thin the page says "limited data" rather than inventing confidence.' },
    { q: 'Does showing this hurt owners?', a: 'It helps them. Two weeks of an empty property costs far more than a modest price cut, and filling it in three days is the cheaper outcome.' }
  ],
  related: ['vacancy-intelligence', 'compare-properties', 'resale-plots']
}

];
