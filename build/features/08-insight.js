/** Group: insight — Reports & Intelligence */
module.exports = [

{
  slug: 'reports-invoices',
  name: 'Reports, Invoices & Export',
  group: 'insight',
  icon: 'fa-file-export',
  tagline: 'GST invoice PDF, receipt share, aur poora data Excel me.',
  personas: ['landlord', 'pg-owner', 'builder', 'rental-broker'],
  problem: {
    title: 'CA har saal wahi sawaal poochta hai, aur jawab kahin nahi hota',
    body: 'Saal ke end me CA maangta hai — kitna rent aaya, kitna kharcha hua, receipts kahan hain. Owner purane WhatsApp chats scroll karta hai. Do din lagte hain, aur phir bhi aadha data nahi milta.',
    bullets: [
      'Receipts WhatsApp chat me kho jaati hain',
      'GST invoice banane ka koi tarika nahi',
      'Excel me data nikalna possible hi nahi'
    ]
  },
  solution: {
    title: 'Har record, nikalne layak format me',
    body: 'Har bill ka proper PDF invoice, chaho to GST details ke saath. Har payment ki receipt jo ek tap me WhatsApp pe. Billing report month aur status se filter, aur poora data Excel me export. CA ko 2 din ki jagah 2 minute me sab mil jaata hai.'
  },
  outcomes: [
    { metric: 'PDF', label: 'GST-ready invoice har bill ka' },
    { metric: 'Excel', label: 'Export Basic plan se upar' },
    { metric: 'Month-wise', label: 'Billing report, status filter ke saath' }
  ],
  steps: [
    { title: 'Invoice generate', body: 'Kisi bhi bill se PDF invoice. GST number aur details optional.' },
    { title: 'Receipt share', body: 'Payment record karte hi receipt — paid aur remaining ke saath, WhatsApp pe.' },
    { title: 'Report filter', body: 'Mahina, property, status — jo chahiye woh view banao.' },
    { title: 'Excel export', body: 'Filtered data Excel me. CA ko seedha bhej do.' }
  ],
  capabilities: [
    { icon: 'fa-file-pdf', title: 'GST invoice', body: 'Proper format, GST details optional.' },
    { icon: 'fa-share-nodes', title: 'Share via WhatsApp', body: 'Bill aur receipt image, installed app se.' },
    { icon: 'fa-file-excel', title: 'Excel export', body: 'Basic plan se upar available.' },
    { icon: 'fa-calendar', title: 'Monthly billing report', body: 'Month aur status wise.' },
    { icon: 'fa-chart-pie', title: 'Occupancy report', body: 'Kitna bhara, kitna khali, kab se.' },
    { icon: 'fa-clock-rotate-left', title: 'Payment history', body: 'Har tenant ka poora record, export-ready.' }
  ],
  demo: { type: 'report' },
  faqs: [
    { q: 'GST zaroori hai?', a: 'Nahi, optional hai. GST number daaloge to invoice me aa jaayega, warna simple invoice banega.' },
    { q: 'Excel export kis plan me hai?', a: 'Basic plan se upar. Starter me PDF aur share available hai, Excel nahi.' }
  ],
  related: ['monthly-billing', 'expense-tracker', 'owner-payouts']
},

{
  slug: 'vacancy-intelligence',
  name: 'Vacancy Loss Intelligence',
  group: 'insight',
  icon: 'fa-house-circle-exclamation',
  tagline: '"Flat 302, 15 din khali = ₹6,000 nuksaan. Rent ₹500 kam karo, 3 din me bhar jaayega."',
  personas: ['landlord', 'rental-broker', 'pg-owner', 'builder'],
  problem: {
    title: 'Khali flat ka dard dikhta nahi, isliye kuch hota nahi',
    body: 'Flat khali hai. Owner ko lagta hai "mil jaayega kisi din". Usko ye nahi dikhta ki har beete din ₹400 ja rahe hain. Do mahine baad woh rent kam karta hai — tab tak ₹24,000 ja chuke hote hain.',
    bullets: [
      'Vacancy ka nuksaan kabhi rupay me nahi dikhta',
      'Rent kam karne ka decision bahut der se hota hai',
      'Kitna kam karna hai, iska koi data nahi'
    ]
  },
  solution: {
    title: 'Nuksaan rupay me dikhao, aur solution bhi do',
    body: 'Har khali property pe ek red alert — kitne din khali, aur ab tak kitna nuksaan. Saath me market data se concrete suggestion: itna rent kam karo, itne din me bhar jaayega. Aur ek button jo woh change kar deta hai. Rona nahi, solution.'
  },
  outcomes: [
    { metric: '₹400/din', label: 'Nuksaan, roz update hota hua' },
    { metric: 'Concrete', label: 'Suggestion — number ke saath' },
    { metric: '1 tap', label: 'Rent update ya boost' }
  ],
  steps: [
    { title: 'Vacancy detect', body: 'Flat vacant hote hi counter shuru.' },
    { title: 'Loss calculate', body: 'Khali din × daily rent = ab tak ka nuksaan.' },
    { title: 'Market compare', body: 'Area ke median se compare — flat mehenga to nahi?' },
    { title: 'Action suggest', body: 'Rent kam karo, ya boost lo. Button wahin pe.' }
  ],
  capabilities: [
    { icon: 'fa-stopwatch', title: 'Vacancy counter', body: 'Kitne din khali, live.' },
    { icon: 'fa-indian-rupee-sign', title: 'Loss in rupees', body: 'Roz badhta hua nuksaan.' },
    { icon: 'fa-scale-balanced', title: 'Market comparison', body: 'Median se kitna upar.' },
    { icon: 'fa-lightbulb', title: 'Price suggestion', body: 'Exact amount aur expected days.' },
    { icon: 'fa-rocket', title: 'Boost suggestion', body: 'Rent kam nahi karna? Boost lo.' },
    { icon: 'fa-bell', title: 'Escalating alerts', body: '7, 15, 30 din pe alert tez hota jaata hai.' }
  ],
  demo: { type: 'vacancy' },
  faqs: [
    { q: 'Suggestion kitna sahi hota hai?', a: 'Woh us area ke actual rentings pe based hota hai. Jahan data kam hai, wahan suggestion ke saath "limited data" likha aata hai — guess ko sach ki tarah pesh nahi kiya jaata.' },
    { q: 'Rent kam karna hi padega?', a: 'Nahi. Boost lena, photos sudharna ya policy loosen karna — teeno alternatives suggest hote hain.' }
  ],
  related: ['price-intelligence', 'owner-dashboard', 'subscription-plans']
}

];
