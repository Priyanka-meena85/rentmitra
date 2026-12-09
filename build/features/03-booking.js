/** Group: booking — Visit, Token & Agreement */
module.exports = [

{
  slug: 'transparent-pricing',
  name: 'Total Move-in Cost',
  group: 'booking',
  icon: 'fa-receipt',
  tagline: 'Rent ₹12,000 nahi — shift karne ka poora kharcha ₹26,000 hai. Pehle hi dikhao.',
  priority: 1,
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: '₹12,000 wala flat asal me ₹26,000 maangta hai',
    body: 'Listing pe bada bada ₹12,000/month likha hai. Tenant budget bana leta hai. Phir agreement ke din pata chalta hai — 2 mahine deposit, ek mahina brokerage, maintenance alag, agreement charges alag. Deal wahin toot jaati hai, aur dono ka 3 hafta barbaad.',
    bullets: [
      'Deposit 1, 2 ya 3 mahine — kabhi pehle nahi bataya jaata',
      'Maintenance "included hai" bolke baad me alag maanga jaata hai',
      'Brokerage, agreement aur police verification ka kharcha hamesha surprise'
    ]
  },
  solution: {
    title: 'Pehli screen pe hi poora hisaab',
    body: 'Har listing pe ek breakdown card — rent, maintenance, security deposit, brokerage, agreement charges, aur neeche mota-mota TOTAL MOVE-IN COST. Jo tenant ye number dekhkar aage badhta hai, woh sach me serious hota hai. Yahi ek cheez aapko har dusre broker se alag kar deti hai.',
  },
  outcomes: [
    { metric: '₹26,000', label: 'Ek number, jo sach bolta hai' },
    { metric: '0 surprise', label: 'Agreement ke din koi nayi cheez nahi' },
    { metric: '2x', label: 'Serious tenants, time-waster kam' }
  ],
  steps: [
    { title: 'Owner har charge bharta hai', body: 'Listing banate waqt har line item alag — rent, maintenance, deposit months, brokerage. Blank chhodna allowed nahi.' },
    { title: 'Total auto-calculate', body: 'Platform jodh ke ek bada TOTAL dikhata hai. Chhupane ki koi jagah nahi.' },
    { title: 'Tenant slider ghumaye', body: 'Tenant deposit months badal ke dekh sakta hai total kaise badalta hai — negotiation se pehle hi clarity.' },
    { title: 'Agreement me wahi number', body: 'Jo total dikha tha, agreement me exactly wahi aata hai. Mismatch ho to token 100% refund.' }
  ],
  capabilities: [
    { icon: 'fa-list-ol', title: 'Line-by-line breakdown', body: 'Rent, maintenance, deposit, brokerage, agreement — sab alag.' },
    { icon: 'fa-indian-rupee-sign', title: 'Bada TOTAL number', body: 'Shift karne ka poora kharcha, ek line me.' },
    { icon: 'fa-percent', title: 'Zero brokerage badge', body: 'Jahan brokerage nahi, wahan bada green badge.' },
    { icon: 'fa-sliders', title: 'What-if calculator', body: 'Deposit 1 mahina ya 2 — total turant badalta hai.' },
    { icon: 'fa-file-shield', title: 'Agreement guarantee', body: 'Dikhaya gaya total hi agreement me. Warna refund.' },
    { icon: 'fa-share-nodes', title: 'Breakdown share', body: 'Poora hisaab WhatsApp pe, family discussion ke liye.' }
  ],
  demo: { type: 'movein-cost' },
  faqs: [
    { q: 'Agar owner baad me extra charge maange?', a: 'Agreement me dikhaya gaya total hi final hota hai. Extra maanga gaya to tenant ka token 100% refund hota hai aur owner ke trust score pe asar padta hai.' },
    { q: 'Brokerage har jagah hoti hai kya?', a: 'Nahi. Jahan zero brokerage hai wahan bada green badge lagta hai — aur wahi listings sabse zyada click hoti hain.' },
    { q: 'Deposit negotiate ho sakta hai?', a: 'Haan. Calculator me deposit months badal ke dekho total kitna hoga, phir usi number pe baat karo.' }
  ],
  related: ['token-lock', 'digital-agreement', 'compare-properties']
},

