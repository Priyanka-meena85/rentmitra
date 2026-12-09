/** Group: booking — Visits, Booking & Agreements */
module.exports = [

{
  slug: 'transparent-pricing',
  name: 'Total Move-in Cost',
  group: 'booking',
  icon: 'fa-receipt',
  tagline: 'The rent is not the cost. Show the whole number before anyone books a visit.',
  hi: { name: 'कुल मूव-इन खर्च', tagline: 'किराया ही पूरा खर्च नहीं है। पूरा नंबर पहले दिखाइए।' },
  priority: 2,
  personas: ['buyer-seller', 'tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'The advertised rent is less than half of what moving in actually costs',
    body: 'The listing shows a monthly figure in large type. The renter budgets around it. Then, on signing day, the rest arrives: two months of deposit, a month of agency fee, maintenance billed separately, agreement charges on top. The deal collapses there, and three weeks are gone for everyone.',
    bullets: [
      'Deposits run from one to three months and are almost never stated upfront',
      'Maintenance is described as included, then invoiced separately',
      'Agency fees, agreement costs and verification charges are always a surprise'
    ]
  },
  solution: {
    title: 'Put the whole calculation on the first screen',
    body: 'Every listing carries a breakdown card — rent, maintenance, security deposit, agency fee, agreement charges — and underneath, in heavy type, the TOTAL MOVE-IN COST. Anyone who proceeds past that number is genuinely serious. This single feature is the clearest thing separating you from every competitor.'
  },
  outcomes: [
    { metric: 'One number', label: 'That tells the whole truth' },
    { metric: 'No surprises', label: 'Nothing new appears on signing day' },
    { metric: '2x', label: 'More serious enquiries, far fewer time-wasters' }
  ],
  steps: [
    { title: 'The owner enters every charge', body: 'Each line is separate at listing time — rent, maintenance, deposit months, agency fee. Leaving a field blank is not permitted, because a blank makes the total a lie.' },
    { title: 'The total calculates itself', body: 'The platform adds it up and displays one large TOTAL. There is nowhere to hide a cost.' },
    { title: 'The renter runs the numbers', body: 'Adjusting the deposit months shows how the total moves — clarity before the negotiation rather than after it.' },
    { title: 'The agreement matches', body: 'The total shown is the total in the agreement. If they differ, the booking amount is refunded in full.' }
  ],
  capabilities: [
    { icon: 'fa-list-ol', title: 'Line-by-line breakdown', body: 'Rent, maintenance, deposit, agency fee and agreement costs, each on its own line.' },
    { icon: 'fa-sack-dollar', title: 'One large total', body: 'The entire cost of moving in, on a single line.' },
    { icon: 'fa-percent', title: 'Zero-fee badge', body: 'Listings with no agency fee carry a prominent badge.' },
    { icon: 'fa-sliders', title: 'What-if calculator', body: 'Change the deposit months and watch the total move.' },
    { icon: 'fa-file-shield', title: 'Agreement guarantee', body: 'The displayed total is contractual. Otherwise, a refund.' },
    { icon: 'fa-share-nodes', title: 'Shareable breakdown', body: 'Send the full calculation to whoever else is deciding.' }
  ],
  demo: { type: 'movein-cost' },
  faqs: [
    { q: 'What if the owner asks for more later?', a: 'The total shown in the agreement is final. Anything extra means the booking amount is refunded in full, and it affects the owner\'s trust score.' },
    { q: 'Is there always an agency fee?', a: 'No. Listings without one carry a prominent badge — and those are consistently the most-clicked listings on the platform.' },
    { q: 'Is the deposit negotiable?', a: 'Often. Use the calculator to see what different deposit terms do to the total, then negotiate against that number.' }
  ],
  related: ['token-lock', 'digital-agreement', 'compare-properties']
},

{
  slug: 'visit-booking',
  name: 'Visit Booking with Slots',
  group: 'booking',
  icon: 'fa-calendar-check',
  tagline: 'A calendar, a slot, a visit reference and the agent\'s name and photo — confirmed in writing.',
  hi: { name: 'स्लॉट के साथ विज़िट बुकिंग', tagline: 'कैलेंडर, स्लॉट, विज़िट आईडी और एजेंट का नाम-फोटो — लिखित कन्फर्मेशन।' },
  priority: 7,
  personas: ['tenant', 'rental-broker', 'sales-agent'],
  problem: {
    title: '"Come at eleven tomorrow" — and tomorrow nobody comes',
    body: 'Visits get arranged in a chat thread. No reference, no reminder, no confirmation. The visitor arrives and nobody has the keys. The agent waits and nobody turns up. Two days wasted and trust gone on both sides.',
    bullets: [
      'No booking reference, so it becomes one person\'s word against another\'s',
      'No idea who is coming, what they look like, or how to reach them',
      'No-shows are never recorded, so the habit never changes'
    ]
  },
  solution: {
    title: 'Make a visit a booking, not a conversation',
    body: 'The visitor picks a date and a slot from a calendar. A visit reference is generated immediately and a confirmation goes out carrying the agent\'s name, photo and number. Both sides get an automatic reminder two hours before. Afterwards, the visitor rates the agent.'
  },
  outcomes: [
    { metric: 'Reference', label: 'Every visit has its own ID' },
    { metric: '2 hours', label: 'Automatic reminder to both sides' },
    { metric: '45%', label: 'Fewer no-shows' }
  ],
  steps: [
    { title: 'Pick a slot', body: 'Choose a date, then an available time. Slots already taken are greyed out.' },
    { title: 'Get the reference', body: 'Confirming generates an ID, sent by message and SMS.' },
    { title: 'See who is coming', body: 'Name, photo, number and rating, in advance. Nobody has to meet a stranger.' },
    { title: 'Rate afterwards', body: 'Once a visit is marked complete the visitor rates the agent, which makes service quality measurable.' }
  ],
  capabilities: [
    { icon: 'fa-calendar-days', title: 'Real calendar', body: 'Fourteen days ahead, with genuine availability per day.' },
    { icon: 'fa-hashtag', title: 'Visit reference', body: 'A unique number held by both sides.' },
    { icon: 'fa-id-badge', title: 'Agent card', body: 'Name, photo, number and rating, shared in advance.' },
    { icon: 'fa-bell', title: 'Automatic reminders', body: 'Two hours before, to both parties.' },
    { icon: 'fa-route', title: 'Multi-property trips', body: 'Three properties in one journey, with back-to-back slots.' },
    { icon: 'fa-star', title: 'Post-visit rating', body: 'Honest feedback on how the visit actually went.' }
  ],
  demo: { type: 'slots' },
  faqs: [
    { q: 'What if the visitor cancels?', a: 'One tap. The slot frees immediately and the agent is notified.' },
    { q: 'How many visits can be booked in a day?', a: 'It depends on the plan. Starter allows ten a day; Basic and above are unlimited.' },
    { q: 'Does this work for sale viewings too?', a: 'Yes. Land and resale viewings run through the same system, with extra fields for area and finance details.' }
  ],
  related: ['token-lock', 'video-tours', 'broker-crm']
},

{
  slug: 'token-lock',
  name: 'Booking Lock with Receipt',
  group: 'booking',
  icon: 'fa-lock',
  tagline: 'A holding payment, an instant PDF receipt, a 24-hour countdown and a refund policy in writing.',
  hi: { name: 'रसीद के साथ बुकिंग लॉक', tagline: 'टोकन, तुरंत पीडीएफ रसीद, 24-घंटे का काउंटडाउन और लिखित रिफंड पॉलिसी।' },
  priority: 5,
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'After paying a holding amount, all you have is hope',
    body: 'The renter transfers the money and receives nothing back — no receipt, no written guarantee that the property is held. The next day they learn it went to somebody else. Asking for the money back gets them blamed for being slow.',
    bullets: [
      'No receipt — the only proof is a payment screenshot',
      'Nothing in writing says the property is actually held',
      'The refund policy is verbal, and it changes to suit the moment'
    ]
  },
  solution: {
    title: 'Turn the holding payment into a contract',
    body: 'The moment payment lands, three things happen: a PDF receipt is sent, the listing switches to "Locked" where everyone can see it, and a live countdown starts — this property is held for you for 24 hours. The refund policy is printed on the receipt itself: change your mind within 24 hours and it is returned in full.'
  },
  outcomes: [
    { metric: '24 hours', label: 'A live countdown on a genuinely locked property' },
    { metric: '100%', label: 'Refund, with the policy printed on the receipt' },
    { metric: '10 seconds', label: 'From payment to receipt in hand' }
  ],
  steps: [
    { title: 'Pay the holding amount', body: 'The transfer reference is recorded against the booking.' },
    { title: 'Receive the receipt', body: 'A PDF is generated immediately — amount, property reference, refund policy and both names — and delivered straight away.' },
    { title: 'Lock the listing', body: 'The status becomes "Locked" publicly. No second holding payment can be taken on it.' },
    { title: 'Count down, then settle', body: 'If the deal proceeds the amount is set against the first month. If not, the full refund is triggered automatically within 24 hours.' }
  ],
  capabilities: [
    { icon: 'fa-file-pdf', title: 'Instant PDF receipt', body: 'Delivered within seconds, in a proper format.' },
    { icon: 'fa-hourglass-start', title: 'Live countdown', body: 'Time remaining, visible to both parties.' },
    { icon: 'fa-lock', title: 'A real listing lock', body: 'The status is public — nobody else can hold it.' },
    { icon: 'fa-rotate-left', title: 'Written refund policy', body: 'Printed on the receipt, so it cannot be rewritten later.' },
    { icon: 'fa-right-left', title: 'Set against rent', body: 'If the deal completes, it comes off the first month.' },
    { icon: 'fa-bell', title: 'Expiry alerts', body: 'Both sides are reminded with four hours remaining.' }
  ],
  demo: { type: 'countdown' },
  faqs: [
    { q: 'How quickly does a refund arrive?', a: 'The policy is 24 hours, and the refund is triggered automatically to the account it came from. Banks typically take one to three working days to show it.' },
    { q: 'What if the owner backs out after taking the money?', a: 'The renter gets a full refund and the owner takes a penalty on their trust score. That record is public.' },
    { q: 'Can the 24 hours be extended?', a: 'Yes — the renter can request one extension of 24 hours. If the owner approves, the timer resets.' },
    { q: 'Is this a payment gateway?', a: 'No. The money moves directly between the two parties; the platform never holds it. What the platform manages is the record, the receipt and the lock. If you intend to guarantee refunds yourself, read the note in docs/SUGGESTIONS.md before advertising that promise.' }
  ],
  related: ['transparent-pricing', 'digital-agreement', 'visit-booking']
},

