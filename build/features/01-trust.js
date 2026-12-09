module.exports = [

/* ===================== TRUST & VERIFICATION ===================== */
{
  slug: 'verified-listings',
  name: 'Live Verified Listings',
  group: 'trust',
  icon: 'fa-circle-check',
  tagline: 'Har listing pe date-stamped verification photo aur verify karne wale ka naam.',
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'Online listing pe koi bharosa nahi karta',
    body: 'Tenant ko pata hi nahi chalta ki photo 2 saal purani hai ya flat already rent ho chuka hai. 10 me se 7 call isi baat pe band ho jaate hain — "bhai ye flat to gaya".',
    bullets: [
      'Photos edited ya kisi aur flat ki hoti hain',
      'Listing 3 mahine purani, flat kab ka rent ho gaya',
      'Owner asli hai ya sub-broker, confirm karne ka koi tarika nahi'
    ]
  },
  solution: {
    title: 'Verification ko dikhne wala banao, likhne wala nahi',
    body: 'Har property pe ek live verification record chipakta hai — kis din, kisne, kahan khade hokar verify kiya. Photo pe date stamp burn hota hai, isliye purani photo dobara use nahi ho sakti. Owner ka ID-verified tick alag se dikhta hai.'
  },
  outcomes: [
    { metric: '7 din', label: 'Max verification age — uske baad badge grey' },
    { metric: '100%', label: 'Listings pe verifier ka naam aur number' },
    { metric: '3x', label: 'Zyada visit requests verified listings pe' }
  ],
  steps: [
    { title: 'Site pe jaakar verify', body: 'Agent flat pe pahunchta hai, app se photo kheenchta hai. GPS aur time app khud record karta hai — manually set nahi ho sakta.' },
    { title: 'Date stamp burn', body: 'Photo pe tareekh aur locality permanently print ho jaati hai. Crop ya reuse karne pe stamp dikhta rahega.' },
    { title: 'Owner ID check', body: 'Owner ka Aadhaar ya RERA number ek baar verify hota hai. Uske baad uski saari listings pe verified-owner tick lag jaata hai.' },
    { title: 'Badge expire', body: '7 din baad badge khud grey ho jaata hai aur re-verify ka reminder agent ko chala jaata hai. Purani listing silently zinda nahi rehti.' }
  ],
  capabilities: [
    { icon: 'fa-camera', title: 'Date-stamped photos', body: 'Har photo pe burn-in tareekh. Purani photo recycle karna namumkin.' },
    { icon: 'fa-location-dot', title: 'GPS-tagged visit', body: 'Verification tabhi count hoti hai jab agent sach me property pe ho.' },
    { icon: 'fa-id-card', title: 'Owner ID verified', body: 'Aadhaar ya RERA ek baar, phir har listing pe tick.' },
    { icon: 'fa-user-check', title: 'Verifier ka naam', body: 'Kisne verify kiya, uska naam, photo aur number listing pe.' },
    { icon: 'fa-hourglass-half', title: '7-din expiry', body: 'Badge apne aap grey. Stale listing apne aap neeche.' },
    { icon: 'fa-flag', title: 'Report listing', body: 'Tenant ek tap me galat listing report kare, 24h me review.' }
  ],
  demo: { type: 'verify' },
  faqs: [
    { q: 'Agar owner Aadhaar share nahi karna chahta?', a: 'Koi dikkat nahi. Woh RERA registration, property tax receipt ya electricity bill se bhi verify kar sakta hai. Listing phir bhi live hogi — bas "ID Verified" ki jagah "Document Verified" tick aayega.' },
    { q: 'Photo pe date stamp hata sakte hain?', a: 'Nahi. Stamp image me burn hota hai, overlay nahi hai. Isi wajah se tenant usko trust karta hai.' },
    { q: 'Verification kitni baar karni padegi?', a: 'Jab tak flat available hai, har 7 din. Rent hote hi listing archive ho jaati hai, to re-verify ki zarurat khatam.' }
  ],
  related: ['video-tours', 'trust-score', 'real-reviews']
},

