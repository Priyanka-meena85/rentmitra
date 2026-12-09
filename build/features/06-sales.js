/** Group: sales — Sales, Land & Deals */
module.exports = [

{
  slug: 'resale-plots',
  name: 'Resale, Land & Buildings',
  group: 'sales',
  icon: 'fa-signs-post',
  tagline: 'Land, houses, floors and apartments for sale — rate per unit area, finance and closing costs.',
  hi: { name: 'रीसेल, प्लॉट और बिल्डिंग', tagline: 'ज़मीन, मकान, फ्लोर और अपार्टमेंट की बिक्री — रेट, ईएमआई और रजिस्ट्री खर्च।' },
  personas: ['buyer-seller', 'sales-agent', 'rental-broker', 'builder'],
  problem: {
    title: 'Sales work does not fit inside rental tools',
    body: 'An agent who handles both lettings and sales has nothing built for the sales half. Rate per unit area, the buyer\'s financing, registration and duty costs, site visits — all of it runs through messages and a notebook.',
    bullets: [
      'Rental fields are meaningless on a sale listing',
      'The buyer\'s first question — what will the monthly payment be — has no answer',
      'Registration, duty and fees are never totalled up in advance'
    ]
  },
  solution: {
    title: 'A listing type built for sales',
    body: 'Sale listings carry rate per unit area, total area, aspect, road width, title and registration details and possession status. Buyers get a built-in finance calculator: move the deposit and the interest rate and see the monthly payment immediately. And a "Total Buying Cost" that includes duty, registration and fees alongside the price.'
  },
  outcomes: [
    { metric: '4 types', label: 'Land, houses, floors and apartments' },
    { metric: 'Finance', label: 'An instant monthly figure for the buyer' },
    { metric: 'Total cost', label: 'Duty and registration included' }
  ],
  steps: [
    { title: 'Create the sale listing', body: 'Choose the property type and the fields change to match it.' },
    { title: 'Set rate and area', body: 'Rate per unit area and total area, or enter the price directly.' },
    { title: 'Let the buyer model it', body: 'Deposit and interest sliders show the monthly payment and total interest live.' },
    { title: 'Visit and close', body: 'The same visit booking system. Closing the deal creates a commission entry.' }
  ],
  capabilities: [
    { icon: 'fa-ruler-combined', title: 'Rate per unit area', body: 'Area times rate, or a direct price. Either works.' },
    { icon: 'fa-calculator', title: 'Finance calculator', body: 'Deposit, term and interest, with a live monthly figure.' },
    { icon: 'fa-stamp', title: 'Duty and registration', body: 'A regional estimate folded into total buying cost.' },
    { icon: 'fa-compass', title: 'Land details', body: 'Aspect, road width, corner position and title reference.' },
    { icon: 'fa-key', title: 'Possession status', body: 'Ready, under construction or bare land — stated plainly.' },
    { icon: 'fa-chart-simple', title: 'Area benchmark', body: 'The average rate per unit area nearby.' }
  ],
  demo: { type: 'emi' },
  faqs: [
    { q: 'Do rental and sale listings live together?', a: 'In one dashboard, filtered by type. Rental fields do not appear on a sale listing at all.' },
    { q: 'Is the duty figure exact?', a: 'It is an estimate at current regional rates, and the page says "estimated" clearly. The final figure is confirmed at the registration office.' },
    { q: 'Can a buyer apply for finance here?', a: 'Not yet. The calculator and the lender\'s contact are shared. Direct applications are on the roadmap.' }
  ],
  related: ['broker-crm', 'price-intelligence', 'visit-booking']
},

{
  slug: 'broker-crm',
  name: 'Agent CRM & Commission',
  group: 'sales',
  icon: 'fa-chart-gantt',
  tagline: 'A pipeline from first enquiry to closed deal, and the commission ledger that follows it.',
  hi: { name: 'एजेंट सीआरएम और कमीशन', tagline: 'लीड से डील तक पाइपलाइन, और हर डील का कमीशन हिसाब।' },
  personas: ['rental-broker', 'sales-agent', 'builder'],
  problem: {
    title: 'Leads live in chat, commission lives in a notebook, follow-up lives nowhere',
    body: 'Twenty enquiries a day. Three days later nobody remembers who asked what. When a deal does close, whether the commission arrived and how much is still owed sits in a notebook — and the notebook is always incomplete.',
    bullets: [
      'Follow-up depends on memory, which is why most leads simply die',
      'Nobody can say what stage any given lead is at',
      'Whether commission is received or pending is a monthly puzzle'
    ]
  },
  solution: {
    title: 'The pipeline and the ledger in one place',
    body: 'Every enquiry becomes a lead and moves through stages — new, visited, booked, agreed, closed. Each stage carries its own follow-up reminder. When the deal closes, the commission entry is created automatically with received and pending tracked separately.'
  },
  outcomes: [
    { metric: '5 stages', label: 'From new enquiry through to closed' },
    { metric: 'Automatic', label: 'A follow-up reminder at every stage' },
    { metric: 'Ledger', label: 'Commission received against pending' }
  ],
  steps: [
    { title: 'Capture the lead', body: 'Website form, incoming message or manual entry — all become leads.' },
    { title: 'Move it along', body: 'Drag between stages. Each one sets its own follow-up reminder.' },
    { title: 'Close the deal', body: 'Completing an agreement or a sale closes the lead.' },
    { title: 'Track the commission', body: 'Amount, what has been received and what is still owed.' }
  ],
  capabilities: [
    { icon: 'fa-diagram-project', title: 'Visual pipeline', body: 'A board with a count against every stage.' },
    { icon: 'fa-inbox', title: 'Automatic capture', body: 'Website and messaging enquiries land in the pipeline directly.' },
    { icon: 'fa-bell', title: 'Follow-up reminders', body: 'Set automatically by stage.' },
    { icon: 'fa-book', title: 'Commission ledger', body: 'Deal date, amount, received and pending.' },
    { icon: 'fa-user-tag', title: 'Lead source', body: 'Where it came from — website, messaging or referral.' },
    { icon: 'fa-chart-line', title: 'Conversion rate', body: 'How many leads become deals, stage by stage.' }
  ],
  demo: { type: 'pipeline' },
  faqs: [
    { q: 'Do messaging leads arrive automatically?', a: 'Yes, through the automation flows. An incoming message creates a lead at the new stage by itself.' },
    { q: 'Can a team share this?', a: 'The Business plan supports multiple agent logins, with an owner assigned to each lead.' }
  ],
  related: ['whatsapp-automation', 'visit-booking', 'resale-plots']
},

{
  slug: 'subscription-plans',
  name: 'Owner Subscriptions & Promotion',
  group: 'sales',
  icon: 'fa-crown',
  tagline: 'Owners pay yearly to manage their own properties. Promotion puts a listing at the top for a week.',
  hi: { name: 'ओनर सब्सक्रिप्शन और बूस्ट', tagline: 'मालिक सालाना प्लान लेकर खुद मैनेज करें। लिस्टिंग बूस्ट से 7 दिन टॉप पर।' },
  personas: ['rental-broker', 'landlord', 'pg-owner', 'builder'],
  problem: {
    title: 'An agent only earns when a deal closes',
    body: 'Commission arrives with the deal and not otherwise. Costs are fixed; income is not. That mismatch is the single reason most agencies never scale.',
    bullets: [
      'Income is purely transactional, with nothing recurring',
      'An owner who is not transacting generates nothing at all',
      'Quiet months become cash-flow problems'
    ]
  },
  solution: {
    title: 'Add revenue that recurs',
    body: 'Sell owners a yearly subscription to manage their own rent, bills and tenants. Sell owners who need a tenant quickly a week of promoted placement. Deal commission continues exactly as before — this sits on top of it. Sell the subscription to owners who already have a tenant through you; they have seen you work, which makes it a far easier conversation than cold-selling software.'
  },
  outcomes: [
    { metric: 'Yearly', label: 'Recurring revenue per owner' },
    { metric: '7 days', label: 'Of top placement per promotion' },
    { metric: '4 plans', label: 'Starter through to Business' }
  ],
  steps: [
    { title: 'Pick a plan', body: 'Starter, Basic, Pro or Business, by property count and features.' },
    { title: 'Onboard the owner', body: 'They sign up themselves, or you create the account for them.' },
    { title: 'Sell promotion', body: 'The dashboard already identifies which owners have empty properties losing money daily — that is your sales list.' },
    { title: 'Track renewals', body: 'A reminder 30 days before expiry, with renewal suggested automatically.' }
  ],
  capabilities: [
    { icon: 'fa-layer-group', title: 'Four plans', body: 'Starter, Basic, Pro and Business, all annual.' },
    { icon: 'fa-rocket', title: 'Listing promotion', body: 'Seven days of top placement.' },
    { icon: 'fa-gift', title: 'Free basic listing', body: 'Listing is always free; promotion is optional.' },
    { icon: 'fa-bell', title: 'Renewal reminders', body: 'Thirty days ahead, automatically.' },
    { icon: 'fa-chart-line', title: 'Recurring revenue tracking', body: 'How much recurs, and how much is outstanding.' },
    { icon: 'fa-users-gear', title: 'Plan limits', body: 'Properties, reminders and exports scale with the plan.' }
  ],
  demo: { type: 'plans' },
  faqs: [
    { q: 'How long do plans run?', a: 'All plans are annual. There is no monthly option — the yearly price is deliberately the better deal.' },
    { q: 'Can a plan be upgraded mid-year?', a: 'Yes. The unused balance is credited and only the difference is payable.' },
    { q: 'How much difference does promotion make?', a: 'Promoted listings appear at the top and typically see around three times the views. No outcome is guaranteed — this buys placement, not a result, and the page says so.' }
  ],
  related: ['owner-self-listing', 'vacancy-intelligence', 'owner-dashboard']
}

];
