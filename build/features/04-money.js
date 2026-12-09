/** Group: money — Rent, Billing & Payments */
module.exports = [

{
  slug: 'rent-collection',
  name: 'Rent Collection & Tracking',
  group: 'money',
  icon: 'fa-hand-holding-dollar',
  tagline: 'Collected, pending and overdue on one screen. Part-payments included.',
  hi: { name: 'रेंट कलेक्शन और ट्रैकिंग', tagline: 'कलेक्टेड, पेंडिंग और ओवरड्यू — एक स्क्रीन पर। आंशिक भुगतान भी।' },
  priority: 8,
  personas: ['landlord', 'pg-owner', 'rental-broker', 'builder'],
  problem: {
    title: 'Rent is tracked in a notebook and in somebody\'s head',
    body: 'Twelve tenants, twelve different due dates, some paying cash, some by transfer, some paying half. By the end of the month the owner genuinely does not know what came in or who still owes. Asking feels awkward; not asking costs money.',
    bullets: [
      'Part-payments are where the arithmetic falls apart first',
      'Nobody knows who is overdue until well into the next month',
      'Whether a cash payment was taken gets forgotten entirely'
    ]
  },
  solution: {
    title: 'Every payment recorded, every balance visible',
    body: 'Each tenant has a bill, with paid and pending shown live against it. Part-payments are handled properly: on a bill of 7,000 with 4,000 received, the outstanding 3,000 is plainly stated. Recording a payment produces a receipt that goes straight out to the tenant.'
  },
  outcomes: [
    { metric: '3 buckets', label: 'Collected, pending and overdue' },
    { metric: 'Part-paid', label: 'Half payments tracked correctly' },
    { metric: '1 tap', label: 'To send a receipt' }
  ],
  steps: [
    { title: 'The bill is raised', body: 'Each month a bill generates automatically — rent plus whatever other charges apply.' },
    { title: 'Record the payment', body: 'Money in? Choose the method — cash, transfer or bank — and enter the amount. Part-payments are fine.' },
    { title: 'Balance updates', body: 'The outstanding amount recalculates immediately and anything overdue turns red by itself.' },
    { title: 'Share the receipt', body: 'A receipt showing both paid and remaining goes out as an image or a PDF.' }
  ],
  capabilities: [
    { icon: 'fa-chart-pie', title: 'Collected / pending / overdue', body: 'The three numbers every owner wants to see daily.' },
    { icon: 'fa-coins', title: 'Part-payments', body: 'A partly-paid bill still reconciles cleanly.' },
    { icon: 'fa-money-bill-transfer', title: 'Cash, transfer or bank', body: 'The method is recorded as a label. The platform does not verify bank transactions.' },
    { icon: 'fa-receipt', title: 'Instant receipts', body: 'Paid and remaining, both on the receipt.' },
    { icon: 'fa-clock-rotate-left', title: 'Payment history', body: 'A full year per tenant in a single scroll.' },
    { icon: 'fa-triangle-exclamation', title: 'Late fees', body: 'Applied automatically after the due date, and switchable off per tenant.' }
  ],
  demo: { type: 'collection' },
  faqs: [
    { q: 'Does rent get collected automatically?', a: 'No, and this matters. Choosing a payment method only labels how the money moved. The platform does not transfer money and does not verify bank transactions — you record the payment after you receive it.' },
    { q: 'Are late fees automatic?', a: 'There is a default that applies after the due date, but you can disable it per tenant or change the amount.' },
    { q: 'What if one tenant holds two rooms?', a: 'Both allotments stay linked to the same tenant, and you choose whether to bill them together or separately.' }
  ],
  related: ['monthly-billing', 'whatsapp-automation', 'tenant-portal']
},

{
  slug: 'monthly-billing',
  name: 'Monthly Bill Generation',
  group: 'money',
  icon: 'fa-file-invoice',
  tagline: 'Rent, electricity, water, maintenance, meals and parking — on one bill.',
  hi: { name: 'मासिक बिल जेनरेशन', tagline: 'किराया + बिजली + पानी + मेंटेनेंस + खाना + पार्किंग — एक ही बिल में।' },
  personas: ['pg-owner', 'landlord', 'builder'],
  problem: {
    title: 'The same calculator and the same mistakes, every month',
    body: 'An operator works through forty residents on a calculator each month. Rent plus electricity plus meals plus laundry. One digit in the wrong place and the rest of the month goes on arguing about it.',
    bullets: [
      'Every resident has a different set of charges to remember',
      'Electricity units change every single month',
      'Then the bill gets typed out and sent manually — forty times'
    ]
  },
  solution: {
    title: 'Configure once, generate every month',
    body: 'Set each tenant\'s rent and fixed charges one time. Every month the bill drafts itself — you enter the electricity reading, review it, and generate. The bill shows a clear breakdown: rent, utilities, maintenance, total, paid and remaining.'
  },
  outcomes: [
    { metric: '7 charges', label: 'Rent, electricity, water, maintenance, meals, parking, other' },
    { metric: 'Preview', label: 'Review before anything is generated' },
    { metric: 'Editable', label: 'A generated bill can still be corrected' }
  ],
  steps: [
    { title: 'Set the charges', body: 'Rent and fixed charges per tenant, entered once. Changes take effect the following month.' },
    { title: 'Enter the reading', body: 'Only the new electricity reading. Everything else is already there.' },
    { title: 'Review it', body: 'See the complete bill before generating. Does the total look right?' },
    { title: 'Send it', body: 'The bill goes out by message and appears in the tenant\'s portal.' }
  ],
  capabilities: [
    { icon: 'fa-layer-group', title: 'Seven charge heads', body: 'Rent, electricity, water, maintenance, meals, parking and other.' },
    { icon: 'fa-eye', title: 'Preview first', body: 'Catch the mistake before the bill exists.' },
    { icon: 'fa-pen', title: 'Edit afterwards', body: 'A generated bill can still be corrected.' },
    { icon: 'fa-copy', title: 'Bulk generation', body: 'Forty bills in a single action.' },
    { icon: 'fa-list', title: 'Clear breakdown', body: 'Every component shown and added up in front of the tenant.' },
    { icon: 'fa-file-pdf', title: 'PDF invoices', body: 'With tax details where you need them.' }
  ],
  demo: { type: 'invoice' },
  faqs: [
    { q: 'Do charges stay the same every month?', a: 'Fixed charges do; electricity follows the reading. You can also drop a charge for a single month.' },
    { q: 'I spotted an error after generating — now what?', a: 'Edit it. The corrected bill carries a revision note so the tenant can see what changed.' }
  ],
  related: ['electricity-billing', 'rent-collection', 'reports-invoices']
},

{
  slug: 'electricity-billing',
  name: 'Electricity Bill Calculator',
  group: 'money',
  icon: 'fa-bolt',
  tagline: 'Enter meter readings or units directly — the bill works itself out from your rate.',
  hi: { name: 'बिजली बिल कैलकुलेटर', tagline: 'मीटर रीडिंग डालें या सीधे यूनिट — आपके रेट से बिल बन जाएगा।' },
  personas: ['pg-owner', 'landlord', 'builder'],
  problem: {
    title: 'Electricity is the single biggest argument in any shared property',
    body: 'Forty beds, a meter per room, and the same dispute every month — "I did not use that much". The owner multiplies it out on a calculator, gets one wrong, and loses the trust of everyone.',
    bullets: [
      'Someone has to remember the previous reading as well as the new one',
      'The per-unit rate is argued over constantly',
      'No photo of the reading exists, so there is no proof either way'
    ]
  },
  solution: {
    title: 'Reading, rate and photograph — all three on record',
    body: 'Two ways to work: enter the old and new meter readings and let the system derive the units, or enter the units directly if you already know them. You set the per-unit rate. A photo of the meter attaches to the bill, which ends the argument before it starts.'
  },
  outcomes: [
    { metric: '2 modes', label: 'Meter readings or units entered directly' },
    { metric: 'Photo proof', label: 'The reading photographed and attached' },
    { metric: 'History', label: 'Consumption trend across previous months' }
  ],
  steps: [
    { title: 'Choose a mode', body: 'Meter readings, or units entered directly.' },
    { title: 'Enter the reading', body: 'The previous reading is already saved. Enter the new one and the units are derived.' },
    { title: 'Apply the rate', body: 'Your per-unit rate, set once and reused.' },
    { title: 'Attach the photo', body: 'Photograph the meter. It goes out with the bill to the tenant.' }
  ],
  capabilities: [
    { icon: 'fa-gauge-high', title: 'Meter reading mode', body: 'Old and new readings — units calculated for you.' },
    { icon: 'fa-hashtag', title: 'Direct units mode', body: 'If you already know the units, just enter them.' },
    { icon: 'fa-camera', title: 'Reading photo', body: 'Proof attached to the bill itself.' },
    { icon: 'fa-sliders', title: 'Custom per-unit rate', body: 'A separate rate per property where needed.' },
    { icon: 'fa-chart-line', title: 'Consumption trend', body: 'Six months of usage at a glance.' },
    { icon: 'fa-triangle-exclamation', title: 'Spike alerts', body: 'A warning when units suddenly double.' }
  ],
  demo: { type: 'electricity' },
  faqs: [
    { q: 'How do I split communal electricity?', a: 'Divide the communal load equally across residents or in proportion to occupancy. Both options are in settings.' },
    { q: 'There are no sub-meters — what then?', a: 'Apply a fixed electricity charge, or use direct-units mode with your own estimate.' }
  ],
  related: ['monthly-billing', 'rent-collection', 'pg-bed-management']
},

{
  slug: 'expense-tracker',
  name: 'Property Expense Tracker',
  group: 'money',
  icon: 'fa-wallet',
  tagline: 'Repairs, cleaning, staff and water — categorised, with the receipt attached.',
  hi: { name: 'प्रॉपर्टी खर्च ट्रैकर', tagline: 'रिपेयर, सफाई, स्टाफ, पानी — कैटेगरी के हिसाब से, रसीद के साथ।' },
  personas: ['landlord', 'pg-owner', 'builder'],
  problem: {
    title: 'You know what came in. You never know what is left.',
    body: 'A good month of rent arrives. Then the plumber, the cleaner and the water delivery all get paid in cash, and none of it is written down anywhere. At the end of the year the owner cannot work out where the money went.',
    bullets: [
      'Costs are paid in cash and recorded nowhere',
      'Which property absorbed which cost is unknowable',
      'Receipts go missing, which becomes a problem at tax time'
    ]
  },
  solution: {
    title: 'Every cost, with a category and a property against it',
    body: 'Amount, date, category and a short note — that is all. Attach a photo or PDF of the receipt. Allocate the cost to one property or split it across several. Then view it per property: what came in, what went out, what is left.'
  },
  outcomes: [
    { metric: '7 categories', label: 'Repairs, cleaning, utilities, staff, maintenance, water, other' },
    { metric: 'Receipts', label: 'Image or PDF attached to every entry' },
    { metric: 'Per property', label: 'In, out and remaining — three numbers' }
  ],
  steps: [
    { title: 'Add the cost', body: 'Amount, date, category, an optional note and a room reference.' },
    { title: 'Attach the receipt', body: 'Photograph it or upload a PDF. It is on record permanently.' },
    { title: 'Allocate it', body: 'To one property, or split across several — building maintenance, for instance.' },
    { title: 'Review the position', body: 'Filter by property, category or date range. Received, spent, remaining.' }
  ],
  capabilities: [
    { icon: 'fa-tags', title: 'Categorised', body: 'Repairs, cleaning, utilities, staff, maintenance, water and other.' },
    { icon: 'fa-paperclip', title: 'Attached receipts', body: 'Image or PDF, findable whenever you need it.' },
    { icon: 'fa-share-nodes', title: 'Multi-property split', body: 'One cost divided across several properties.' },
    { icon: 'fa-filter', title: 'Smart filters', body: 'By property, category and date range.' },
    { icon: 'fa-scale-unbalanced', title: 'Per-property position', body: 'Rent in, costs out, what remains.' },
    { icon: 'fa-circle-info', title: 'Separate from rent', body: 'A repair cost never silently appears on a tenant\'s bill.' }
  ],
  demo: { type: 'expense' },
  faqs: [
    { q: 'Does an expense get added to the tenant\'s bill?', a: 'No. Expense records are entirely separate from rent bills. A repair you pay for does not automatically appear as a charge to the tenant. If you intend to recharge it, you add it to the bill deliberately.' },
    { q: 'Can I track staff wages here?', a: 'Yes, under the Staff category, with an option to repeat it monthly.' }
  ],
  related: ['owner-payouts', 'reports-invoices', 'owner-dashboard']
},

{
  slug: 'owner-payouts',
  name: 'Owner Split & Payouts',
  group: 'money',
  icon: 'fa-money-bill-transfer',
  tagline: 'More than one owner? Rent divides itself by the percentages you set.',
  hi: { name: 'ओनर स्प्लिट और पेआउट', tagline: 'दो मालिक हैं? किराया अपने आप प्रतिशत के हिसाब से बंट जाएगा।' },
  personas: ['landlord', 'rental-broker', 'builder'],
  problem: {
    title: 'Jointly-owned property is where family relationships go to die',
    body: 'One property, two siblings. Rent lands in one account and half has to move to the other. Who paid for the repair, who covered the maintenance — the same reckoning every month, and a little more resentment each time.',
    bullets: [
      'Rent arrives in one account and is divided by hand',
      'Adjustments for who paid what get forgotten',
      'There is no statement both parties can look at together'
    ]
  },
  solution: {
    title: 'Set the percentages once and let the arithmetic happen',
    body: 'Record the owners and their shares against each property. When rent is recorded, the split is calculated. Whoever paid a cost is credited automatically. Each owner gets their own monthly statement — identical numbers on both sides.'
  },
  outcomes: [
    { metric: 'Auto split', label: 'By the percentages you configured' },
    { metric: 'Costs adjusted', label: 'Whoever paid is credited' },
    { metric: 'Statements', label: 'One per owner, every month' }
  ],
  steps: [
    { title: 'Add the owners', body: 'How many owners the property has and what share each holds.' },
    { title: 'Split the rent', body: 'Each owner\'s share is calculated as soon as a payment is recorded.' },
    { title: 'Adjust for costs', body: 'Whoever paid is credited; the others are debited their share.' },
    { title: 'Issue the statement', body: 'A clean monthly statement per owner showing exactly what they are due.' }
  ],
  capabilities: [
    { icon: 'fa-percent', title: 'Custom percentages', body: 'Equal, uneven, three owners — whatever the arrangement is.' },
    { icon: 'fa-calculator', title: 'Automatic calculation', body: 'Split applied the moment a payment lands.' },
    { icon: 'fa-right-left', title: 'Cost adjustments', body: 'Whoever paid is credited automatically.' },
    { icon: 'fa-file-invoice', title: 'Monthly statements', body: 'A PDF per owner, from the same set of numbers.' },
    { icon: 'fa-clock-rotate-left', title: 'Payout history', body: 'Who was paid what, and when.' },
    { icon: 'fa-user-lock', title: 'Owner login', body: 'Each owner sees only their own share.' }
  ],
  demo: { type: 'payout' },
  faqs: [
    { q: 'Does the platform move the money?', a: 'No. The platform does the arithmetic and produces the statement. You transfer from your own bank, then record it.' },
    { q: 'What if the percentages change mid-year?', a: 'New percentages apply from the following month. Past months stay exactly as they were.' }
  ],
  related: ['expense-tracker', 'owner-dashboard', 'reports-invoices']
}

];