{
  slug: 'visit-booking',
  name: 'Visit Booking with Slots',
  group: 'booking',
  icon: 'fa-calendar-check',
  tagline: 'Calendar, slot, VISIT-ID aur agent ka naam-photo — WhatsApp pe confirm.',
  priority: 2,
  personas: ['tenant', 'rental-broker', 'resale-dealer'],
  problem: {
    title: '"Kal 11 baje aa jao" — aur kal koi nahi aata',
    body: 'Visit ka plan WhatsApp pe hota hai. Na koi ID, na reminder, na confirmation. Tenant pahunchta hai to chabi wala nahi hota. Agent waiting karta hai to tenant nahi aata. Dono ka din barbaad, dono ka bharosa kam.',
    bullets: [
      'Koi booking ID nahi — "maine to bola tha" wali situation',
      'Agent kaun aayega, kaisa dikhta hai, kuch pata nahi',
      'No-show ka koi record nahi, isliye aadat nahi sudharti'
    ]
  },
  solution: {
    title: 'Visit ko booking banao, baatcheet nahi',
    body: 'Tenant calendar se date aur slot chunta hai. Turant VISIT-ID generate hoti hai, WhatsApp pe confirmation jaata hai jisme agent ka naam, photo aur number hota hai. Visit se 2 ghante pehle auto-reminder. Visit ke baad tenant agent ko rating deta hai.'
  },
  outcomes: [
    { metric: 'VISIT-1024', label: 'Har visit ki apni ID' },
    { metric: '2 ghante', label: 'Pehle auto reminder dono ko' },
    { metric: '45%', label: 'Kam no-shows' }
  ],
  steps: [
    { title: 'Slot chuno', body: 'Calendar pe date, phir available time slots. Jo slot bhara hai woh grey.' },
    { title: 'VISIT-ID milti hai', body: 'Confirm karte hi ID generate — WhatsApp aur SMS dono pe.' },
    { title: 'Agent card', body: 'Kaun aayega — naam, photo, number aur uski rating. Ajnabi se nahi milna padta.' },
    { title: 'Visit ke baad rating', body: 'Visit complete mark hone pe tenant agent ko rate karta hai. Service quality measurable ban jaati hai.' }
  ],
  capabilities: [
    { icon: 'fa-calendar-days', title: 'Real calendar', body: 'Aaj se 14 din, har din ke available slots.' },
    { icon: 'fa-hashtag', title: 'VISIT-ID', body: 'Har booking ka unique number, dono ke paas.' },
    { icon: 'fa-id-badge', title: 'Agent ka card', body: 'Naam, photo, number aur rating pehle hi.' },
    { icon: 'fa-bell', title: 'Auto reminder', body: '2 ghante pehle WhatsApp, dono taraf.' },
    { icon: 'fa-route', title: 'Multi-property visit', body: 'Ek hi trip me 3 flat, slots back-to-back.' },
    { icon: 'fa-star', title: 'Post-visit rating', body: 'Agent ki service ka honest feedback.' }
  ],
  demo: { type: 'slots' },
  faqs: [
    { q: 'Tenant slot cancel kare to?', a: 'Ek tap me cancel. Slot turant free ho jaata hai aur agent ko notification chala jaata hai.' },
    { q: 'Ek din me kitne visit book ho sakte hain?', a: 'Plan pe depend karta hai. Starter me 10/din, Basic se upar unlimited.' },
    { q: 'Sale property ke site visit bhi isi se?', a: 'Haan — plot aur resale site visits bhi isi system me, bas form me sqft aur loan-interest ke field extra aate hain.' }
  ],
  related: ['token-lock', 'video-tours', 'broker-crm']
},