{
  slug: 'digital-agreement',
  name: 'Digital Rental Agreement',
  group: 'booking',
  icon: 'fa-file-signature',
  tagline: 'Stamping, digital signatures, owner, tenant and witness — all without anyone travelling.',
  hi: { name: 'डिजिटल रेंट एग्रीमेंट', tagline: 'ई-स्टाम्प, डिजिटल सिग्नेचर, मालिक + किराएदार + गवाह — सब घर बैठे।' },
  personas: ['tenant', 'landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Two days and three journeys for one agreement',
    body: 'Buy the stamp paper, visit the typist, find a window when the owner is free, find another when the tenant is, locate a witness, then chase a notary. Two days and a meaningful fee — for every single deal.',
    bullets: [
      'Getting both parties free at the same time is the hardest part',
      'Typing errors turn into expensive problems months later',
      'Six months on, nobody can find their copy'
    ]
  },
  solution: {
    title: 'The whole agreement in twenty minutes, from wherever everyone is',
    body: 'The template already exists on the platform, and the rent, deposit and policy from the listing fill it automatically. Stamping is purchased online. Owner, tenant and witness each sign using a verified digital signature. The final PDF goes to all three and stays in the portal permanently.'
  },
  outcomes: [
    { metric: '20 min', label: 'Instead of two days' },
    { metric: '3 signatures', label: 'Owner, tenant and witness, all remote' },
    { metric: 'Permanent', label: 'The PDF stays in the portal and cannot be lost' }
  ],
  steps: [
    { title: 'Fill from the listing', body: 'Rent, deposit, maintenance and policy flow straight in. There is no opportunity for a typing error.' },
    { title: 'Stamp it online', body: 'The correct value is purchased digitally and the reference printed on the agreement.' },
    { title: 'Sign digitally', body: 'Each party gets a link and signs with a legally valid electronic signature.' },
    { title: 'Deliver and remind', body: 'The signed PDF goes to all three, a permanent copy stays in the portal, and renewal is flagged 30 days ahead.' }
  ],
  capabilities: [
    { icon: 'fa-stamp', title: 'Online stamping', body: 'Correct value, with the reference printed on the agreement.', region: 'IN' },
    { icon: 'fa-fingerprint', title: 'Verified e-signature', body: 'OTP-based and legally valid where supported.', region: 'IN' },
    { icon: 'fa-users', title: 'Remote witness', body: 'The witness signs from wherever they are.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Auto-fill from listing', body: 'What was advertised is what gets written down.' },
    { icon: 'fa-pen-nib', title: 'Drawn signature fallback', body: 'Where e-signature is unavailable, sign on canvas with ID proof attached.' },
    { icon: 'fa-calendar-xmark', title: 'Renewal alerts', body: 'Both parties reminded 30 days before expiry.' }
  ],
  demo: { type: 'agreement' },
  faqs: [
    { q: 'Is this legally valid?', a: 'Where OTP-based e-signature and digital stamping are recognised, yes — the signature is a valid electronic signature and the stamping is genuine duty. In regions where they are not, the platform produces the full agreement for wet signing instead.' },
    { q: 'What if a party cannot use e-signature?', a: 'They sign on a canvas and upload ID proof. It is a little weaker evidentially, but it works.' },
    { q: 'Can the term exceed a year?', a: 'Yes, though longer terms often make registration mandatory. The system warns you and explains the process rather than letting you create an unenforceable document.' }
  ],
  related: ['police-verification', 'token-lock', 'move-in-checklist']
},

