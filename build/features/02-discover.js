/** Group: discover — Search & Discovery */
module.exports = [

{
  slug: 'property-search',
  name: 'Smart Search & Bachelor Filter',
  group: 'discover',
  icon: 'fa-magnifying-glass',
  tagline: 'Delhi-NCR ka sabse bada sawaal — "bachelor ko allow hai?" — ab ek filter hai.',
  personas: ['tenant', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Bachelor ko ghar dhoondhne me 40 call lagte hain',
    body: 'Har portal pe filter hai BHK ka, budget ka, furnishing ka. Par Delhi-NCR ki sabse badi dikkat — "bachelor allowed hai ya nahi" — uska koi filter nahi. Tenant 40 flat shortlist karta hai, 35 pe pehla hi sawaal "family hai?" aur baat khatam.',
    bullets: [
      'Bachelor, students aur working girls ko 80% listings se mana',
      'Non-veg allowed hai ya nahi, ye kabhi likha nahi hota',
      'Pet owners ke liye to koi option hi nahi'
    ]
  },
  solution: {
    title: 'Jo filter sach me chahiye, wahi do',
    body: 'Listing banate waqt owner se seedha poocha jaata hai: Family only, Bachelor allowed, Girls only, ya Sab allowed. Saath me non-veg, pet aur couple policy. Tenant pehle hi filter laga deta hai — jo 40 call lagte the, ab 4 lagte hain.'
  },
  outcomes: [
    { metric: '4 call', label: '40 ki jagah — bachelor tenants ke liye' },
    { metric: '9 filter', label: 'Jo kisi aur portal pe nahi milte' },
    { metric: 'Live', label: 'Keyword search, type karte hi results' }
  ],
  steps: [
    { title: 'Owner policy set kare', body: 'Listing ke waqt ek screen pe: kaun allowed hai, non-veg chalega, pet chalega, couple chalega.' },
    { title: 'Tenant filter lagaye', body: 'Chips pe tap — Bachelor Allowed + 1BHK + 12k tak + Furnished. Results turant.' },
    { title: 'Saved search', body: 'Match na mile to search save kar do. Naya flat aate hi WhatsApp pe alert.' },
    { title: 'Shortlist aur compare', body: 'Dil ka icon dabake wishlist, phir side-by-side compare.' }
  ],
  capabilities: [
    { icon: 'fa-users', title: 'Bachelor / Family / Girls', body: 'Delhi-NCR ka sabse zaroori filter, ab ek tap pe.' },
    { icon: 'fa-drumstick-bite', title: 'Non-veg policy', body: 'Pehle se saaf, baad me jhagda nahi.' },
    { icon: 'fa-paw', title: 'Pet friendly', body: 'Pet owners ke liye alag se filter.' },
    { icon: 'fa-bolt', title: 'Live keyword search', body: 'Type karte hi results — Indirapuram, metro ke paas, 10k.' },
    { icon: 'fa-bell', title: 'Saved search alerts', body: 'Naya matching flat aate hi WhatsApp pe khabar.' },
    { icon: 'fa-train-subway', title: 'Metro proximity', body: 'Metro se kitni door, filter me hi.' }
  ],
  demo: { type: 'search' },
  faqs: [
    { q: 'Owner jhooth bol de ki bachelor allowed hai to?', a: 'Agreement me yahi policy likhi jaati hai. Agar baad me mana kiya jaaye, tenant ka token 100% refund hota hai aur owner ke score pe asar padta hai.' },
    { q: 'Saved search alert kitni baar aayega?', a: 'Din me ek baar, sirf naye matches ka. Spam nahi.' },
    { q: 'Girls-only PG bhi isme aate hain?', a: 'Haan. PG beds aur flats dono ek hi search me, "Girls Only" filter dono pe lagta hai.' }
  ],
  related: ['compare-properties', 'price-intelligence', 'locality-map']
},

{
  slug: 'compare-properties',
  name: 'Side-by-Side Compare',
  group: 'discover',
  icon: 'fa-code-compare',
  tagline: 'Do flat, ek screen — rent, deposit, metro distance, total kharcha.',
  personas: ['tenant', 'rental-broker', 'resale-dealer'],
  problem: {
    title: 'Decision WhatsApp screenshots pe hota hai',
    body: 'Tenant 3 flat dekhta hai, phir ghar jaakar family ko screenshots bhejta hai. Kaun sasta pada, kis me deposit zyada hai, kaunsa metro ke paas hai — ye sab yaad se compare hota hai. Aur yaad hamesha galat hota hai.',
    bullets: [
      'Rent kam, par deposit dugna — ye baat baad me pata chalti hai',
      'Maintenance alag hai ya included, confusion',
      'Metro 5 min "bola gaya tha", nikla 20 min'
    ]
  },
  solution: {
    title: 'Numbers ko aamne-saamne rakho',
    body: 'Do ya teen flat select karo, ek table me sab kuch — monthly rent, deposit, maintenance, total move-in cost, metro walk, paani supply, bijli cut, allowed-for policy. Jo sasta lag raha tha, aksar nahi hota.'
  },
  outcomes: [
    { metric: '3 flats', label: 'Ek saath compare' },
    { metric: '12 points', label: 'Rent se lekar night-safety tak' },
    { metric: '1 tap', label: 'WhatsApp pe comparison share' }
  ],
  steps: [
    { title: 'Select karo', body: 'Listing card pe compare icon dabao. Neeche floating bar me count dikhega.' },
    { title: 'Compare kholo', body: 'Table khulti hai — har row ek factor, har column ek flat.' },
    { title: 'Winner highlight', body: 'Sabse sasta total move-in cost apne aap green me.' },
    { title: 'Family ko bhejo', body: 'Comparison ka image WhatsApp pe, decision ghar par ho jaaye.' }
  ],
  capabilities: [
    { icon: 'fa-table-columns', title: '3-way compare', body: 'Teen flat ek screen pe, scroll kiye bina.' },
    { icon: 'fa-indian-rupee-sign', title: 'Total cost row', body: 'Sirf rent nahi — shift karne ka poora kharcha.' },
    { icon: 'fa-trophy', title: 'Auto winner', body: 'Har row ka best value apne aap highlight.' },
    { icon: 'fa-train-subway', title: 'Distance compare', body: 'Metro, school, market — minutes me.' },
    { icon: 'fa-share-nodes', title: 'Share as image', body: 'WhatsApp friendly comparison card.' },
    { icon: 'fa-heart', title: 'Wishlist se compare', body: 'Saved flats me se seedha compare.' }
  ],
  demo: { type: 'compare' },
  faqs: [
    { q: 'Teen se zyada compare ho sakte hain?', a: 'Screen pe teen hi theek lagte hain. Chautha select karoge to pehla apne aap hat jaayega — aap chun sakte ho kaunsa.' },
    { q: 'Sale properties bhi compare hoti hain?', a: 'Haan — plot aur resale ke liye rate/sqft, loan EMI aur registry cost compare hota hai.' }
  ],
  related: ['property-search', 'transparent-pricing', 'price-intelligence']
},

{
  slug: 'locality-map',
  name: 'Locality Map & Distance',
  group: 'discover',
  icon: 'fa-map-location-dot',
  tagline: 'Metro, school, market, hospital — kitni door, minute me.',
  personas: ['tenant', 'resale-dealer', 'rental-broker'],
  problem: {
    title: '"Metro bilkul paas hai" ka matlab kuch bhi ho sakta hai',
    body: 'Listing me likha hota hai "walking distance from metro". Visit pe pata chalta hai ki walking distance 22 minute ka hai, woh bhi bina footpath ke. Bacchon ka school kitni door hai, raat ko market khula rehta hai ya nahi — kuch pata nahi.',
    bullets: [
      'Distance hamesha "paas" likha hota hai, number kabhi nahi',
      'Raat ki safety ka koi andaza nahi lagta',
      'Daily commute ka sach rent ke baad samajh aata hai'
    ]
  },
  solution: {
    title: 'Har property ka locality scorecard',
    body: 'Map pe property ka exact point, aur uske around ka scorecard — metro kitne minute, nearest school, market, hospital, ATM. Saath me paani supply, power cut aur night safety rating. Guess nahi, numbers.'
  },
  outcomes: [
    { metric: '6 landmark', label: 'Har property ke around measured' },
    { metric: 'Minute me', label: 'Distance, "paas hai" nahi' },
    { metric: 'Night score', label: 'Raat ki safety alag se rated' }
  ],
  steps: [
    { title: 'Property pin', body: 'Har listing ka exact lat-long, approximate area nahi.' },
    { title: 'Landmark scan', body: 'Metro, school, hospital, market, ATM, bus stop — walking minutes.' },
    { title: 'Utility score', body: 'Paani ka supply, power backup, power cut history.' },
    { title: 'Safety rating', body: 'Gated hai, guard hai, street light hai — night safety score.' }
  ],
  capabilities: [
    { icon: 'fa-train-subway', title: 'Metro walk time', body: 'Asli walking minutes, seedhi line nahi.' },
    { icon: 'fa-school', title: 'School & college', body: 'Family ke liye sabse bada factor.' },
    { icon: 'fa-cart-shopping', title: 'Market & delivery', body: 'Daily needs aur delivery time.' },
    { icon: 'fa-droplet', title: 'Paani supply', body: '24h, timed ya tanker — saaf likha.' },
    { icon: 'fa-plug-circle-bolt', title: 'Power cut record', body: 'Backup hai ya nahi, cut kitna aata hai.' },
    { icon: 'fa-shield-halved', title: 'Night safety score', body: 'Gated, guard, lighting ka combined score.' }
  ],
  demo: { type: 'map' },
  faqs: [
    { q: 'Exact address public ho jaayega?', a: 'Nahi. Map pe approximate circle dikhta hai. Exact address visit confirm hone ke baad hi share hota hai — owner ki privacy ke liye.' },
    { q: 'Ye distance kahan se aate hain?', a: 'Agent verification ke waqt record karta hai, aur map data se cross-check hota hai.' }
  ],
  related: ['property-search', 'price-intelligence', 'video-tours']
},

{
  slug: 'price-intelligence',
  name: 'Price Intelligence',
  group: 'discover',
  icon: 'fa-chart-simple',
  tagline: 'Is society me 2BHK ka average ₹13,500 hai. Ye flat ₹12,000 me sasta hai.',
  personas: ['tenant', 'landlord', 'rental-broker', 'resale-dealer'],
  problem: {
    title: 'Rent sahi hai ya zyada — kisi ko nahi pata',
    body: 'Tenant ko nahi pata ki ₹14,000 is society ke liye zyada hai ya normal. Owner ko nahi pata ki uska flat 20 din se khali kyun hai. Dono guess kar rahe hain, aur dono ka nuksaan ho raha hai.',
    bullets: [
      'Owner over-price karke mahine bhar flat khali rakhta hai',
      'Tenant bargain nahi kar paata kyunki base rate pata nahi',
      'Broker ko dono ko convince karne me hafta lag jaata hai'
    ]
  },
  solution: {
    title: 'Society ka asli rate sabko dikha do',
    body: 'Har listing pe uske society/locality ka average rent uss BHK ke liye. Flat sasta hai to green "Below Market" badge, mehenga hai to honest warning. Owner ko bhi wahi number dikhta hai — isliye pricing ki behas 2 minute me khatam ho jaati hai.'
  },
  outcomes: [
    { metric: 'Below/Above', label: 'Market badge har listing pe' },
    { metric: '₹500', label: 'Ki suggestion jo vacancy 3 din me bharti hai' },
    { metric: 'Sale bhi', label: 'Rate per sqft benchmark plots ke liye' }
  ],
  steps: [
    { title: 'Area baseline', body: 'Us locality aur BHK ki saari active + recently rented listings ka median.' },
    { title: 'Listing comparison', body: 'Ye flat us median se kitna upar/neeche, percentage me.' },
    { title: 'Owner suggestion', body: 'Flat zyada din khali rahe to concrete suggestion — "₹500 kam karo, 3 din me bhar jaayega".' },
    { title: 'Sale benchmark', body: 'Plot aur resale ke liye rate/sqft, circle rate ke saath.' }
  ],
  capabilities: [
    { icon: 'fa-scale-balanced', title: 'Market median', body: 'Society aur BHK wise, guess nahi.' },
    { icon: 'fa-tag', title: 'Below-market badge', body: 'Sasta flat turant dikhta hai, zyada visits aate hain.' },
    { icon: 'fa-lightbulb', title: 'Price suggestion', body: 'Khali flat pe concrete number, "thoda kam karo" nahi.' },
    { icon: 'fa-ruler-combined', title: 'Rate per sqft', body: 'Sale properties ke liye alag benchmark.' },
    { icon: 'fa-arrow-trend-up', title: 'Trend', body: 'Pichhle 6 mahine me area ka rent kidhar gaya.' },
    { icon: 'fa-handshake-angle', title: 'Bargain range', body: 'Tenant ko realistic negotiation range.' }
  ],
  demo: { type: 'bar' },
  faqs: [
    { q: 'Ye data kahan se aata hai?', a: 'Platform pe hui actual rentings aur active listings se. Jitni zyada deals, utna sahi number. Jahan data kam hai, wahan "limited data" likha aata hai — fake confidence nahi.' },
    { q: 'Owner ko ye dikhana nuksaan nahi?', a: 'Ulta fayda hai. 15 din khali flat ka nuksaan ₹6,000 hota hai. ₹500 kam karke 3 din me bhar jaana sasta sauda hai.' }
  ],
  related: ['vacancy-intelligence', 'compare-properties', 'resale-plots']
}

];