{
  slug: 'token-lock',
  name: 'Token Lock with Receipt',
  group: 'booking',
  icon: 'fa-lock',
  tagline: '₹2,000 token, instant PDF receipt, 24-ghante ka countdown aur likhit refund policy.',
  priority: 2,
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'Token dene ke baad tenant ko sirf dua hoti hai',
    body: 'Tenant ₹2,000 UPI karta hai. Badle me kuch nahi milta — na receipt, na likhit guarantee ki flat hold hai. Agle din pata chalta hai ki flat kisi aur ko de diya gaya. Paisa wapas maangne pe "aap ne hi late kiya".',
    bullets: [
      'Koi receipt nahi — payment ka proof sirf UPI screenshot',
      'Flat hold hai ya nahi, likhit kuch nahi',
      'Refund policy mooh-zubani, aur hamesha badal jaati hai'
    ]
  },
  solution: {
    title: 'Token ko contract banao',
    body: 'Payment hote hi 3 cheezein turant: PDF receipt WhatsApp pe, flat ka status "Locked" (listing pe dusron ko bhi dikhta hai), aur ek live countdown — "ye flat 24 ghante aapke liye locked hai". Refund policy receipt pe hi chhapi hoti hai: flat pasand nahi aaya to 24 ghante me 100% wapas.'
  },
  outcomes: [
    { metric: '24 ghante', label: 'Live countdown, flat sach me locked' },
    { metric: '100%', label: 'Refund, likhit policy receipt pe' },
    { metric: '10 second', label: 'Me PDF receipt WhatsApp pe' }
  ],
  steps: [
    { title: 'UPI se token', body: 'Tenant ₹2,000 UPI karta hai. Reference number system me record.' },
    { title: 'Instant receipt', body: 'PDF receipt generate — token amount, flat ID, refund policy, dono ke naam. WhatsApp pe turant.' },
    { title: 'Flat lock', body: 'Listing ka status "Locked" ho jaata hai. Doosra koi token nahi de sakta. Sabko dikhta hai.' },
    { title: 'Countdown aur refund', body: 'Timer chalta hai. Tenant aage badhe to token rent me adjust. Mana kare to 24h me 100% refund, apne aap process.' }
  ],
  capabilities: [
    { icon: 'fa-file-pdf', title: 'Instant PDF receipt', body: 'WhatsApp pe 10 second me, official format.' },
    { icon: 'fa-hourglass-start', title: 'Live countdown', body: 'Kitna time bacha, dono ko dikhta hai.' },
    { icon: 'fa-lock', title: 'Real listing lock', body: 'Status public — koi aur token nahi de sakta.' },
    { icon: 'fa-rotate-left', title: 'Likhit refund policy', body: 'Receipt pe hi chhapi, baad me badal nahi sakti.' },
    { icon: 'fa-right-left', title: 'Rent me adjust', body: 'Deal pakki to token pehle mahine ke rent me adjust.' },
    { icon: 'fa-bell', title: 'Expiry alert', body: '4 ghante bache to dono ko reminder.' }
  ],
  demo: { type: 'countdown' },
  faqs: [
    { q: 'Token refund kitne din me aata hai?', a: 'Policy 24 ghante ki hai aur refund usi UPI ID pe apne aap trigger hota hai. Bank ke hisaab se paisa 1-3 working days me dikhta hai.' },
    { q: 'Agar owner mana kar de token lene ke baad?', a: 'Tenant ko 100% refund milta hai, aur owner ke trust score pe penalty lagti hai. Ye record public hota hai.' },
    { q: '24 ghante kam hain, extend ho sakta hai?', a: 'Haan — tenant ek baar 24 ghante extend maang sakta hai. Owner approve kare to timer reset ho jaata hai.' },
    { q: 'Ye payment gateway hai kya?', a: 'Nahi. Token UPI se seedha jaata hai, platform payment collect nahi karta. Platform record, receipt aur lock manage karta hai.' }
  ],
  related: ['transparent-pricing', 'digital-agreement', 'visit-booking']
},

