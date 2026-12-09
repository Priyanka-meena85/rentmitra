module.exports = [

/* ===================== TRUST & VERIFICATION ===================== */
{
  slug: 'verified-listings',
  name: 'Live Verified Listings',
  group: 'trust',
  icon: 'fa-circle-check',
  tagline: 'Every listing carries a date-stamped verification photo and the name of the person who checked it.',
  hi: { name: 'लाइव वेरिफाइड लिस्टिंग', tagline: 'हर लिस्टिंग पर डेट-स्टैंप्ड फोटो और वेरिफाई करने वाले का नाम।' },
  personas: ['buyer-seller', 'tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'Nobody believes an online listing any more',
    body: 'A renter has no way to tell whether the photos are two years old or the unit was taken last month. Seven calls in ten end on that one question — "is this still available?" — and the answer is usually no.',
    bullets: [
      'Photos are edited, or belong to a different unit entirely',
      'The listing is three months old and the property went months ago',
      'No way to confirm whether you are talking to the owner or a sub-agent'
    ]
  },
  solution: {
    title: 'Make verification visible, not claimed',
    body: 'Every property carries a live verification record: who checked it, on what date, standing where. The date is burned into the photo itself, so an old image cannot be quietly reused. The owner\'s ID-verified status is shown separately, as its own check.'
  },
  outcomes: [
    { metric: '7 days', label: 'Maximum verification age before the badge greys out' },
    { metric: '100%', label: 'Of listings show the verifier\'s name and contact' },
    { metric: '3x', label: 'More visit requests on verified listings' }
  ],
  steps: [
    { title: 'Verify on site', body: 'The agent arrives at the property and shoots the photos in the app. GPS and timestamp are recorded by the app and cannot be set by hand.' },
    { title: 'Burn the date in', body: 'The date and area are printed permanently into the image. Crop it or reuse it and the stamp travels with it.' },
    { title: 'Check the owner once', body: 'The owner\'s government ID or professional registration is verified a single time. Every listing they post afterwards carries the verified-owner check.' },
    { title: 'Let the badge expire', body: 'After seven days the badge greys out on its own and the agent gets a re-verify reminder. A stale listing cannot sit there looking fresh.' }
  ],
  capabilities: [
    { icon: 'fa-camera', title: 'Date-stamped photos', body: 'A burned-in date on every image makes recycling old photos impossible.' },
    { icon: 'fa-location-dot', title: 'GPS-tagged visit', body: 'Verification only counts when the agent was genuinely at the property.' },
    { icon: 'fa-id-card', title: 'Owner ID verified', body: 'Verified once, then shown as a check on every listing they post.' },
    { icon: 'fa-user-check', title: 'Named verifier', body: 'Who checked it — name, photo and contact — right on the listing.' },
    { icon: 'fa-hourglass-half', title: 'Seven-day expiry', body: 'The badge greys out automatically and stale listings fall down the results.' },
    { icon: 'fa-flag', title: 'Report a listing', body: 'One tap to flag something wrong, reviewed within 24 hours.' }
  ],
  demo: { type: 'verify' },
  faqs: [
    { q: 'What if the owner will not share a government ID?', a: 'That is fine. They can verify with a professional registration, a property tax receipt or a utility bill instead. The listing still goes live — it shows "Document Verified" rather than "ID Verified".' },
    { q: 'Can the date stamp be removed from a photo?', a: 'No. It is burned into the image rather than drawn over it. That is precisely why renters trust it.' },
    { q: 'How often does a property need re-verifying?', a: 'Every seven days while it is available. Once it is let or sold the listing archives itself, so re-verification stops.' }
  ],
  related: ['video-tours', 'trust-score', 'real-reviews']
},

{
  slug: 'video-tours',
  name: '360° & Live Video Tours',
  group: 'trust',
  icon: 'fa-video',
  tagline: 'Walk the whole property from where you are, or go live on video with the agent.',
  hi: { name: '360° और लाइव वीडियो टूर', tagline: 'घर बैठे पूरी प्रॉपर्टी देखें, या एजेंट के साथ लाइव वीडियो कॉल पर।' },
  personas: ['tenant', 'rental-broker', 'sales-agent'],
  problem: {
    title: 'Book a visit from photos, waste the afternoon',
    body: 'Someone travels three hours and works out in four minutes that the place is not for them. The agent has lost a day and the visitor has lost their patience.',
    bullets: [
      'Wide-angle photos make every room look twice its size',
      'Damp, noise and the actual view out of the window never make it into a photo',
      'House rules and who is allowed to live there are never on the listing'
    ]
  },
  solution: {
    title: 'Show the truth before the journey',
    body: 'A 360° tour lets people walk the rooms themselves — into corners, at the ceiling, out of the balcony. If they are still unsure, one tap on "Live Video Tour" puts them on a real-time call with the agent, who shows them whatever they ask to see.'
  },
  outcomes: [
    { metric: '60%', label: 'Fewer wasted site visits' },
    { metric: '4 min', label: 'Average live tour, with no travel at all' },
    { metric: '2.5x', label: 'Higher booking rate after a tour' }
  ],
  steps: [
    { title: 'Capture in 360°', body: 'The agent turns slowly with a phone to capture each room. No special camera is needed.' },
    { title: 'Let them explore', body: 'Visitors drag to look into corners, move room to room, and check the view and the ceiling themselves.' },
    { title: 'Request a live call', body: 'Still unsure? One tap sends a slot request. Once the agent confirms, the video call opens.' },
    { title: 'Keep the recording', body: 'The live tour is saved to the visitor\'s portal so they can show it to family before deciding.' }
  ],
  capabilities: [
    { icon: 'fa-panorama', title: '360° room tour', body: 'A full sphere of every room, shot on a phone with no extra hardware.' },
    { icon: 'fa-phone-volume', title: 'Live video tour', body: 'A real-time call with the agent, who shows whatever is asked.' },
    { icon: 'fa-clock', title: 'Slot requests', body: 'The visitor picks a time, the agent confirms. Neither side waits around.' },
    { icon: 'fa-floppy-disk', title: 'Tour recordings', body: 'Saved in the portal, ready to share with whoever else decides.' },
    { icon: 'fa-sun', title: 'Daylight marker', body: 'The time of day the tour was shot is stated plainly.' },
    { icon: 'fa-share-nodes', title: 'Share by link', body: 'Opens straight in a browser — no app install to see a tour.' }
  ],
  demo: { type: 'tour' },
  faqs: [
    { q: 'Do I need a special 360 camera?', a: 'No. An ordinary smartphone is enough. The app guides the agent on where to stand and how far to turn.' },
    { q: 'Does the visitor have to install an app for a live tour?', a: 'No. The link opens in a browser. Send it over any messaging app, tap, and the call starts.' },
    { q: 'What happens on a slow connection?', a: 'The live tour drops automatically to audio plus low-frame video rather than cutting the call.' }
  ],
  related: ['verified-listings', 'visit-booking', 'locality-map']
},

{
  slug: 'trust-score',
  name: 'Tenant & Owner Trust Score',
  group: 'trust',
  icon: 'fa-star-half-stroke',
  tagline: 'A score on both sides — the renter and the owner. Bad behaviour becomes expensive.',
  hi: { name: 'टेनेंट और ओनर ट्रस्ट स्कोर', tagline: 'दोनों तरफ का स्कोर — किराएदार का भी, मालिक का भी।' },
  personas: ['tenant', 'landlord', 'rental-broker', 'pg-owner'],
  problem: {
    title: 'Trust is only ever demanded in one direction',
    body: 'Owners ask renters for background checks, proof of income and three references. Renters have no way at all to assess the owner. Whether the deposit comes back is left entirely to hope.',
    bullets: [
      'Withholding 30-40% of a deposit is common and rarely challenged',
      'A good renter has to rebuild trust from zero at every single move',
      'A renter who defaults simply rents somewhere else next month'
    ]
  },
  solution: {
    title: 'Record both sides, show both sides',
    body: 'The renter\'s score comes from payment timing, the condition of the property and whether notice was given. The owner\'s score comes from how fast deposits are returned, how quickly repairs are answered and whether the agreement matched what was advertised. Both are public — which is exactly why both sides behave.'
  },
  outcomes: [
    { metric: 'Both sides', label: 'Renters and owners are scored alike' },
    { metric: '5 signals', label: 'Every score is built from five measurable events' },
    { metric: '18 days', label: 'Average deposit return once scores are visible' }
  ],
  steps: [
    { title: 'Record behaviour', body: 'When rent arrived, when a complaint was resolved, when the deposit came back — all of it is already on the platform.' },
    { title: 'Calculate monthly', body: 'Scores refresh every month on a 12-month rolling average, so one bad month does not define anyone.' },
    { title: 'Show it both ways', body: 'Renters see the owner\'s score on the listing. Owners see the renter\'s score on the application.' },
    { title: 'Allow disputes', body: 'A wrong rating can be disputed within seven days. Both sides submit evidence before anything is corrected.' }
  ],
  capabilities: [
    { icon: 'fa-clock-rotate-left', title: 'On-time payment record', body: 'How many months on time, how many late — without naming and shaming.' },
    { icon: 'fa-hand-holding-dollar', title: 'Deposit return speed', body: 'The owner\'s average days-to-refund, shown as a number.' },
    { icon: 'fa-screwdriver-wrench', title: 'Repair response', body: 'Average time from complaint raised to complaint closed.' },
    { icon: 'fa-broom', title: 'Property condition', body: 'Rated from the move-out inventory photos, not from opinion.' },
    { icon: 'fa-scale-balanced', title: 'Dispute window', body: 'Seven fair days, with evidence required from both sides.' },
    { icon: 'fa-shield', title: 'Portable score', body: 'A good renter carries their record to the next property.' }
  ],
  demo: { type: 'score' },
  faqs: [
    { q: 'A new renter has no history — what do they get?', a: 'They show as "Unrated", not as zero. Scoring begins after three months, so nobody is penalised simply for being new.' },
    { q: 'What stops an owner leaving a vindictive rating?', a: 'Scores are built only from recorded events — payment dates, complaint logs, inventory photos. There is no free-text star an owner can lower at will.' },
    { q: 'Does the score work anywhere else?', a: 'Across every listing on the platform. A renter can also export it as a PDF to show elsewhere.' }
  ],
  related: ['real-reviews', 'verified-listings', 'tenant-portal']
},

{
  slug: 'real-reviews',
  name: 'Verified Move-in Reviews',
  group: 'trust',
  icon: 'fa-comments',
  tagline: 'Reviews only from people who actually moved in.',
  hi: { name: 'वेरिफाइड मूव-इन रिव्यू', tagline: 'रिव्यू सिर्फ उस व्यक्ति का जो सच में वहां रहा हो।' },
  personas: ['tenant', 'rental-broker', 'landlord'],
  problem: {
    title: 'Testimonials nobody reads',
    body: 'A line of praise attributed to a first name and a city convinces no one any more. Everyone assumes the company wrote it themselves, and everyone is usually right.',
    bullets: [
      'Names and photos lifted from stock libraries',
      'No date, no property, no evidence of anything',
      'Every single one is five stars — which is the clearest warning sign of all'
    ]
  },
  solution: {
    title: 'Tie the review to the agreement',
    body: 'Only someone whose digital agreement is registered against that property can review it. The review shows the property, the month they moved in and a verified badge. Three-star reviews stay visible — which is the only reason the five-star ones are believable.'
  },
  outcomes: [
    { metric: 'Agreement-linked', label: 'A review requires a real tenancy' },
    { metric: '30 days', label: 'After move-in before the review window opens' },
    { metric: 'All visible', label: 'Low ratings are published, never buried' }
  ],
  steps: [
    { title: 'Register the agreement', body: 'Signing the digital agreement creates the link between person and property.' },
    { title: 'Invite after 30 days', body: 'The review link arrives a month after move-in — never in the first week, which is always a honeymoon.' },
    { title: 'Rate by category', body: 'Owner conduct, property condition, the building, utilities — separate ratings rather than one blunt star.' },
    { title: 'Publish with proof', body: 'Each review carries a "Verified move-in" badge with the month and property type.' }
  ],
  capabilities: [
    { icon: 'fa-file-contract', title: 'Agreement-gated', body: 'No agreement, no review. Fabricating one is not possible.' },
    { icon: 'fa-calendar-check', title: 'Move-in date shown', body: 'Which month the review describes is stated plainly.' },
    { icon: 'fa-sliders', title: 'Category ratings', body: 'Owner, property, building and utilities scored separately.' },
    { icon: 'fa-image', title: 'Photo reviews', body: 'Residents can attach their own photos taken after moving in.' },
    { icon: 'fa-reply', title: 'One owner reply', body: 'Owners get a single public right of reply — fair to both sides.' },
    { icon: 'fa-eye', title: 'Negatives stay up', body: 'Low ratings are never hidden. That is what makes the rest credible.' }
  ],
  demo: { type: 'reviews' },
  faqs: [
    { q: 'Can an owner delete a bad review?', a: 'No. They can reply publicly, or dispute a factual error. Deletion is not available to anyone.' },
    { q: 'Can a reviewer stay anonymous?', a: 'Yes — the name can be hidden. The "Verified move-in" badge and the month still show.' },
    { q: 'What about residents from before digital agreements?', a: 'Their reviews carry a separate "Legacy review" tag, clearly marked as pending verification.' }
  ],
  related: ['trust-score', 'verified-listings', 'tenant-portal']
}

];