{
  slug: 'video-tours',
  name: '360° & Live Video Tours',
  group: 'trust',
  icon: 'fa-video',
  tagline: 'Ghar baithe poora flat ghoomo, ya agent ke saath live video call pe dekho.',
  personas: ['tenant', 'rental-broker', 'resale-dealer'],
  problem: {
    title: 'Photo dekhkar visit, visit karke nirasha',
    body: 'Tenant 3 ghante travel karke pahunchta hai aur 4 minute me samajh jaata hai ki ye flat uske kaam ka nahi. Agent ka din barbaad, tenant ka bharosa khatam.',
    bullets: [
      'Wide-angle photo kamre ko dugna bada dikhati hai',
      'Seeliyan, damp aur bahar ka view photo me kabhi nahi aata',
      'Bachelor ko pata hi nahi chalta ki society allow karti hai ya nahi'
    ]
  },
  solution: {
    title: 'Visit se pehle hi sach dikha do',
    body: '360° tour me tenant khud kamra ghoom ke dekhta hai — corner, chhat, bathroom, balcony se view. Aur agar phir bhi shak ho, "Live Video Tour" button dabake agent ke saath real-time call pe jo chahe dikhwa sakta hai.'
  },
  outcomes: [
    { metric: '60%', label: 'Kam bekaar site visits' },
    { metric: '4 min', label: 'Average live tour, travel zero' },
    { metric: '2.5x', label: 'Token conversion tour dekhne ke baad' }
  ],
  steps: [
    { title: '360° capture', body: 'Agent phone ghumakar har kamre ka 360 shot leta hai. Koi special camera nahi chahiye.' },
    { title: 'Tenant khud ghoome', body: 'Drag karke corner tak dekhe, room se room jaaye, chhat aur bahar ka view bhi.' },
    { title: 'Live call request', body: 'Shak ho to "Live Tour" dabaye. Agent ko slot request jaati hai, confirm hote hi video call.' },
    { title: 'Recording save', body: 'Live tour ki recording tenant ke portal me save rehti hai — baad me family ko dikhane ke liye.' }
  ],
  capabilities: [
    { icon: 'fa-panorama', title: '360° room tour', body: 'Har kamre ka full sphere. Phone se shoot, koi hardware nahi.' },
    { icon: 'fa-phone-volume', title: 'Live video tour', body: 'Agent ke saath real-time call — jo poochho woh dikhaye.' },
    { icon: 'fa-clock', title: 'Slot request', body: 'Tenant apna time chune, agent confirm kare. Dono ka time bache.' },
    { icon: 'fa-floppy-disk', title: 'Tour recording', body: 'Call ki recording portal me, family se discuss karne ke liye.' },
    { icon: 'fa-sun', title: 'Daylight marker', body: 'Tour kis time shoot hua — subah ya shaam — saaf likha.' },
    { icon: 'fa-share-nodes', title: 'WhatsApp share', body: 'Tour ka link seedha WhatsApp pe, bina app install kiye khulta hai.' }
  ],
  demo: { type: 'tour' },
  faqs: [
    { q: '360 shoot karne ke liye special camera chahiye?', a: 'Nahi. Normal smartphone se ho jaata hai — app guide karta hai ki kahan khade hona hai aur kitna ghoomna hai.' },
    { q: 'Live tour ke liye tenant ko app download karna padega?', a: 'Nahi. Link browser me khulta hai. WhatsApp pe bhejo, tap karo, call shuru.' },
    { q: 'Internet slow ho to?', a: 'Live tour apne aap audio + slow-frame mode pe aa jaata hai, call toot ti nahi.' }
  ],
  related: ['verified-listings', 'visit-booking', 'locality-map']
},

{
  slug: 'trust-score',
  name: 'Tenant & Owner Trust Score',
  group: 'trust',
  icon: 'fa-star-half-stroke',
  tagline: 'Dono taraf ka score — tenant ka bhi, owner ka bhi. Fraud apne aap kam.',
  personas: ['tenant', 'landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Bharosa sirf ek taraf se maanga jaata hai',
    body: 'Owner tenant se police verification, salary slip aur 3 reference maangta hai. Tenant ke paas owner ko parakhne ka kuch nahi — deposit wapas milega ya nahi, ye sirf dua ka maamla hai.',
    bullets: [
      'Deposit ka 30-40% katne ka chalan aam hai',
      'Achhe tenant ko bhi har baar zero se bharosa banana padta hai',
      'Defaulter tenant doosri colony me aaram se ghar le leta hai'
    ]
  },
  solution: {
    title: 'Dono ka record, dono ko dikhe',
    body: 'Tenant ka score banta hai time pe rent, flat ki halat aur notice period se. Owner ka score banta hai deposit wapsi ki speed, repair response time aur agreement honesty se. Dono scores public hain — aur isi wajah se dono behave karte hain.'
  },
  outcomes: [
    { metric: '2 taraf', label: 'Tenant aur Owner, dono ka score' },
    { metric: '5 signal', label: 'Har score behind 5 measurable cheezein' },
    { metric: '18 din', label: 'Average deposit refund, score aane ke baad' }
  ],
  steps: [
    { title: 'Behaviour record', body: 'Rent kab aaya, complaint kab solve hui, deposit kab laut — sab platform pe already record hai.' },
    { title: 'Score calculate', body: 'Har mahine score refresh. Ek bura mahina sab kharab nahi karta — 12 mahine ka rolling average.' },
    { title: 'Dono ko dikhe', body: 'Tenant listing pe owner ka score dekhta hai. Owner application pe tenant ka score dekhta hai.' },
    { title: 'Dispute window', body: 'Galat rating lage to 7 din me dispute. Dono side ka proof dekhkar correction.' }
  ],
  capabilities: [
    { icon: 'fa-clock-rotate-left', title: 'On-time rent record', body: 'Kitne mahine time pe, kitne late — bina naam uchhale.' },
    { icon: 'fa-hand-holding-dollar', title: 'Deposit refund speed', body: 'Owner ne kitne din me deposit lautaya, average dikhta hai.' },
    { icon: 'fa-screwdriver-wrench', title: 'Repair response', body: 'Complaint se solution tak ka average time.' },
    { icon: 'fa-broom', title: 'Property condition', body: 'Move-out inventory photos se condition rating.' },
    { icon: 'fa-scale-balanced', title: 'Dispute window', body: '7 din ka fair window, dono taraf proof ke saath.' },
    { icon: 'fa-shield', title: 'Portable score', body: 'Tenant apna achha score agle ghar pe le jaata hai.' }
  ],
  demo: { type: 'score' },
  faqs: [
    { q: 'Naya tenant hai, score kahan se aayega?', a: 'Naya tenant "Unrated" dikhta hai, 0 nahi. Pehle 3 mahine ke baad score banna shuru hota hai, isliye nayepan ki saza nahi milti.' },
    { q: 'Owner jaan bujh ke kam rating de to?', a: 'Rating sirf recorded events se banti hai — rent payment date, complaint log, inventory photo. Owner apni marzi se star nahi ghata sakta.' },
    { q: 'Score dusri jagah kaam aayega?', a: 'Haan, platform ke andar har listing pe. Tenant chahe to apna score PDF nikal ke bahar bhi dikha sakta hai.' }
  ],
  related: ['real-reviews', 'verified-listings', 'tenant-portal']
},

