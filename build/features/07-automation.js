/** Group: automation — WhatsApp & AI Assistant */
module.exports = [

{
  slug: 'whatsapp-automation',
  name: 'WhatsApp Automation (n8n)',
  group: 'automation',
  icon: 'fa-whatsapp',
  iconStyle: 'fa-brands',
  tagline: 'Lead ka reply 10 second me, rent reminder apne aap, support 24x7 — n8n flows se.',
  priority: 4,
  personas: ['rental-broker', 'pg-owner', 'landlord', 'builder', 'resale-dealer'],
  problem: {
    title: 'Lead ka reply raat ko 11 baje nahi jaata, aur lead chali jaati hai',
    body: 'Client raat 11 baje WhatsApp pe "2BHK Indirapuram me kya rate hai?" poochta hai. Aap so rahe ho. Subah tak woh kisi aur broker ko message kar chuka hota hai. Aur rent reminder — 40 tenants ko manually message bhejna 90 minute ka kaam hai, har mahine.',
    bullets: [
      'Pehla reply dene wala broker hi deal leta hai',
      'Rent reminder manually bhejne me har mahine 90 minute',
      'Support ke wahi 10 sawaal roz, baar-baar type karne padte hain'
    ]
  },
  solution: {
    title: 'n8n ke 4 ready flows, aapke apne WhatsApp number pe',
    body: 'Platform n8n ke liye 4 banaye-banaye workflow deta hai jo seedha import ho jaate hain. Naya lead message aaye to 10 second me reply aur CRM me entry. Rent due se 3 din pehle, due date pe aur overdue pe apne aap reminder with UPI link. Support ka sawaal aaye to assistant jawab de, aur na samajh aaye to aapko handover kar de — sab aapke apne WhatsApp Business number se.'
  },
  outcomes: [
    { metric: '10 sec', label: 'Lead ka pehla reply, 24x7' },
    { metric: '4 flow', label: 'Import-ready n8n workflows' },
    { metric: '90 min', label: 'Har mahine bachte hain' }
  ],
  steps: [
    { title: 'n8n me import', body: 'automation/ folder ke 4 JSON files n8n me import karo. Har node pehle se juda hua hai.' },
    { title: 'Credentials daalo', body: 'WhatsApp Business API token aur platform ka webhook URL. Bas do cheezein.' },
    { title: 'Flow activate', body: 'Har flow ko on karo. Rent reminder cron pe chalta hai, baaki webhook pe.' },
    { title: 'Handover rule set karo', body: 'Kaunse sawaal pe assistant khud jawab de, kaunse pe aapko turant bula le — aap decide karte ho.' }
  ],
  capabilities: [
    { icon: 'fa-bolt', title: 'Lead auto-responder', body: 'Naya message aate hi reply + CRM entry + aapko alert.' },
    { icon: 'fa-calendar-check', title: 'Rent reminder cron', body: 'Due se 3 din pehle, due date pe, aur overdue pe.' },
    { icon: 'fa-link', title: 'UPI link in message', body: 'Tenant ka naam, amount aur seedha payment link.' },
    { icon: 'fa-headset', title: 'Support auto-reply', body: 'Common sawaal ka jawab turant, assistant se.' },
    { icon: 'fa-user-tie', title: 'Human handover', body: 'Mushkil sawaal pe turant aapko transfer, context ke saath.' },
    { icon: 'fa-chart-column', title: 'Delivery log', body: 'Kaunsa message gaya, kisko, kab — sab record.' }
  ],
  demo: { type: 'flow' },
  faqs: [
    { q: 'WhatsApp Business API chahiye?', a: 'Automatic sending ke liye haan — WhatsApp Business API (Meta Cloud API ya koi BSP) chahiye. Uske bina platform "prepare and tap send" mode me chalta hai: message draft ho jaata hai, WhatsApp khulta hai, aap Send dabate ho.' },
    { q: 'n8n kahan chalega?', a: 'Apne server pe self-host karo (free) ya n8n cloud le lo. Dono me yahi JSON import hote hain.' },
    { q: 'Kya ye spam ban jaayega?', a: 'Nahi, agar rules follow karo: sirf apne tenants aur apne leads ko, aur unhone pehle aapko message kiya ho ya consent diya ho. Template messages Meta se approve karane padte hain. Flow me opt-out handling built-in hai.' },
    { q: 'Daily reminder ki koi limit hai?', a: 'Starter plan me 10/din, Basic se upar unlimited. WhatsApp ke apne rate limits alag se lagte hain.' }
  ],
  related: ['ai-assistant', 'rent-collection', 'broker-crm']
},

{
  slug: 'ai-assistant',
  name: 'Mitraa — Your Trained Assistant',
  group: 'automation',
  icon: 'fa-comments',
  tagline: 'Platform pe trained assistant jo insaan ki tarah baat karta hai, bot ki tarah nahi.',
  priority: 4,
  personas: ['rental-broker', 'tenant', 'pg-owner', 'landlord'],
  problem: {
    title: 'Chatbots itne bure hain ki log unse baat hi nahi karte',
    body: 'Aam chatbot do cheezein karta hai — ya to "Main ek AI assistant hoon" bolke bharosa khatam kar deta hai, ya rent aur deposit ke numbers apne mann se bana deta hai. Dono me client ka vishwas jaata hai.',
    bullets: [
      'Generic bot aapke flats, rates aur policy kuch nahi jaanta',
      'Galat price bol de to deal pe asar padta hai',
      'Formal angrezi me jawab deta hai, jo local client padhta hi nahi'
    ]
  },
  solution: {
    title: 'Assistant jo sirf aapka data jaanta hai',
    body: 'Mitraa aapke platform ke actual data pe trained hai — aapki listings, aapke rates, aapki policies, aapke plans. Hinglish me baat karta hai, insaan ki tarah. Numbers hamesha database se aate hain, kabhi bana ke nahi. Jo sawaal confidence se answer na ho, woh turant Sharma Ji ko transfer ho jaata hai — guess karke galat nahi bolta.'
  },
  outcomes: [
    { metric: '32 topic', label: 'Platform ke apne features pe trained' },
    { metric: '0 made-up', label: 'Prices database se, warna handover' },
    { metric: 'Hinglish', label: 'Jaise aap apne client se baat karte ho' }
  ],
  steps: [
    { title: 'Knowledge auto-build', body: 'Platform ke saare features, plans aur policies se knowledge base apne aap banta hai. Naya feature add karo, assistant apne aap seekh jaata hai.' },
    { title: 'Intent samajhna', body: 'Client ka sawaal kis baare me hai — rent, visit, token, complaint — assistant pehchanta hai.' },
    { title: 'Jawab with proof', body: 'Jawab platform ke data se. Jahan number bolta hai, wahan source bhi hota hai.' },
    { title: 'Handover', body: 'Confidence kam ho to "Main Sharma Ji se baat karwata hoon" — aur poora context unko bhej deta hai.' }
  ],
  capabilities: [
    { icon: 'fa-graduation-cap', title: 'Platform pe trained', body: 'Aapke features, rates aur policies — aur kuch nahi.' },
    { icon: 'fa-comment-dots', title: 'Hinglish, insaani', body: 'Chhote jawab, natural tone. "I am an AI" kabhi nahi bolta.' },
    { icon: 'fa-shield-halved', title: 'No made-up numbers', body: 'Price database se. Na mile to poochta hai, banata nahi.' },
    { icon: 'fa-hand', title: 'Smart handover', body: 'Confidence threshold se neeche — turant insaan ko.' },
    { icon: 'fa-sliders', title: 'Aap train karo', body: 'Apne sawaal-jawab add karo, tone badlo, rules set karo.' },
    { icon: 'fa-plug', title: 'Web + WhatsApp', body: 'Website widget aur WhatsApp, dono pe wahi assistant.' }
  ],
  demo: { type: 'chat' },
  faqs: [
    { q: 'Kya ye ChatGPT jaisa hai?', a: 'Nahi. Ye aapke platform ke data pe chalne wala intent engine hai — isliye ye free hai, instant hai, aur galat price kabhi nahi bolta. Agar aap chaho to ek optional LLM layer bhi lagayi ja sakti hai jo mushkil sawaalon ki bhasha behtar bana de.' },
    { q: 'Client ko pata chalega ki ye bot hai?', a: 'Assistant kabhi jhooth nahi bolta ki woh insaan hai. Agar koi seedha poochhe "aap bot ho?", to woh saaf bolta hai ki woh Sharma Ji ka digital assistant hai. Baaki waqt woh natural tone me baat karta hai — formal bot language use nahi karta.' },
    { q: 'Main apne jawab add kar sakta hoon?', a: 'Haan. src/assistant/knowledge.js me apne Q&A, rules aur tone add karo. Platform ke apne features se knowledge apne aap aata rehta hai.' },
    { q: 'Galat jawab de diya to?', a: 'Har conversation log hoti hai. Jo sawaal handover hue ya galat gaye, unki list banti hai — unhi se aap assistant ko behtar karte jaate ho.' }
  ],
  related: ['whatsapp-automation', 'tenant-portal', 'broker-crm']
}

];
