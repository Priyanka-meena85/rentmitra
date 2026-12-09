/** Group: sales — Resale, Plots & Deals */
module.exports = [

{
  slug: 'resale-plots',
  name: 'Resale, Plots & Buildings',
  group: 'sales',
  icon: 'fa-signs-post',
  tagline: 'Plot, kothi, builder floor aur apartment ki sale — rate/sqft, EMI aur registry cost.',
  personas: ['resale-dealer', 'rental-broker', 'builder'],
  problem: {
    title: 'Sale ka business rental tools me fit nahi hota',
    body: 'Jo broker rent bhi karta hai aur sale bhi, uske paas sale ke liye kuch hai hi nahi. Plot ka rate per sqft, buyer ka loan, registry aur stamp duty ka kharcha, site visit — sab WhatsApp aur diary pe chalta hai.',
    bullets: [
      'Sale listing me rent ke field bekaar hain',
      'Buyer ka sabse bada sawaal — EMI kitni banegi — ka jawab nahi',
      'Registry, stamp duty aur brokerage ka total kabhi pehle nahi milta'
    ]
  },
  solution: {
    title: 'Sale ke liye alag listing type',
    body: 'Sale listings me rate per sqft, total area, plot facing, road width, khasra/registry details aur possession status. Buyer ke liye built-in EMI calculator — down payment aur interest rate ghumao, monthly EMI turant. Aur "Total Buying Cost" — price plus stamp duty plus registry plus brokerage.'
  },
  outcomes: [
    { metric: '4 type', label: 'Plot, kothi, builder floor, apartment' },
    { metric: 'EMI', label: 'Buyer ko turant monthly number' },
    { metric: 'Total cost', label: 'Stamp duty aur registry ke saath' }
  ],
  steps: [
    { title: 'Sale listing banao', body: 'Property type chuno — plot, kothi, floor ya apartment. Fields apne aap badal jaate hain.' },
    { title: 'Rate aur area', body: 'Rate per sqft aur total area. Price auto-calculate, ya direct price daalo.' },
    { title: 'Buyer EMI dekhe', body: 'Down payment aur interest slider. EMI aur total interest turant.' },
    { title: 'Site visit aur deal', body: 'Wahi visit booking system. Deal close pe commission tracker me entry.' }
  ],
  capabilities: [
    { icon: 'fa-ruler-combined', title: 'Rate per sqft', body: 'Area × rate, ya direct price. Dono chalega.' },
    { icon: 'fa-calculator', title: 'EMI calculator', body: 'Down payment, tenure, interest — live EMI.' },
    { icon: 'fa-stamp', title: 'Registry & stamp duty', body: 'State-wise estimate, total buying cost me jodta hai.' },
    { icon: 'fa-compass', title: 'Plot details', body: 'Facing, road width, corner plot, khasra number.' },
    { icon: 'fa-key', title: 'Possession status', body: 'Ready, under-construction ya plot — saaf.' },
    { icon: 'fa-chart-simple', title: 'Area benchmark', body: 'Is sector ka average rate/sqft.' }
  ],
  demo: { type: 'emi' },
  faqs: [
    { q: 'Rent aur sale listing ek hi jagah?', a: 'Haan, ek hi dashboard me — par type se filter ho jaati hain. Sale listing me rent ke fields dikhte hi nahi.' },
    { q: 'Stamp duty ka number exact hota hai?', a: 'Estimate hota hai, state ke current rate se. Final number registry office pe hi confirm hota hai — isliye page pe clearly "estimated" likha rehta hai.' },
    { q: 'Loan apply bhi ho sakta hai?', a: 'Abhi nahi. EMI calculator aur lender ka contact share hota hai. Direct loan application roadmap me hai.' }
  ],
  related: ['broker-crm', 'price-intelligence', 'visit-booking']
},

{
  slug: 'broker-crm',
  name: 'Broker CRM & Commission',
  group: 'sales',
  icon: 'fa-chart-gantt',
  tagline: 'Lead se deal tak pipeline, aur har deal ka commission ka hisaab.',
  personas: ['rental-broker', 'resale-dealer', 'builder'],
  problem: {
    title: 'Lead WhatsApp me hai, commission diary me, follow-up kahin nahi',
    body: 'Din me 20 enquiry aati hain. Teen din baad broker ko yaad hi nahi ki kisne kya poocha tha. Jo deal ho jaati hai uska commission kab aaya, kitna pending hai — ye bhi diary me, aur diary hamesha adhoori hoti hai.',
    bullets: [
      'Lead follow-up sirf yaad pe, isliye 60% lead marr jaati hai',
      'Kaunsa lead kis stage pe hai, pata nahi',
      'Commission pending hai ya mil gaya — har mahine confusion'
    ]
  },
  solution: {
    title: 'Pipeline aur ledger, dono ek jagah',
    body: 'Har enquiry ek lead banti hai aur pipeline me stage ke hisaab se move hoti hai — New → Visit Done → Token Done → Agreement Done → Rented/Sold. Har stage pe auto follow-up reminder. Deal close hote hi commission entry apne aap, received aur pending ke saath.'
  },
  outcomes: [
    { metric: '5 stage', label: 'New se Rented/Sold tak' },
    { metric: 'Auto', label: 'Follow-up reminder har stage pe' },
    { metric: 'Ledger', label: 'Commission received vs pending' }
  ],
  steps: [
    { title: 'Lead capture', body: 'Website form, WhatsApp message ya manual entry — sab lead ban jaati hai.' },
    { title: 'Pipeline move', body: 'Drag karke stage badlo. Har stage ka apna follow-up reminder.' },
    { title: 'Deal close', body: 'Agreement ya sale complete hote hi deal close.' },
    { title: 'Commission track', body: 'Brokerage amount, kitna mila, kitna pending — ledger me.' }
  ],
  capabilities: [
    { icon: 'fa-diagram-project', title: 'Visual pipeline', body: 'Kanban board, har stage ka count.' },
    { icon: 'fa-inbox', title: 'Auto lead capture', body: 'Website aur WhatsApp se seedha pipeline me.' },
    { icon: 'fa-bell', title: 'Follow-up reminders', body: 'Stage ke hisaab se, apne aap.' },
    { icon: 'fa-indian-rupee-sign', title: 'Commission ledger', body: 'Deal date, amount, received, pending.' },
    { icon: 'fa-user-tag', title: 'Lead source', body: 'Kahan se aaya — website, WhatsApp, reference.' },
    { icon: 'fa-chart-line', title: 'Conversion rate', body: 'Kitne lead se kitni deal, stage-wise.' }
  ],
  demo: { type: 'pipeline' },
  faqs: [
    { q: 'WhatsApp se lead apne aap aa jaati hai?', a: 'Haan, n8n automation ke zariye. Koi WhatsApp pe message kare to lead apne aap pipeline me New stage pe aa jaati hai.' },
    { q: 'Team ke saath share ho sakta hai?', a: 'Business plan me multiple agent logins hain, har lead ka owner assign hota hai.' }
  ],
  related: ['whatsapp-automation', 'visit-booking', 'resale-plots']
},

{
  slug: 'subscription-plans',
  name: 'Owner Subscriptions & Boost',
  group: 'sales',
  icon: 'fa-crown',
  tagline: 'Owner ₹599/saal me apna rent manage kare. Listing boost ₹499 me 7 din top pe.',
  personas: ['rental-broker', 'landlord', 'pg-owner', 'builder'],
  problem: {
    title: 'Broker ki kamai sirf deal pe hai',
    body: 'Commission tabhi aata hai jab deal hoti hai. Deal nahi to income zero. Mahine ka kharcha fix hai, par income har mahine alag — aur isi wajah se broker ka business kabhi scale nahi karta.',
    bullets: [
      'Income purely transaction pe, koi recurring nahi',
      'Jo owner deal nahi karwa raha, usse koi kamai nahi',
      'Khali mahino me cash flow ka problem'
    ]
  },
  solution: {
    title: 'Recurring revenue add karo',
    body: 'Owner ko ₹599/saal ka subscription do jisme woh apne flats ka rent, bills aur tenants khud manage kare. Aur jo owner jaldi tenant chahta hai, usse ₹499 me 7-din ka listing boost becho. Deal ka commission waise ka waisa — ye upar se hai.'
  },
  outcomes: [
    { metric: '₹599', label: 'Per owner, per saal — recurring' },
    { metric: '₹499', label: 'Per boost, 7 din top placement' },
    { metric: '4 plan', label: 'Starter se Business tak' }
  ],
  steps: [
    { title: 'Plan chuno', body: 'Starter, Basic, Pro ya Business — properties aur features ke hisaab se.' },
    { title: 'Owner onboard', body: 'Owner khud sign up kare ya aap uske liye account banao.' },
    { title: 'Boost bechо', body: 'Khali flat wale owner ko boost suggest — dashboard se hi.' },
    { title: 'Renewal track', body: 'Expiry se 30 din pehle reminder, renewal apne aap suggest.' }
  ],
  capabilities: [
    { icon: 'fa-layer-group', title: '4 plans', body: 'Starter, Basic, Pro, Business — sab 1 saal validity.' },
    { icon: 'fa-rocket', title: 'Listing boost', body: '₹499 me 7 din top placement.' },
    { icon: 'fa-gift', title: 'Free listing', body: 'Basic listing hamesha free, boost optional.' },
    { icon: 'fa-bell', title: 'Renewal reminder', body: '30 din pehle, apne aap.' },
    { icon: 'fa-chart-line', title: 'MRR tracking', body: 'Kitna recurring revenue, kitna pending.' },
    { icon: 'fa-users-gear', title: 'Plan limits', body: 'Properties, reminders aur export plan ke hisaab se.' }
  ],
  demo: { type: 'plans' },
  faqs: [
    { q: 'Plan ki validity kitni hai?', a: 'Saare plans 1 saal ke hain. Monthly option abhi nahi hai — saal bhar ka lena hi sasta padta hai.' },
    { q: 'Plan upgrade beech saal me?', a: 'Haan. Bacha hua amount adjust ho jaata hai, sirf difference dena hota hai.' },
    { q: 'Boost ka asar kitna hota hai?', a: 'Boosted listings top pe dikhti hain aur average 3x zyada views milte hain. Guarantee nahi di jaati — ye placement hai, result nahi.' }
  ],
  related: ['owner-self-listing', 'vacancy-intelligence', 'owner-dashboard']
}

];