{
  slug: 'police-verification',
  name: 'Tenant Background Check Forms',
  group: 'booking',
  icon: 'fa-building-shield',
  tagline: 'The verification form, filled in from data you already hold. Review, print, submit.',
  hi: { name: 'टेनेंट वेरिफिकेशन फॉर्म', tagline: 'वेरिफिकेशन फॉर्म अपने आप भरा हुआ — बस रिव्यू और सबमिट।' },
  region: 'IN',
  personas: ['landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'A legal requirement that almost everybody ignores',
    body: 'In many jurisdictions tenant verification is a legal obligation on the owner. Most owners skip it, because the form is long, the office is far and nobody explains the process. If something goes wrong afterwards, the liability lands squarely on the owner.',
    bullets: [
      'Around thirty fields, all filled in by hand',
      'Most owners do not know the obligation is theirs',
      'When something does go wrong, it is the owner who is exposed'
    ]
  },
  solution: {
    title: 'Fill the form from the data you already collected',
    body: 'Name, identity document, permanent address and photograph were all captured during onboarding. The verification form is populated from exactly that. The owner reviews it, signs, and either prints it or submits it through the relevant online portal.'
  },
  outcomes: [
    { metric: '30 fields', label: 'Completed automatically' },
    { metric: '2 minutes', label: 'To review and print' },
    { metric: 'On record', label: 'Proof of submission kept in the portal' }
  ],
  steps: [
    { title: 'Reuse existing data', body: 'The identity document, photo and address captured at onboarding are used directly.' },
    { title: 'Generate the form', body: 'Choose the correct regional format and a completed PDF is produced.' },
    { title: 'Review and sign', body: 'The owner reads it through and corrects anything inline before signing.' },
    { title: 'Submit and record', body: 'Submitted online or in person, with the acknowledgement saved to the portal.' }
  ],
  capabilities: [
    { icon: 'fa-file-lines', title: 'Region-specific formats', body: 'The correct form for the jurisdiction, selected automatically.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Auto-fill', body: 'Around thirty fields populated from tenant data.' },
    { icon: 'fa-image-portrait', title: 'Photo and ID attached', body: 'Uploaded documents travel with the form.' },
    { icon: 'fa-print', title: 'Print-ready PDF', body: 'Correct size and margins, ready to print as-is.' },
    { icon: 'fa-circle-check', title: 'Acknowledgement record', body: 'Proof of submission stored permanently.' },
    { icon: 'fa-triangle-exclamation', title: 'Pending alerts', body: 'A reminder if it is still outstanding a week after move-in.' }
  ],
  demo: { type: 'form' },
  faqs: [
    { q: 'Does the platform submit this to the authorities?', a: 'No. The platform fills the form and makes it ready to print or submit. The submission itself is the owner\'s legal responsibility and stays with them.' },
    { q: 'Is it needed for every resident of a shared property?', a: 'Legally, yes, for each one. That is why bulk generation exists — twenty residents\' forms in a single action.' },
    { q: 'Is this available outside its home region?', a: 'The auto-filled statutory forms are region-specific. Elsewhere the same data produces a general background-check pack you can hand to a local provider.' }
  ],
  related: ['digital-agreement', 'move-in-checklist', 'tenant-portal']
},

