/** Group: automation — Messaging & AI Assistant */
module.exports = [

{
  slug: 'whatsapp-automation',
  name: 'Messaging Automation (n8n)',
  group: 'automation',
  icon: 'fa-whatsapp',
  iconStyle: 'fa-brands',
  tagline: 'Leads answered in ten seconds, rent reminders that send themselves, support around the clock.',
  hi: { name: 'मैसेजिंग ऑटोमेशन (n8n)', tagline: 'लीड का जवाब 10 सेकंड में, रेंट रिमाइंडर अपने आप, सपोर्ट 24x7।' },
  priority: 3,
  personas: ['rental-broker', 'pg-owner', 'landlord', 'builder', 'sales-agent'],
  problem: {
    title: 'The enquiry arrives at eleven at night, and by morning it is gone',
    body: 'Someone messages late asking what a two-bedroom costs. You are asleep. By morning they have messaged three other agents and one of them replied. Meanwhile, sending rent reminders to forty tenants by hand is an hour and a half of work, every month, forever.',
    bullets: [
      'Whoever replies first generally gets the deal',
      'Manual rent reminders cost around ninety minutes a month',
      'The same ten support questions get typed out again every day'
    ]
  },
  solution: {
    title: 'Four ready-made n8n flows, running on your own number',
    body: 'The platform ships four workflows that import straight into n8n. A new enquiry gets a reply within ten seconds and an entry in the CRM. Rent reminders go out three days before, on the due date and once overdue, each carrying a payment link. Support questions are answered by the assistant, and anything it cannot handle is handed to you — all from your own business number.'
  },
  outcomes: [
    { metric: '10 sec', label: 'To the first reply, at any hour' },
    { metric: '4 flows', label: 'Import-ready n8n workflows' },
    { metric: '90 min', label: 'Saved every month' }
  ],
  steps: [
    { title: 'Import into n8n', body: 'Four JSON files from the automation folder. Every node is already wired up.' },
    { title: 'Add credentials', body: 'Your messaging API token and the platform webhook URL. Two things.' },
    { title: 'Activate the flows', body: 'Rent reminders run on a schedule; the rest run on webhooks.' },
    { title: 'Set the handover rule', body: 'You decide which questions the assistant answers and which come straight to you.' }
  ],
  capabilities: [
    { icon: 'fa-bolt', title: 'Lead auto-responder', body: 'Instant reply, a CRM entry and an alert to you.' },
    { icon: 'fa-calendar-check', title: 'Scheduled rent reminders', body: 'Three days before, on the day, and once overdue.' },
    { icon: 'fa-link', title: 'Payment link in the message', body: 'Name, amount and a direct link to pay.', region: 'IN' },
    { icon: 'fa-headset', title: 'Support auto-reply', body: 'Common questions answered immediately by the assistant.' },
    { icon: 'fa-user-tie', title: 'Human handover', body: 'Hard questions transferred to you with the full context.' },
    { icon: 'fa-chart-column', title: 'Delivery log', body: 'Which message went to whom, and when.' }
  ],
  demo: { type: 'flow' },
  faqs: [
    { q: 'Do I need a business messaging API account?', a: 'For automatic sending, yes. Approval typically takes a few days, so start that paperwork early — it is usually the thing holding a launch up. Without it the platform runs in "prepare and tap send" mode: the message is drafted, the app opens, you press send.' },
    { q: 'Where does n8n run?', a: 'Self-host it on your own server at no cost, or use their cloud. The same JSON imports into both.' },
    { q: 'Could this get my number banned?', a: 'Only if you break the rules. Message only your own tenants and leads, get your templates approved, and honour opt-outs — opt-out handling is built into the flows. A ban takes your main channel down with no warning, so this is worth taking seriously.' },
    { q: 'Is there a daily limit?', a: 'Ten a day on Starter and unlimited above that. The messaging provider applies its own rate limits separately.' }
  ],
  related: ['ai-assistant', 'rent-collection', 'broker-crm']
},

{
  slug: 'ai-assistant',
  name: 'Mitraa — Your Trained Assistant',
  group: 'automation',
  icon: 'fa-comments',
  tagline: 'An assistant trained on your platform that talks like a person, not like a chatbot.',
  hi: { name: 'मित्रा — आपका ट्रेन्ड असिस्टेंट', tagline: 'आपके प्लेटफॉर्म पर ट्रेन्ड असिस्टेंट जो इंसान की तरह बात करता है।' },
  priority: 6,
  personas: ['rental-broker', 'tenant', 'pg-owner', 'landlord'],
  problem: {
    title: 'Chatbots are bad enough that people refuse to use them',
    body: 'The typical chatbot does one of two things: announces that it is an AI and destroys the conversation, or invents a rent figure that turns out to be wrong. Both cost you the customer.',
    bullets: [
      'A generic bot knows nothing about your properties, rates or policies',
      'A made-up price does real damage to a real deal',
      'It answers in stiff formal language nobody reads'
    ]
  },
  solution: {
    title: 'An assistant that only knows your data',
    body: 'Mitraa is trained on what is actually on your platform — your listings, your rates, your policies, your plans. It speaks naturally, in the customer\'s own register. Numbers always come from the database and are never invented. Anything it cannot answer confidently is handed to a human immediately rather than guessed at.'
  },
  outcomes: [
    { metric: '32 topics', label: 'Trained on the platform\'s own features' },
    { metric: 'Zero invented', label: 'Prices come from the database, or it hands over' },
    { metric: 'Natural', label: 'The way you would actually speak to a customer' }
  ],
  steps: [
    { title: 'Knowledge builds itself', body: 'The knowledge base is generated from every feature, plan and policy. Add a feature and the assistant learns it automatically.' },
    { title: 'Understand the intent', body: 'Rent, visits, bookings, complaints — the assistant works out what is being asked.' },
    { title: 'Answer with evidence', body: 'Answers come from platform data, and figures carry their source.' },
    { title: 'Hand over', body: 'Below its confidence threshold it says so, connects a human, and passes the whole conversation across.' }
  ],
  capabilities: [
    { icon: 'fa-graduation-cap', title: 'Trained on your platform', body: 'Your features, rates and policies — and nothing else.' },
    { icon: 'fa-comment-dots', title: 'Natural, human register', body: 'Short answers in a normal tone. It never opens with "As an AI".' },
    { icon: 'fa-shield-halved', title: 'No invented numbers', body: 'Prices come from the database. If it has none, it asks rather than guesses.' },
    { icon: 'fa-hand', title: 'Smart handover', body: 'Below the confidence threshold, a human takes over at once.' },
    { icon: 'fa-sliders', title: 'You train it', body: 'Add your own questions and answers, change the tone, set the rules.' },
    { icon: 'fa-plug', title: 'Web and messaging', body: 'The same assistant on the website widget and in chat.' }
  ],
  demo: { type: 'chat' },
  faqs: [
    { q: 'Is this like a general-purpose AI chatbot?', a: 'No. It is an intent engine running against your platform\'s data, which is why it is free, instant and never quotes a wrong price. An optional language layer can be added to smooth the phrasing of harder answers.' },
    { q: 'Will customers realise it is not a person?', a: 'It never claims to be human. Asked directly whether it is a bot, it says plainly that it is a digital assistant for the team. The rest of the time it simply speaks naturally instead of in bot language.' },
    { q: 'Can I add my own answers?', a: 'Yes, in src/assistant/knowledge.js — your own questions, rules and tone. Knowledge about platform features continues to flow in on its own.' },
    { q: 'What happens when it gets something wrong?', a: 'Every conversation is logged. Questions that were handed over or answered badly form a list, and that list is how you improve it.' }
  ],
  related: ['whatsapp-automation', 'tenant-portal', 'broker-crm']
}

];