{
  slug: 'digital-agreement',
  name: 'Digital Rent Agreement',
  group: 'booking',
  icon: 'fa-file-signature',
  tagline: 'E-stamp, Aadhaar e-Sign, owner + tenant + witness — sab ghar baithe.',
  personas: ['tenant', 'landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Agreement ke liye 2 din aur 3 chakkar',
    body: 'Stamp paper lao, typist ke paas jao, owner ka time lo, tenant ka time lo, gawah dhoondo, notary ke chakkar lagao. 2 din, ₹1,500 aur bahut jhanjhat — har ek deal pe.',
    bullets: [
      'Owner aur tenant ka ek saath free hona hi sabse bada challenge',
      'Typist ki galtiyan baad me mehengi padti hain',
      'Agreement ki copy 6 mahine baad kisi ko nahi milti'
    ]
  },
  solution: {
    title: 'Poora agreement, ghar baithe, 20 minute me',
    body: 'Template platform pe already hai — jo rent, deposit aur policy listing me thi wahi auto-fill ho jaati hai. E-stamp online kharidta hai. Owner, tenant aur witness Aadhaar e-Sign se OTP daal ke sign karte hain. Final PDF teeno ke paas WhatsApp pe, aur hamesha portal me.'
  },
  outcomes: [
    { metric: '20 min', label: '2 din ki jagah' },
    { metric: '3 sign', label: 'Owner, tenant, witness — sab remote' },
    { metric: 'Hamesha', label: 'PDF portal me, kabhi gum nahi hota' }
  ],
  steps: [
    { title: 'Auto-fill', body: 'Listing ka rent, deposit, maintenance aur policy seedha agreement me. Typist ki galti ka chance zero.' },
    { title: 'E-stamp', body: 'Sahi value ka e-stamp paper online. Stamp number agreement pe print.' },
    { title: 'Aadhaar e-Sign', body: 'Teeno party ko link jaata hai. Aadhaar OTP se legally valid signature.' },
    { title: 'PDF delivery', body: 'Signed PDF WhatsApp pe teeno ko. Portal me permanent copy. Renewal reminder 30 din pehle.' }
  ],
  capabilities: [
    { icon: 'fa-stamp', title: 'Online e-stamp', body: 'Sahi denomination, stamp number agreement pe.' },
    { icon: 'fa-fingerprint', title: 'Aadhaar e-Sign', body: 'OTP based, legally valid.' },
    { icon: 'fa-users', title: 'Witness flow', body: 'Gawah bhi remote sign kar sakta hai.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Auto-fill from listing', body: 'Jo dikha tha wahi likha jaata hai.' },
    { icon: 'fa-pen-nib', title: 'Draw signature', body: 'Aadhaar na ho to canvas pe signature + ID proof.' },
    { icon: 'fa-calendar-xmark', title: 'Renewal alert', body: '30 din pehle dono ko reminder.' }
  ],
  demo: { type: 'agreement' },
  faqs: [
    { q: 'Ye court me valid hai?', a: 'Aadhaar e-Sign IT Act ke under legally valid electronic signature hai, aur e-stamp genuine stamp duty hai. Dono milke agreement valid banate hain.' },
    { q: 'Owner ke paas Aadhaar linked mobile nahi hai?', a: 'Phir draw-signature mode use hota hai — canvas pe signature plus ID proof upload. Thoda kam strong, par kaam chalta hai.' },
    { q: '11 mahine se zyada ka agreement?', a: 'Haan, par 12 mahine se upar registration mandatory ho jaata hai. System aapko warn karta hai aur registration ka process bata deta hai.' }
  ],
  related: ['police-verification', 'token-lock', 'move-in-checklist']
},

{
  slug: 'police-verification',
  name: 'Police Verification Auto-Fill',
  group: 'booking',
  icon: 'fa-building-shield',
  tagline: 'Tenant verification form apne aap bhara hua, bas print aur submit.',
  personas: ['landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Legal requirement jise sab ignore karte hain',
    body: 'Delhi-NCR me tenant police verification legally zaroori hai, par 90% log nahi karte — kyunki form lambi hai, thana door hai, aur kisi ko process pata nahi. Phir kuch galat hone pe poora ilzaam owner pe.',
    bullets: [
      'Form me 30 field, sab haath se bharni padti hain',
      'Owner ko pata hi nahi ki uski legal zimmedari hai',
      'Kuch galat ho jaaye to owner legally phansta hai'
    ]
  },
  solution: {
    title: 'Jo data already hai, usse form bhar do',
    body: 'Tenant ka naam, ID, permanent address, photo — sab onboarding me already liya ja chuka hai. Police verification form usi se auto-fill ho jaata hai. Owner sirf review karke print karta hai, ya online portal pe submit kar deta hai.'
  },
  outcomes: [
    { metric: '30 field', label: 'Apne aap bhare hue' },
    { metric: '2 minute', label: 'Review aur print' },
    { metric: 'Record', label: 'Submission ka proof portal me' }
  ],
  steps: [
    { title: 'Data already hai', body: 'Tenant onboarding me jo ID, photo aur address liya tha, wahi use hota hai.' },
    { title: 'Form generate', body: 'State ka sahi format chuno, form bhara hua PDF ban jaata hai.' },
    { title: 'Review & sign', body: 'Owner padhke sign kare. Galti ho to seedha edit.' },
    { title: 'Submit & record', body: 'Online portal pe submit ya thane me jama. Acknowledgement portal me save.' }
  ],
  capabilities: [
    { icon: 'fa-file-lines', title: 'State-wise format', body: 'Delhi, UP, Haryana — sahi form apne aap.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Auto-fill', body: 'Tenant data se 30 field bhare hue.' },
    { icon: 'fa-image-portrait', title: 'Photo & ID attach', body: 'Uploaded documents form ke saath.' },
    { icon: 'fa-print', title: 'Print-ready PDF', body: 'Sahi size, sahi margin, seedha print.' },
    { icon: 'fa-circle-check', title: 'Acknowledgement', body: 'Submission ka proof portal me permanently.' },
    { icon: 'fa-triangle-exclamation', title: 'Pending alert', body: 'Move-in ke 7 din baad tak na ho to reminder.' }
  ],
  demo: { type: 'form' },
  faqs: [
    { q: 'Platform police ko submit karta hai?', a: 'Nahi. Platform form bharta hai aur print/submit ready banata hai. Submission owner ko karni hoti hai — ye uski legal zimmedari hai.' },
    { q: 'PG ke har tenant ka karna padta hai?', a: 'Haan, legally har tenant ka. Isi liye PG owners ke liye bulk generate ka option hai — 20 tenants ka form ek click me.' }
  ],
  related: ['digital-agreement', 'move-in-checklist', 'tenant-portal']
},

