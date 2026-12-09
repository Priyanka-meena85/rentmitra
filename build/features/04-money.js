/** Group: money — Rent, Billing & Payments */
module.exports = [

{
  slug: 'rent-collection',
  name: 'Rent Collection & Tracking',
  group: 'money',
  icon: 'fa-indian-rupee-sign',
  tagline: 'Collected, pending aur overdue — ek screen pe. Partial payment bhi.',
  priority: 3,
  personas: ['landlord', 'pg-owner', 'rental-broker', 'builder'],
  problem: {
    title: 'Rent ka hisaab diary aur yaadasht pe chalta hai',
    body: '12 tenants, 12 alag due dates, koi cash deta hai koi UPI, koi aadha deta hai. Mahine ke aakhir me owner ko khud nahi pata ki kitna aaya aur kisse kitna baaki hai. Puchne me sharam aati hai, na puchne me nuksaan.',
    bullets: [
      'Partial payment ka hisaab sabse zyada ulajhta hai',
      'Kaun overdue hai, ye 10 tarikh tak pata nahi chalta',
      'Cash liya tha ya nahi — ye bhi bhool jaata hai'
    ]
  },
  solution: {
    title: 'Har rupaya record, har bakaya dikhta hua',
    body: 'Har tenant ka bill, uspe kitna paid, kitna pending — live. Partial payment bhi theek se handle hota hai: ₹7,000 ka bill, ₹4,000 aaya, ₹3,000 pending saaf dikhta hai. Payment record karte hi receipt ban jaati hai jo WhatsApp pe chali jaati hai.'
  },
  outcomes: [
    { metric: '3 bucket', label: 'Collected / Pending / Overdue' },
    { metric: 'Partial', label: 'Aadha payment bhi sahi track' },
    { metric: '1 tap', label: 'Receipt WhatsApp pe' }
  ],
  steps: [
    { title: 'Bill banta hai', body: 'Har mahine tenant ka bill auto-generate — rent plus jo bhi charges hain.' },
    { title: 'Payment record', body: 'Paisa aaya? Cash, UPI ya bank — method chuno, amount daalo. Partial bhi chalega.' },
    { title: 'Balance update', body: 'Pending amount turant recalculate. Overdue apne aap red me.' },
    { title: 'Receipt share', body: 'Receipt image ya PDF, paid aur remaining dono ke saath, WhatsApp pe.' }
  ],
  capabilities: [
    { icon: 'fa-chart-pie', title: 'Collected / Pending / Overdue', body: 'Teen number jo har owner roz dekhna chahta hai.' },
    { icon: 'fa-coins', title: 'Partial payments', body: '₹7,000 ka bill, ₹4,000 aaya — hisaab fir bhi saaf.' },
    { icon: 'fa-money-bill-transfer', title: 'Cash / UPI / Bank', body: 'Method record hota hai. Bank verify nahi hota — ye method tag hai.' },
    { icon: 'fa-receipt', title: 'Instant receipt', body: 'Paid aur remaining, dono receipt pe.' },
    { icon: 'fa-clock-rotate-left', title: 'Payment history', body: 'Har tenant ka poora saal ek scroll me.' },
    { icon: 'fa-triangle-exclamation', title: 'Late fee', body: 'Due date ke baad auto ₹200 late fee, chaho to off.' }
  ],
  demo: { type: 'collection' },
  faqs: [
    { q: 'Kya rent apne aap collect ho jaata hai?', a: 'Nahi, aur ye saaf samajh lena zaroori hai. UPI select karne ka matlab sirf itna hai ki payment ka method UPI tha. Platform paisa transfer nahi karta aur bank transaction verify nahi karta — aap paisa milne ke baad record karte ho.' },
    { q: 'Late fee automatic lagti hai?', a: 'Default ₹200 due date ke baad, par aap har tenant ke liye band kar sakte ho ya amount badal sakte ho.' },
    { q: 'Ek tenant ke do kamre hain to?', a: 'Dono allotment ek hi tenant se judi rehti hain, aur bill combine ya alag — jo aap chaho.' }
  ],
  related: ['monthly-billing', 'whatsapp-automation', 'tenant-portal']
},

{
  slug: 'monthly-billing',
  name: 'Monthly Bill Generation',
  group: 'money',
  icon: 'fa-file-invoice',
  tagline: 'Rent + bijli + paani + maintenance + khaana + parking — ek bill me.',
  personas: ['pg-owner', 'landlord', 'builder'],
  problem: {
    title: 'Har mahine wahi calculator, wahi galtiyan',
    body: 'PG owner har mahine 40 tenants ka hisaab calculator pe karta hai. Rent plus bijli plus khaana plus laundry. Ek digit idhar-udhar, aur poora mahina argument me jaata hai.',
    bullets: [
      'Har tenant ke charges alag, yaad rakhna mushkil',
      'Bijli ka units har mahine badalta hai',
      'Bill WhatsApp pe type karke bhejna — 40 baar'
    ]
  },
  solution: {
    title: 'Ek baar set karo, har mahine ban jaayega',
    body: 'Tenant ka rent aur fixed charges ek baar set. Har mahine bill auto-draft ho jaata hai — aap sirf bijli ka reading daalo aur review karke generate kar do. Bill pe saaf breakdown: rent, bijli, maintenance, total, paid, remaining.'
  },
  outcomes: [
    { metric: '7 charge', label: 'Rent, bijli, paani, maintenance, khaana, parking, other' },
    { metric: 'Review', label: 'Generate karne se pehle preview' },
    { metric: 'Editable', label: 'Bani hui bill baad me edit ho sakti hai' }
  ],
  steps: [
    { title: 'Charges set karo', body: 'Har tenant ka rent aur fixed charges ek baar. Baad me badlo to agle mahine se lagega.' },
    { title: 'Reading daalo', body: 'Sirf bijli ka naya reading. Baaki sab already bharaa hua.' },
    { title: 'Review karo', body: 'Generate se pehle poora bill preview — total sahi lag raha hai?' },
    { title: 'Bhejo', body: 'Bill WhatsApp pe. Tenant portal me bhi dikhta hai.' }
  ],
  capabilities: [
    { icon: 'fa-layer-group', title: '7 charge heads', body: 'Rent, bijli, paani, maintenance, khaana, parking, other.' },
    { icon: 'fa-eye', title: 'Preview before generate', body: 'Galti generate hone se pehle pakdo.' },
    { icon: 'fa-pen', title: 'Edit after generate', body: 'Bani hui bill bhi theek ho sakti hai.' },
    { icon: 'fa-copy', title: 'Bulk generate', body: '40 tenants ka bill ek saath.' },
    { icon: 'fa-rupee-sign', title: 'Clear breakdown', body: 'Rent ₹6,000 + bijli ₹800 + maint ₹200 = ₹7,000.' },
    { icon: 'fa-file-pdf', title: 'PDF invoice', body: 'GST details ke saath, agar chahiye to.' }
  ],
  demo: { type: 'invoice' },
  faqs: [
    { q: 'Charges har mahine same rehte hain?', a: 'Fixed charges same, bijli har mahine reading se. Chaho to kisi mahine koi charge hata bhi sakte ho.' },
    { q: 'Bill generate karne ke baad galti mili?', a: 'Edit kar sakte ho. Edited bill pe revision note aa jaata hai, taki tenant ko bhi pata chale.' }
  ],
  related: ['electricity-billing', 'rent-collection', 'reports-invoices']
},

{
  slug: 'electricity-billing',
  name: 'Electricity Bill Calculator',
  group: 'money',
  icon: 'fa-bolt',
  tagline: 'Meter reading daalo ya seedhe units — per-unit rate se bill ban jaayega.',
  personas: ['pg-owner', 'landlord', 'builder'],
  problem: {
    title: 'Bijli ka hisaab har PG ka sabse bada jhagda hai',
    body: 'PG me 40 bed, har kamre ka alag meter, aur har mahine wahi behas — "maine itna use kiya hi nahi". Owner calculator pe multiply karta hai, kahin galti hoti hai, aur bharosa toot ta hai.',
    bullets: [
      'Purana aur naya reading yaad rakhna padta hai',
      'Per unit rate pe hamesha behas',
      'Reading ki koi photo nahi hoti, proof nahi hota'
    ]
  },
  solution: {
    title: 'Reading, rate aur photo — teeno record',
    body: 'Do tareeke: ya to purana aur naya meter reading daalo (system units khud nikal lega), ya seedhe units pata hain to wahi daal do. Per-unit rate aap set karte ho. Meter ki photo attach ho jaati hai — behas ki gunjaish khatam.'
  },
  outcomes: [
    { metric: '2 tareeke', label: 'Meter reading ya direct units' },
    { metric: 'Photo proof', label: 'Reading ki tasveer bill ke saath' },
    { metric: 'History', label: 'Pichhle mahino ka units trend' }
  ],
  steps: [
    { title: 'Mode chuno', body: 'Meter reading mode ya direct units mode.' },
    { title: 'Reading daalo', body: 'Purana reading already saved hai. Sirf naya daalo, units auto.' },
    { title: 'Rate lagao', body: 'Aapka per-unit rate. Ek baar set, har baar use.' },
    { title: 'Photo attach', body: 'Meter ki photo kheencho. Bill ke saath tenant ko bhi jaati hai.' }
  ],
  capabilities: [
    { icon: 'fa-gauge-high', title: 'Meter reading mode', body: 'Purana aur naya — units apne aap.' },
    { icon: 'fa-hashtag', title: 'Direct units mode', body: 'Units pata hain to seedha daalo.' },
    { icon: 'fa-camera', title: 'Reading photo', body: 'Proof bill ke saath attach.' },
    { icon: 'fa-sliders', title: 'Custom per-unit rate', body: 'Har property ka apna rate.' },
    { icon: 'fa-chart-line', title: 'Units trend', body: 'Pichhle 6 mahine ka consumption.' },
    { icon: 'fa-triangle-exclamation', title: 'Spike alert', body: 'Units achanak double ho to warning.' }
  ],
  demo: { type: 'electricity' },
  faqs: [
    { q: 'Common area ki bijli kaise baatein?', a: 'Common load ko sab tenants me barabar ya bed-count ke hisaab se baant sakte ho. Setting me option hai.' },
    { q: 'Sub-meter nahi hai to?', a: 'Phir fixed electricity charge laga sakte ho ya direct units mode me apna estimate daal sakte ho.' }
  ],
  related: ['monthly-billing', 'rent-collection', 'pg-bed-management']
},

{
  slug: 'expense-tracker',
  name: 'Property Expense Tracker',
  group: 'money',
  icon: 'fa-wallet',
  tagline: 'Repair, cleaning, staff, paani — kharcha category-wise, receipt ke saath.',
  personas: ['landlord', 'pg-owner', 'builder'],
  problem: {
    title: 'Rent to pata hai, bachaa kitna — ye kabhi pata nahi',
    body: 'Mahine me ₹80,000 rent aaya. Par plumber ko ₹1,500, safai wale ko ₹3,000, paani tanker ₹2,000 — ye sab cash me gaya aur kahin likha nahi gaya. Saal ke end me owner ko lagta hai paisa kam kyun hai.',
    bullets: [
      'Kharcha cash me jaata hai, record kahin nahi',
      'Kaunsi property pe kitna kharch hua, pata nahi',
      'Receipt gum ho jaati hai, tax ke waqt dikkat'
    ]
  },
  solution: {
    title: 'Har kharcha, category aur property ke saath',
    body: 'Amount, date, category aur chhota sa note — bas. Receipt ki photo ya PDF attach kar do. Kharcha ek property pe ya kai properties me baant do. Phir property-wise dekho: kitna rent aaya, kitna kharcha hua, kitna bacha.'
  },
  outcomes: [
    { metric: '7 category', label: 'Repair, cleaning, bijli, staff, maintenance, paani, other' },
    { metric: 'Receipt', label: 'Image ya PDF attach' },
    { metric: 'Property-wise', label: 'Aaya, gaya, bacha — teen number' }
  ],
  steps: [
    { title: 'Kharcha add karo', body: 'Amount, date, category, optional note aur room reference.' },
    { title: 'Receipt lagao', body: 'Photo kheencho ya PDF upload. Hamesha ke liye record.' },
    { title: 'Property allocate', body: 'Ek property pe ya kai me baant do — jaise society maintenance.' },
    { title: 'P&L dekho', body: 'Property, category ya date se filter. Received, spent, remaining.' }
  ],
  capabilities: [
    { icon: 'fa-tags', title: 'Category-wise', body: 'Repair, cleaning, bijli, staff, maintenance, paani, other.' },
    { icon: 'fa-paperclip', title: 'Receipt attach', body: 'Image ya PDF, hamesha mil jaayega.' },
    { icon: 'fa-share-nodes', title: 'Multi-property split', body: 'Ek kharcha kai properties me baantein.' },
    { icon: 'fa-filter', title: 'Smart filters', body: 'Property, category aur date range.' },
    { icon: 'fa-scale-unbalanced', title: 'Property-wise P&L', body: 'Rent aaya, kharcha gaya, bacha kitna.' },
    { icon: 'fa-circle-info', title: 'Rent se alag', body: '₹1,500 ka plumbing kharcha tenant ke bill me apne aap nahi judta.' }
  ],
  demo: { type: 'expense' },
  faqs: [
    { q: 'Kya expense tenant ke bill me add ho jaata hai?', a: 'Nahi. Expense records rent bills se bilkul alag hain. ₹1,500 ka plumbing repair tenant ke bill me apne aap ₹1,500 nahi jodta. Agar charge karna hai to bill me alag se daalna hoga.' },
    { q: 'Staff ki salary bhi isme?', a: 'Haan — "Staff" category me. Har mahine repeat karne ka option bhi hai.' }
  ],
  related: ['owner-payouts', 'reports-invoices', 'owner-dashboard']
},

{
  slug: 'owner-payouts',
  name: 'Owner Split & Payouts',
  group: 'money',
  icon: 'fa-money-bill-transfer',
  tagline: 'Do owner hain? Rent apne aap percentage ke hisaab se bat jaayega.',
  personas: ['landlord', 'rental-broker', 'builder'],
  problem: {
    title: 'Bhaiyon ke beech property ka hisaab rishte kharab karta hai',
    body: 'Ek flat, do bhai. Rent ek ke account me aata hai, phir aadha dusre ko dena hota hai. Repair ka kharcha kisne kiya, maintenance kisne bhara — har mahine wahi hisaab, aur har mahine thodi kadwahat.',
    bullets: [
      'Rent ek account me, batwara manually',
      'Kharcha kisne kiya, uska adjustment bhool jaata hai',
      'Koi statement nahi hota jo dono dekh sakein'
    ]
  },
  solution: {
    title: 'Percentage set karo, hisaab apne aap',
    body: 'Har property pe owners aur unka percentage set kar do. Rent aate hi split calculate ho jaata hai. Kharcha jisne kiya uska adjustment apne aap. Har owner ko apna monthly statement milta hai — same numbers, dono taraf.'
  },
  outcomes: [
    { metric: 'Auto split', label: 'Percentage ke hisaab se' },
    { metric: 'Expense adjust', label: 'Jisne kharcha kiya, usko credit' },
    { metric: 'Statement', label: 'Har owner ko apna, har mahine' }
  ],
  steps: [
    { title: 'Owners add karo', body: 'Property pe kitne owner, kiska kitna percentage.' },
    { title: 'Rent split', body: 'Rent record hote hi har owner ka share calculate.' },
    { title: 'Expense adjust', body: 'Jisne kharcha kiya uske share me credit, baaki ke share me deduct.' },
    { title: 'Payout statement', body: 'Mahine ke end me har owner ko clean statement — kitna banta hai.' }
  ],
  capabilities: [
    { icon: 'fa-percent', title: 'Custom percentage', body: '50-50, 60-40, teen owner — jo bhi.' },
    { icon: 'fa-calculator', title: 'Auto calculation', body: 'Har payment pe split turant.' },
    { icon: 'fa-right-left', title: 'Expense adjustment', body: 'Kharcha karne wale ko apne aap credit.' },
    { icon: 'fa-file-invoice', title: 'Monthly statement', body: 'Har owner ko PDF, same numbers.' },
    { icon: 'fa-clock-rotate-left', title: 'Payout history', body: 'Kab kitna diya, poora record.' },
    { icon: 'fa-user-lock', title: 'Owner login', body: 'Har owner sirf apna share dekhta hai.' }
  ],
  demo: { type: 'payout' },
  faqs: [
    { q: 'Paisa platform transfer karta hai?', a: 'Nahi. Platform hisaab karta hai aur statement banata hai. Transfer aap apne bank/UPI se karte ho, phir record kar dete ho.' },
    { q: 'Percentage beech saal me badle to?', a: 'Nayi percentage agle mahine se lagti hai. Purane mahine ka hisaab waise ka waisa rehta hai.' }
  ],
  related: ['expense-tracker', 'owner-dashboard', 'reports-invoices']
}

];
