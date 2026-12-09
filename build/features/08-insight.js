/** Group: insight — Reports & Intelligence */
module.exports = [

{
  slug: 'reports-invoices',
  name: 'Reports, Invoices & Export',
  group: 'insight',
  icon: 'fa-file-export',
  tagline: 'Tax-ready PDF invoices, shareable receipts, and the whole dataset in a spreadsheet.',
  hi: { name: 'रिपोर्ट, इनवॉइस और एक्सपोर्ट', tagline: 'टैक्स-रेडी पीडीएफ इनवॉइस, रसीद शेयर, और पूरा डेटा एक्सेल में।' },
  personas: ['landlord', 'pg-owner', 'builder', 'rental-broker'],
  problem: {
    title: 'The accountant asks the same question every year and nobody has the answer',
    body: 'At year end the accountant wants the rent received, the costs incurred and the receipts. The owner scrolls back through months of chat history. It takes two days and still turns up half the data.',
    bullets: [
      'Receipts are lost inside chat threads',
      'There is no way to produce a proper tax invoice',
      'Getting the data into a spreadsheet is simply not possible'
    ]
  },
  solution: {
    title: 'Every record, in a format you can hand over',
    body: 'A proper PDF invoice for every bill, with tax details where you need them. A receipt for every payment, shareable in one tap. Billing reports filtered by month and status, and the whole dataset exportable to a spreadsheet. Two days of work becomes two minutes.'
  },
  outcomes: [
    { metric: 'PDF', label: 'A tax-ready invoice for every bill' },
    { metric: 'Spreadsheet', label: 'Export from the Basic plan upwards' },
    { metric: 'By month', label: 'Billing reports with status filters' }
  ],
  steps: [
    { title: 'Generate the invoice', body: 'A PDF from any bill. Tax registration details optional.' },
    { title: 'Share the receipt', body: 'Recording a payment produces a receipt showing paid and remaining.' },
    { title: 'Filter the report', body: 'By month, property or status — build the view you need.' },
    { title: 'Export it', body: 'Filtered data to a spreadsheet, ready to send straight on.' }
  ],
  capabilities: [
    { icon: 'fa-file-pdf', title: 'Tax invoices', body: 'Proper format, with registration details optional.' },
    { icon: 'fa-share-nodes', title: 'Share instantly', body: 'Bills and receipts as images, through any messenger.' },
    { icon: 'fa-file-excel', title: 'Spreadsheet export', body: 'Available from the Basic plan upwards.' },
    { icon: 'fa-calendar', title: 'Monthly billing report', body: 'Filtered by month and status.' },
    { icon: 'fa-chart-pie', title: 'Occupancy report', body: 'How much is let, how much is empty, and since when.' },
    { icon: 'fa-clock-rotate-left', title: 'Payment history', body: 'A complete record per tenant, ready to export.' }
  ],
  demo: { type: 'report' },
  faqs: [
    { q: 'Are tax details required?', a: 'No, they are optional. Add a registration number and it appears on the invoice; leave it out and you get a simple invoice.' },
    { q: 'Which plan includes spreadsheet export?', a: 'Basic and above. Starter includes PDF and sharing, but not export.' }
  ],
  related: ['monthly-billing', 'expense-tracker', 'owner-payouts']
},

{
  slug: 'vacancy-intelligence',
  name: 'Vacancy Loss Intelligence',
  group: 'insight',
  icon: 'fa-house-circle-exclamation',
  tagline: '"Unit 302 has been empty 15 days. That has cost you this much. Drop the rent slightly and it fills in three days."',
  hi: { name: 'वेकेंसी लॉस इंटेलिजेंस', tagline: 'खाली प्रॉपर्टी का नुकसान पैसों में, और उसका ठोस समाधान।' },
  personas: ['landlord', 'rental-broker', 'pg-owner', 'builder'],
  problem: {
    title: 'The cost of an empty property is invisible, so nothing gets done',
    body: 'A unit sits empty. The owner assumes someone will turn up eventually. What they cannot see is the money leaving every single day. Two months later they finally lower the rent — by which point the loss dwarfs the reduction.',
    bullets: [
      'Vacancy loss is never expressed in money',
      'The decision to reduce rent comes far too late',
      'And there is no data on how much to reduce it by'
    ]
  },
  solution: {
    title: 'Show the loss in money, then offer the fix',
    body: 'Every empty property carries an alert: how many days, and how much it has cost so far. Alongside it, a concrete suggestion drawn from market data — reduce by this much and expect it to fill in about this long. And a button that makes the change. Not a complaint, a solution.'
  },
  outcomes: [
    { metric: 'Daily', label: 'Loss recalculated every day' },
    { metric: 'Concrete', label: 'A suggestion with an actual number' },
    { metric: '1 tap', label: 'To update the rent or promote the listing' }
  ],
  steps: [
    { title: 'Detect the vacancy', body: 'The counter starts the moment a unit becomes empty.' },
    { title: 'Calculate the loss', body: 'Empty days multiplied by the daily rent.' },
    { title: 'Compare to the market', body: 'Against the local median — is this one simply overpriced?' },
    { title: 'Suggest an action', body: 'Reduce the rent or promote the listing, with the button right there.' }
  ],
  capabilities: [
    { icon: 'fa-stopwatch', title: 'Vacancy counter', body: 'Days empty, live.' },
    { icon: 'fa-sack-dollar', title: 'Loss in money', body: 'A figure that grows every day.' },
    { icon: 'fa-scale-balanced', title: 'Market comparison', body: 'How far above the median it sits.' },
    { icon: 'fa-lightbulb', title: 'Price suggestion', body: 'An exact amount and an expected number of days.' },
    { icon: 'fa-rocket', title: 'Promotion alternative', body: 'Not willing to reduce? Promote it instead.' },
    { icon: 'fa-bell', title: 'Escalating alerts', body: 'Sharper at 7, 15 and 30 days.' }
  ],
  demo: { type: 'vacancy' },
  faqs: [
    { q: 'How reliable is the suggestion?', a: 'It is based on actual lettings in that area. Where there is little data the suggestion is labelled "limited data" — a guess is never presented as a fact.' },
    { q: 'Is reducing the rent the only option?', a: 'No. Promotion, better photographs and loosening the occupancy policy are all suggested as alternatives.' }
  ],
  related: ['price-intelligence', 'owner-dashboard', 'subscription-plans']
}

];