{
  slug: 'move-in-checklist',
  name: 'Move-in & Move-out Checklist',
  group: 'booking',
  icon: 'fa-clipboard-check',
  tagline: 'Meter reading, inventory aur chabi handover ki photo — deposit ka jhagda khatam.',
  personas: ['tenant', 'landlord', 'pg-owner', 'rental-broker'],
  problem: {
    title: 'Deposit ka jhagda hamesha move-out pe hota hai',
    body: 'Owner kehta hai deewar pe nishan the nahi, ab hain. Tenant kehta hai pehle se the. Meter reading kisi ne note nahi ki. Nateeja — deposit ka 30% kat jaata hai aur rishta kharab.',
    bullets: [
      'Move-in ki halat ka koi record nahi hota',
      'Bijli ka final bill kiska, ye hamesha vivad',
      'Geyser, AC, almari — kya tha kya nahi, yaad pe chalta hai'
    ]
  },
  solution: {
    title: 'Dono taraf se photo, dono taraf se sign',
    body: 'Move-in ke din ek digital checklist — har kamre ki photo, meter ka close-up reading, inventory list (AC, geyser, fan, almari) aur chabi handover ki photo. Dono sign karte hain. Move-out pe wahi checklist side-by-side khulti hai. Jhagda karne ko kuch bachta hi nahi.'
  },
  outcomes: [
    { metric: 'Before/After', label: 'Har item ki do photo' },
    { metric: 'Meter', label: 'Reading timestamp ke saath' },
    { metric: '0 jhagda', label: 'Deposit settlement proof pe' }
  ],
  steps: [
    { title: 'Move-in capture', body: 'Har kamra, meter, aur inventory item — photo khinchte jao, app list banata jaata hai.' },
    { title: 'Dono sign', body: 'Owner aur tenant dono checklist pe digital sign karte hain. PDF dono ke paas.' },
    { title: 'Move-out compare', body: 'Nikalte waqt wahi checklist dobara. Side-by-side before/after.' },
    { title: 'Deposit settlement', body: 'Jo sach me badla hai sirf uska deduction. Baaki deposit turant wapas.' }
  ],
  capabilities: [
    { icon: 'fa-camera-retro', title: 'Room-wise photos', body: 'Har kamre ki condition, timestamp ke saath.' },
    { icon: 'fa-gauge', title: 'Meter reading photo', body: 'Bijli aur paani ka reading, close-up proof.' },
    { icon: 'fa-list-check', title: 'Inventory list', body: 'AC, geyser, fan, almari — kitne aur kis halat me.' },
    { icon: 'fa-key', title: 'Key handover proof', body: 'Kitni chabiyan di, photo ke saath.' },
    { icon: 'fa-images', title: 'Before/after view', body: 'Move-out pe side-by-side comparison.' },
    { icon: 'fa-file-invoice-dollar', title: 'Deposit calculation', body: 'Deduction sirf proof ke saath, line by line.' }
  ],
  demo: { type: 'checklist' },
  faqs: [
    { q: 'Kitni photos chahiye hoti hain?', a: 'Minimum har kamre ki ek, meter ki ek, aur chabi ki ek. Zyada ho to behtar — app suggest karta rehta hai.' },
    { q: 'Purane tenant jinka move-in checklist nahi tha?', a: 'Aaj ki date ka "current condition" checklist bana lo. Woh move-out ke liye baseline ban jaayega.' },
    { q: 'PG beds ke liye bhi?', a: 'Haan — bed level pe. Har bed ka almari, mattress aur fittings ka record alag.' }
  ],
  related: ['digital-agreement', 'vacate-management', 'maintenance-desk']
}

];
