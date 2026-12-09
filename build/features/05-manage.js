/** Group: manage — Property & Tenant Management */
module.exports = [

{
  slug: 'tenant-portal',
  name: 'Tenant Self-Service Portal',
  group: 'manage',
  icon: 'fa-user-shield',
  tagline: 'See the bill, pay it, get the receipt, raise a complaint — without phoning anyone.',
  hi: { name: 'टेनेंट सेल्फ-सर्विस पोर्टल', tagline: 'बिल देखें, पेमेंट करें, रसीद लें, शिकायत करें — सब खुद।' },
  priority: 4,
  personas: ['tenant', 'pg-owner', 'landlord'],
  problem: {
    title: 'Once you have moved in, the agent disappears',
    body: 'Keys handed over, commission paid, conversation over. From then on the tenant has to call the owner for a bill, never receives a receipt, and when the water heater fails nobody answers the phone. This is precisely where every agent loses the relationship.',
    bullets: [
      'The tenant has to chase for a bill every single month',
      'Whether rent was paid is recorded only on the owner\'s side',
      'Complaints have no ticket — only a phone call that may not be answered'
    ]
  },
  solution: {
    title: 'Give the tenant their own account',
    body: 'The tenant signs in with a one-time code and handles everything themselves: this month\'s bill with its full breakdown, a way to pay it, a receipt for every payment, the complete history, and a proper ticketing system for complaints with photos attached. The owner stops having to answer the phone at all.'
  },
  outcomes: [
    { metric: 'Always on', label: 'Bills and receipts without making a call' },
    { metric: 'With photos', label: 'Complaints raised as proper tickets' },
    { metric: '70%', label: 'Fewer "please send the bill" calls' }
  ],
  steps: [
    { title: 'Sign in with a code', body: 'A one-time code to their mobile number. No password to remember.' },
    { title: 'See the bill', body: 'This month\'s bill — rent, utilities with the meter photo, maintenance, total.' },
    { title: 'Pay it', body: 'Pay by link or code. Once the payment is recorded, the receipt issues automatically.' },
    { title: 'Raise a complaint', body: 'Describe the problem, attach a photo, get a ticket number and track its status.' }
  ],
  capabilities: [
    { icon: 'fa-file-invoice', title: 'Monthly bill', body: 'The full breakdown, with the meter photo attached.' },
    { icon: 'fa-qrcode', title: 'Pay by link or code', body: 'A receipt follows immediately.', region: 'IN' },
    { icon: 'fa-receipt', title: 'Receipt archive', body: 'Every past receipt, downloadable at any time.' },
    { icon: 'fa-screwdriver-wrench', title: 'Complaints with photos', body: 'Ticket number, live status and the name of who is coming.' },
    { icon: 'fa-file-contract', title: 'My agreement', body: 'The signed PDF, permanently available.' },
    { icon: 'fa-door-open', title: 'Notice to leave', body: 'Served through the portal, with the date on record.' }
  ],
  demo: { type: 'portal' },
  faqs: [
    { q: 'Does the tenant need to install an app?', a: 'No. It opens in a browser, and can be added to a home screen to behave like an app.' },
    { q: 'Where does the money go when they pay?', a: 'Straight to the owner. The platform never holds funds in between. The owner confirms receipt and the receipt is issued.' },
    { q: 'How do I bring existing tenants onto this?', a: 'Enter their number and they receive a link. One code later, their portal is open.' }
  ],
  related: ['rent-collection', 'maintenance-desk', 'whatsapp-automation']
},

{
  slug: 'owner-dashboard',
  name: 'Owner Dashboard',
  group: 'manage',
  icon: 'fa-gauge-high',
  tagline: 'Rent status across every property, what vacancy is costing, and the next thing to do.',
  hi: { name: 'ओनर डैशबोर्ड', tagline: 'सभी प्रॉपर्टी का रेंट स्टेटस, खाली रहने का नुकसान और अगला कदम — एक स्क्रीन पर।' },
  personas: ['landlord', 'builder', 'pg-owner', 'rental-broker'],
  problem: {
    title: 'Owners cannot see the status of their own property',
    body: 'Five properties. Which is empty, who still owes, what came in this month — to find out, the owner has to ring the agent. And the answer is always a reassuring noise rather than a number.',
    bullets: [
      'The cost of an empty property is invisible, so nothing feels urgent',
      'The month\'s total collection is never known exactly',
      'Nobody remembers which agreement expires when'
    ]
  },
  solution: {
    title: 'The numbers and the next action, together',
    body: 'Four large figures: collected, expected, pending and overdue. Below them, vacancy alerts that do more than complain — "Unit 302, empty 15 days, costing you this much; drop the rent slightly and it fills in about three days". And every alert carries a button that actually does the thing.'
  },
  outcomes: [
    { metric: '4 figures', label: 'Collected, expected, pending, overdue' },
    { metric: 'In money', label: 'What vacancy is costing, as a real number' },
    { metric: 'Actionable', label: 'A button on every alert' }
  ],
  steps: [
    { title: 'Everything on one screen', body: 'Properties, tenants and this month\'s collection, without scrolling.' },
    { title: 'See the cost of vacancy', body: 'Daily loss on an empty property, in money. Visible pain produces action.' },
    { title: 'Get a real suggestion', body: 'A concrete figure drawn from market data, not "maybe lower it".' },
    { title: 'Act in one tap', body: 'Update the rent, send a reminder, promote the listing — from the same screen.' }
  ],
  capabilities: [
    { icon: 'fa-chart-simple', title: 'Collection summary', body: 'Four numbers worth looking at every day.' },
    { icon: 'fa-house-circle-exclamation', title: 'Vacancy loss alerts', body: 'Empty days multiplied by rent, expressed in money.' },
    { icon: 'fa-lightbulb', title: 'Price suggestions', body: 'A specific figure, derived from market data.' },
    { icon: 'fa-building', title: 'Multiple properties', body: 'As many as your plan allows.' },
    { icon: 'fa-calendar-xmark', title: 'Agreement expiry', body: 'Which ends when, flagged 30 days ahead.' },
    { icon: 'fa-bolt', title: 'Quick actions', body: 'Reminders, rent updates and promotion in one tap.' }
  ],
  demo: { type: 'dashboard' },
  faqs: [
    { q: 'Do owners and agents get the same dashboard?', a: 'No — owners see their own properties; agents see everything they manage, plus leads and commission.' },
    { q: 'How is vacancy loss calculated?', a: 'Empty days multiplied by the daily rent. Simple, which is exactly why it is trusted.' }
  ],
  related: ['vacancy-intelligence', 'rent-collection', 'owner-payouts']
},

{
  slug: 'pg-bed-management',
  name: 'Floor, Room & Bed Management',
  group: 'manage',
  icon: 'fa-bed',
  tagline: 'Property, floor, room, bed. Each bed with its own resident, rent and due date.',
  hi: { name: 'फ्लोर, रूम और बेड मैनेजमेंट', tagline: 'प्रॉपर्टी → फ्लोर → रूम → बेड। हर बेड का अपना किराएदार और ड्यू डेट।' },
  personas: ['pg-owner', 'builder', 'rental-broker'],
  problem: {
    title: 'Shared accommodation does not fit software built for whole units',
    body: 'Conventional rental software assumes one property equals one tenant. In co-living a room holds three beds, each with a different rent and a different due date, and one of them is empty. Doing that in a spreadsheet is a two-hour job every day.',
    bullets: [
      'One room, three residents — most software cannot represent it',
      'Which bed is free exists only in somebody\'s memory',
      'Moving someone between beds breaks the accounting'
    ]
  },
  solution: {
    title: 'Treat the bed as the unit',
    body: 'Floors within a property, rooms within a floor, beds within a room. Each bed has its own resident, rent, due date and status — occupied, vacant or on notice. One screen shows the occupancy grid for the whole building. When someone changes bed, the history follows them.'
  },
  outcomes: [
    { metric: '4 levels', label: 'Property, floor, room, bed' },
    { metric: 'Grid view', label: 'The whole building at a glance' },
    { metric: 'History', label: 'A complete allotment record per bed' }
  ],
  steps: [
    { title: 'Build the structure', body: 'Add the property, its floors, the rooms, and the beds in each room.' },
    { title: 'Allot a resident', body: 'Assign the bed as you add them. One person can hold more than one.' },
    { title: 'Read the occupancy', body: 'The grid colour-codes occupied, vacant and on-notice.' },
    { title: 'Move and keep history', body: 'Changing bed is a drag. The previous record stays intact.' }
  ],
  capabilities: [
    { icon: 'fa-sitemap', title: 'Four-level hierarchy', body: 'Floors are optional — skip them in smaller buildings.' },
    { icon: 'fa-table-cells', title: 'Occupancy grid', body: 'Occupied, vacant and on notice, colour coded.' },
    { icon: 'fa-user-plus', title: 'Bed allotment', body: 'Resident and first allotment saved together.' },
    { icon: 'fa-shuffle', title: 'Room changes', body: 'Move a bed without losing the history.' },
    { icon: 'fa-door-closed', title: 'Whole-room option', body: 'Let an entire room to one person where you prefer.' },
    { icon: 'fa-chart-pie', title: 'Live occupancy rate', body: 'How full you are, right now.' }
  ],
  demo: { type: 'beds' },
  faqs: [
    { q: 'Are floors mandatory?', a: 'No, they are optional. A smaller building can go straight from property to room to bed.' },
    { q: 'Can one resident hold two beds?', a: 'Yes. Multiple allotments attach to one person, billed together or separately.' },
    { q: 'How many properties can I manage?', a: 'It depends on the plan, from a single property on Starter up to unlimited on Business.' }
  ],
  related: ['monthly-billing', 'vacate-management', 'electricity-billing']
},

{
  slug: 'maintenance-desk',
  name: 'Maintenance & Complaint Desk',
  group: 'manage',
  icon: 'fa-screwdriver-wrench',
  tagline: 'Complaint to ticket, ticket to tradesperson, tradesperson to photographic proof.',
  hi: { name: 'मेंटेनेंस और शिकायत डेस्क', tagline: 'शिकायत से टिकट, टिकट से मिस्त्री, मिस्त्री से फोटो प्रूफ।' },
  personas: ['landlord', 'pg-owner', 'builder', 'tenant'],
  problem: {
    title: 'Complaints arrive by phone and die by phone',
    body: 'The tenant rings about a dripping tap. The owner says they will look into it. Three days later the tenant rings again. No record, no accountability, and both people now in a worse mood.',
    bullets: [
      'A complaint has no reference, so following up is awkward',
      'Dispatching a tradesperson, paying them and checking the work is all improvised',
      'There is no evidence the job was ever actually done'
    ]
  },
  solution: {
    title: 'Every complaint a ticket, every ticket an outcome',
    body: 'The tenant raises it from their portal with a photo and gets a ticket number immediately. The owner assigns a tradesperson by category, and the tenant sees who is coming and how to reach them. When the work is done, an after-photo closes the ticket and the cost lands in the expense tracker on its own.'
  },
  outcomes: [
    { metric: 'Referenced', label: 'Every complaint gets its own number' },
    { metric: 'Before/after', label: 'Photographic proof on both sides' },
    { metric: 'Automatic', label: 'The cost reaches the expense tracker by itself' }
  ],
  steps: [
    { title: 'Raise it with a photo', body: 'The issue and an image, from the portal. A ticket number is issued at once.' },
    { title: 'Assign a tradesperson', body: 'By category. Their name and number go to the tenant.' },
    { title: 'Do the work, prove it', body: 'An after-photo is uploaded and the ticket closes.' },
    { title: 'Record the cost', body: 'The payment flows into expenses against the correct property.' }
  ],
  capabilities: [
    { icon: 'fa-ticket', title: 'Ticketing', body: 'A number, a status and a history for every complaint.' },
    { icon: 'fa-image', title: 'Before and after photos', body: 'Evidence from both sides.' },
    { icon: 'fa-user-gear', title: 'Tradesperson directory', body: 'Plumbers, electricians and carpenters, saved.' },
    { icon: 'fa-stopwatch', title: 'Response time', body: 'How long resolution took, feeding the owner\'s score.' },
    { icon: 'fa-wallet', title: 'Automatic expense', body: 'Repair costs go straight into the tracker.' },
    { icon: 'fa-bell', title: 'Status updates', body: 'The tenant is messaged at every step.' }
  ],
  demo: { type: 'tickets' },
  faqs: [
    { q: 'Do tradespeople get a login?', a: 'Right now they receive ticket details by message. A dedicated login is coming on the Pro plan.' },
    { q: 'What if the tenant should pay for the repair?', a: 'Mark the ticket as chargeable when closing it, and the amount becomes a line item on their next bill.' }
  ],
  related: ['tenant-portal', 'expense-tracker', 'trust-score']
},

{
  slug: 'vacate-management',
  name: 'Vacate & End of Stay',
  group: 'manage',
  icon: 'fa-door-open',
  tagline: 'Notice, final settlement, deposit return — and the record kept permanently.',
  hi: { name: 'वेकेट और स्टे का अंत', tagline: 'नोटिस, फाइनल सेटलमेंट, डिपॉज़िट रिफंड — और रिकॉर्ड हमेशा सुरक्षित।' },
  personas: ['landlord', 'pg-owner', 'tenant', 'rental-broker'],
  problem: {
    title: 'The tenant leaves and the accounting never finishes',
    body: 'Notice was given verbally. The final utility bill arrived afterwards. How much to withhold from the deposit takes two weeks to argue about. And once the tenant is gone, their record vanishes from the software — even though old bills can be needed at any time.',
    bullets: [
      'Calculating the notice period exactly is always contested',
      'Nobody took the final meter reading',
      'Past tenants\' records get deleted along with their account'
    ]
  },
  solution: {
    title: 'Make leaving a proper process',
    body: 'Notice is served through the portal with the date recorded, and the period calculates itself. The move-out checklist captures the final meter reading and condition photos. Deposit settlement is itemised — what was withheld and why. Afterwards the tenant moves into read-only history rather than being deleted.'
  },
  outcomes: [
    { metric: 'Dated notice', label: 'On record, not spoken' },
    { metric: 'Itemised', label: 'Deposit settlement, with evidence' },
    { metric: 'Read-only', label: 'History that stays available' }
  ],
  steps: [
    { title: 'Serve notice', body: 'From the portal. The date locks and the period calculates automatically.' },
    { title: 'Run the checklist', body: 'Final meter reading, condition photos, keys returned.' },
    { title: 'Settle up', body: 'Outstanding rent, final utilities and damages in one statement.' },
    { title: 'Archive', body: 'The tenant moves out of the active list into read-only history. Old bills stay reachable.' }
  ],
  capabilities: [
    { icon: 'fa-calendar-day', title: 'Dated notice', body: 'With the period calculated for you.' },
    { icon: 'fa-gauge', title: 'Final meter reading', body: 'So the closing bill is unambiguous.' },
    { icon: 'fa-images', title: 'Condition comparison', body: 'Side by side with the move-in photos.' },
    { icon: 'fa-file-invoice-dollar', title: 'Settlement statement', body: 'A reason recorded against every deduction.' },
    { icon: 'fa-box-archive', title: 'Read-only history', body: 'The tenant leaves; the record does not.' },
    { icon: 'fa-bed', title: 'Instant availability', body: 'The bed or unit returns to the listing on vacate.' }
  ],
  demo: { type: 'vacate' },
  faqs: [
    { q: 'If I delete a tenant, do their old bills go too?', a: 'No. Once all active stays end, the tenant moves from the main list into read-only history, and the billing records stay available.' },
    { q: 'What is the default notice period?', a: 'One month, and you can set it per agreement.' }
  ],
  related: ['move-in-checklist', 'pg-bed-management', 'trust-score']
},

{
  slug: 'owner-self-listing',
  name: 'Owner Self-Listing in 2 Minutes',
  group: 'manage',
  icon: 'fa-plus',
  tagline: 'The owner adds the photos and the rent, you verify it, the listing goes live.',
  hi: { name: '2 मिनट में ओनर सेल्फ-लिस्टिंग', tagline: 'मालिक खुद फोटो और किराया डालें, वेरिफिकेशन के बाद लिस्टिंग लाइव।' },
  priority: 1,
  personas: ['landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'You cannot grow past a few dozen listings',
    body: 'Today every listing is built by an agent — take the photos, write the details, upload it. Around forty minutes each. That is precisely why the platform has fifty listings rather than five hundred. And fewer listings means fewer renters, which means fewer listings.',
    bullets: [
      'Every listing depends on an agent having time',
      'An owner who wants to list cannot do it themselves',
      'Growth is capped by one team\'s capacity'
    ]
  },
  solution: {
    title: 'Let owners create the listing themselves',
    body: 'The owner opens a link, adds four photos, fills in the rent and the basics — two minutes. The listing enters a "Pending Verification" queue and an agent checks it before it goes live. Agent effort drops from forty minutes to five, and listing capacity goes up roughly tenfold. This is the single highest-leverage feature on the platform: everything else improves how well visitors convert, but this one changes how many visitors there are to convert.'
  },
  outcomes: [
    { metric: '2 minutes', label: 'Of the owner\'s time' },
    { metric: '5 minutes', label: 'Of agent verification' },
    { metric: '10x', label: 'Listing capacity' }
  ],
  steps: [
    { title: 'Open the link', body: 'Sent by message, opens in a browser. No app involved.' },
    { title: 'Photos and details', body: 'Four photos, rent, deposit, size and occupancy policy. That is all.' },
    { title: 'Submit', body: 'It enters the pending queue and the owner can see its status.' },
    { title: 'Agent verifies', body: 'An agent visits, verifies, and the listing goes live.' }
  ],
  capabilities: [
    { icon: 'fa-link', title: 'No app needed', body: 'A link that opens straight in the browser.' },
    { icon: 'fa-camera', title: 'Guided photos', body: 'The form says which shots are required.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Smart defaults', body: 'Maintenance and deposit suggested from the area.' },
    { icon: 'fa-hourglass-half', title: 'Verification queue', body: 'A clean work list for the agent.' },
    { icon: 'fa-rocket', title: 'Paid promotion', body: 'Optional placement at the top of results for a week.' },
    { icon: 'fa-pen', title: 'Owner edits', body: 'Owners update rent and availability themselves.' }
  ],
  demo: { type: 'listing' },
  faqs: [
    { q: 'What if an owner enters something wrong?', a: 'The listing does not go live until an agent verifies it, and verification is exactly where errors get caught.' },
    { q: 'Is listing free?', a: 'Yes, a basic listing is free. Promotion to the top of results is a separate paid option.' },
    { q: 'Why is this the top priority?', a: 'Every other feature improves the conversion rate of the visitors you already have. This one changes how many listings exist, which raises the value of all the others at the same time — and it is the cheapest of them to build, being a form plus a verification queue with no third-party integration.' }
  ],
  related: ['verified-listings', 'owner-dashboard', 'subscription-plans']
}

];