{
  slug: 'real-reviews',
  name: 'Verified Move-in Reviews',
  group: 'trust',
  icon: 'fa-comments',
  tagline: 'Review sirf us insaan ka jo sach me us flat me shift hua.',
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'Testimonials jo koi nahi padhta',
    body: '"Bahut achhi service — Rahul, Delhi" wale testimonials pe aaj koi bharosa nahi karta. Sab jaante hain ki ye khud likhe hote hain.',
    bullets: [
      'Naam aur photo stock images se',
      'Koi date nahi, koi property nahi, koi proof nahi',
      'Sab 5-star — yahi sabse bada red flag hai'
    ]
  },
  solution: {
    title: 'Review ko agreement se jodo',
    body: 'Review likhne ka option sirf us tenant ko milta hai jiska digital agreement us flat pe register hua hai. Review ke saath flat ka naam, move-in month aur verified badge dikhta hai. 3-star reviews bhi dikhte hain — isi se baaki 5-star sach lagte hain.'
  },
  outcomes: [
    { metric: 'Agreement-linked', label: 'Review tabhi, jab shift hua ho' },
    { metric: '30 din', label: 'Move-in ke baad review window khulti hai' },
    { metric: 'Sab visible', label: '2-star bhi dikhte hain, chhupaye nahi jaate' }
  ],
  steps: [
    { title: 'Agreement register', body: 'Digital agreement sign hote hi tenant-property link ban jaata hai.' },
    { title: '30 din baad invite', body: 'Shift ke 30 din baad WhatsApp pe review ka link. Pehle nahi — pehla hafta hamesha honeymoon hota hai.' },
    { title: 'Structured rating', body: 'Owner behaviour, flat condition, society, paani/bijli — alag-alag rating, ek overall star nahi.' },
    { title: 'Public with proof', body: 'Review pe "Verified move-in • Feb 2026 • Gaur City 1BHK" badge lagta hai.' }
  ],
  capabilities: [
    { icon: 'fa-file-contract', title: 'Agreement-gated', body: 'Bina agreement koi review nahi likh sakta. Fake impossible.' },
    { icon: 'fa-calendar-check', title: 'Move-in date dikhe', body: 'Review kis mahine ka hai, saaf likha.' },
    { icon: 'fa-sliders', title: 'Category ratings', body: 'Owner, flat, society, utilities — alag scores.' },
    { icon: 'fa-image', title: 'Photo reviews', body: 'Tenant apne shift ke baad ki asli photo laga sakta hai.' },
    { icon: 'fa-reply', title: 'Owner reply', body: 'Owner ek baar public reply de sakta hai — fair dono taraf.' },
    { icon: 'fa-eye', title: 'Negative bhi live', body: 'Kam rating hide nahi hoti. Isliye baaki pe bharosa banta hai.' }
  ],
  demo: { type: 'reviews' },
  faqs: [
    { q: 'Kya owner apna bura review hata sakta hai?', a: 'Nahi. Woh public reply de sakta hai, ya factual galti pe dispute raise kar sakta hai. Delete ka option kisi ke paas nahi.' },
    { q: 'Tenant anonymous reh sakta hai?', a: 'Haan — naam chhupa sakta hai, par "Verified move-in" badge aur month phir bhi dikhega.' },
    { q: 'Purane tenants jinka digital agreement nahi tha?', a: 'Unke liye ek alag "Legacy review" tag hai, jo clearly marked hota hai ki verification pending hai.' }
  ],
  related: ['trust-score', 'verified-listings', 'tenant-portal']
}

];