{
  slug: 'move-in-checklist',
  name: 'Move-in & Move-out Checklist',
  group: 'booking',
  icon: 'fa-clipboard-check',
  tagline: 'Meter readings, inventory and a photo of the keys changing hands. The deposit argument ends here.',
  hi: { name: 'मूव-इन और मूव-आउट चेकलिस्ट', tagline: 'मीटर रीडिंग, इन्वेंट्री और चाबी हैंडओवर की फोटो — डिपॉज़िट का झगड़ा खत्म।' },
  personas: ['tenant', 'landlord', 'pg-owner', 'rental-broker'],
  problem: {
    title: 'The deposit argument always happens on the way out',
    body: 'The owner says the marks on the wall are new. The tenant says they were always there. Nobody wrote down the meter reading. The result is a third of the deposit withheld and a relationship ruined.',
    bullets: [
      'No record exists of what condition the property was in on day one',
      'Whose final utility bill it is becomes a dispute every time',
      'Appliances and fittings are tracked entirely by memory'
    ]
  },
  solution: {
    title: 'Photographed by both sides, signed by both sides',
    body: 'On move-in day, a digital checklist: a photo of every room, a close-up of the meter reading, an inventory of appliances and fittings, and a photo of the keys being handed over. Both parties sign. On the way out the same checklist opens side by side. There is simply nothing left to argue about.'
  },
  outcomes: [
    { metric: 'Before/after', label: 'Two photographs of every item' },
    { metric: 'Meters', label: 'Readings captured with a timestamp' },
    { metric: 'No disputes', label: 'Deposit settled against evidence' }
  ],
  steps: [
    { title: 'Capture on move-in', body: 'Photograph each room, the meters and every inventory item. The app builds the list as you go.' },
    { title: 'Both parties sign', body: 'Owner and tenant sign the checklist digitally, and both receive the PDF.' },
    { title: 'Compare on move-out', body: 'The same checklist runs again, presented side by side with the original.' },
    { title: 'Settle the deposit', body: 'Deductions only for what genuinely changed. The rest is returned immediately.' }
  ],
  capabilities: [
    { icon: 'fa-camera-retro', title: 'Room-by-room photos', body: 'Condition of every room, timestamped.' },
    { icon: 'fa-gauge', title: 'Meter photographs', body: 'Close-up proof of electricity and water readings.' },
    { icon: 'fa-list-check', title: 'Inventory list', body: 'Every appliance and fitting, with its condition noted.' },
    { icon: 'fa-key', title: 'Key handover proof', body: 'How many keys were handed over, photographed.' },
    { icon: 'fa-images', title: 'Before/after view', body: 'Side-by-side comparison at move-out.' },
    { icon: 'fa-file-invoice-dollar', title: 'Deposit calculation', body: 'Line by line, every deduction backed by evidence.' }
  ],
  demo: { type: 'checklist' },
  faqs: [
    { q: 'How many photos are needed?', a: 'At minimum one per room, one of each meter and one of the keys. More is better, and the app keeps prompting.' },
    { q: 'What about existing tenants with no move-in record?', a: 'Create a "current condition" checklist today. It becomes the baseline for their eventual move-out.' },
    { q: 'Does this work for individual rooms and beds?', a: 'Yes, right down to bed level — storage, mattress and fittings recorded separately for each.' }
  ],
  related: ['digital-agreement', 'vacate-management', 'maintenance-desk']
}

];
