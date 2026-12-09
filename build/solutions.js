/**
 * RentMitraa — Problem → Solution catalog.
 * Drives /solutions.html and feeds the AI assistant's objection handling.
 * Every `fix` must reference a real feature slug from build/features/.
 */

const PILLARS = [
  {
    slug: 'trust',
    name: 'Bharosa (Trust)',
    icon: 'fa-shield-halved',
    headline: 'Log aaj bhi broker pe bharosa nahi karte',
    summary: 'Fake photo, purani listing aur chhupe hue charges — teeno milke har deal se pehle shak paida karte hain. Trust technical problem nahi hai, par iska solution technical hai: har daava verify karo aur verification dikhao.',
    problems: [
      {
        p: 'Listing ki photo purani hai ya kisi aur flat ki',
        why: 'Tenant 3 ghante travel karke pahunchta hai aur 4 minute me samajh jaata hai ki dhoka hua.',
        s: 'Har photo pe burn-in date stamp aur GPS-verified visit. Badge 7 din me khud expire ho jaata hai.',
        fix: ['verified-listings', 'video-tours']
      },
      {
        p: 'Owner asli hai ya sub-broker, confirm karne ka tarika nahi',
        why: 'Deal ke beech me pata chalta hai ki jo "owner" tha woh bhi ek broker tha.',
        s: 'Aadhaar ya RERA se ek baar ID verification, phir har listing pe verified-owner tick.',
        fix: ['verified-listings', 'trust-score']
      },
      {
        p: 'Testimonials fake lagte hain — sab 5-star, koi date nahi',
        why: 'Sab 5-star hona hi sabse bada red flag hai. Koi padhta hi nahi.',
        s: 'Review sirf us tenant ka jiska agreement us flat pe register hai. Move-in month aur property name ke saath. 2-star bhi public.',
        fix: ['real-reviews']
      },
      {
        p: 'Owner deposit ka 30-40% kaat leta hai, tenant kuch nahi kar sakta',
        why: 'Bharosa sirf ek taraf se maanga jaata hai — tenant ko parakha jaata hai, owner ko nahi.',
        s: 'Dono ka public trust score. Owner ka score deposit refund speed aur repair response se banta hai.',
        fix: ['trust-score', 'move-in-checklist']
      },
      {
        p: 'Photo dekhkar visit, aur visit pe nirasha',
        why: 'Wide-angle photo kamre ko dugna dikhati hai. Seelan kabhi photo me nahi aati.',
        s: '360° tour jisme tenant khud corner tak dekhe, aur live video call tour agent ke saath.',
        fix: ['video-tours', 'locality-map']
      }
    ]
  },
  {
    slug: 'money',
    name: 'Paisa (Money Flow)',
    icon: 'fa-indian-rupee-sign',
    headline: 'Token ke baad kya hota hai — kisi ko clear nahi',
    summary: 'Paisa jahan involve hota hai wahan sabse zyada confusion hai. Kitna lagega, kab lagega, wapas milega ya nahi — teeno sawaalon ka jawab abhi mooh-zubani milta hai. Har jawab likhit aur automatic hona chahiye.',
    problems: [
      {
        p: '₹12,000 wala flat asal me ₹26,000 maangta hai',
        why: 'Deposit, maintenance, brokerage aur agreement charges hamesha baad me bataye jaate hain. Deal wahin toot ti hai.',
        s: 'Pehli screen pe hi Total Move-in Cost ka breakdown. Jo dikha, wahi agreement me — warna token 100% refund.',
        fix: ['transparent-pricing', 'compare-properties']
      },
      {
        p: 'Token dene ke baad sirf UPI screenshot milta hai',
        why: 'Na receipt, na likhit guarantee ki flat hold hai. Agle din flat kisi aur ko.',
        s: 'Instant PDF receipt WhatsApp pe, listing pe public "Locked" status, aur 24-ghante ka live countdown.',
        fix: ['token-lock']
      },
      {
        p: 'Refund policy har baar badal jaati hai',
        why: 'Jo baat likhi nahi gayi, woh baad me kabhi yaad nahi aati.',
        s: 'Refund policy receipt pe hi chhapi hoti hai — flat pasand nahi aaya to 24 ghante me 100% wapas.',
        fix: ['token-lock', 'digital-agreement']
      },
      {
        p: 'Rent ka hisaab diary aur yaadasht pe chalta hai',
        why: '12 tenants, 12 due dates, aadha cash aadha UPI — mahine ke end me kuch clear nahi hota.',
        s: 'Collected, pending aur overdue live. Partial payment bhi sahi track. Receipt ek tap me.',
        fix: ['rent-collection', 'monthly-billing']
      },
      {
        p: 'Bijli ka hisaab har PG ka sabse bada jhagda hai',
        why: 'Reading kisi ne note nahi ki, rate pe behas, aur koi proof nahi.',
        s: 'Meter reading ya direct units, custom per-unit rate, aur meter ki photo bill ke saath attach.',
        fix: ['electricity-billing', 'monthly-billing']
      },
      {
        p: 'Rent to pata hai, bachaa kitna — kabhi pata nahi',
        why: 'Plumber, safai, tanker — sab cash me jaata hai aur kahin likha nahi jaata.',
        s: 'Category-wise expense tracking receipt attach ke saath, aur property-wise aaya/gaya/bacha.',
        fix: ['expense-tracker', 'owner-payouts']
      }
    ]
  },
  {
    slug: 'after-shift',
    name: 'Shift Ke Baad (Retention)',
    icon: 'fa-house-chimney-user',
    headline: 'Tenant shift ho gaya, aur broker gayab ho gaya',
    summary: 'Yahi wo jagah hai jahan har broker fail hota hai aur jahan asli business chhupa hai. Deal ek baar hoti hai, par rent 11 mahine aata hai. Jo broker shift ke baad bhi kaam ka rehta hai, usi ko dobara call aata hai.',
    problems: [
      {
        p: 'Chabi mili, commission mila, baat khatam',
        why: 'Deal ke baad koi relationship nahi bachta. Agli baar tenant kisi aur ko call karta hai.',
        s: 'Tenant portal — bill, UPI payment, receipt aur complaint. Broker shift ke baad bhi beech me rehta hai.',
        fix: ['tenant-portal', 'maintenance-desk']
      },
      {
        p: 'Har mahine "bill bhejo" ka reminder tenant ko dena padta hai',
        why: 'Bill WhatsApp pe type hota hai, 40 baar, har mahine.',
        s: 'Bill auto-draft, review karke generate, aur portal me hamesha available.',
        fix: ['monthly-billing', 'tenant-portal']
      },
      {
        p: 'Complaint phone pe aati hai aur phone pe hi mar jaati hai',
        why: 'Koi ticket nahi, koi accountability nahi. Teen din baad tenant dobara call karta hai.',
        s: 'Ticket system photo ke saath, mistri assignment, after-photo proof, aur kharcha auto expense me.',
        fix: ['maintenance-desk', 'expense-tracker']
      },
      {
        p: 'Rent reminder manually bhejne me har mahine 90 minute',
        why: '40 tenants ko ek-ek karke message karna — aur phir bhi kuch chhoot jaate hain.',
        s: 'n8n flow jo due se 3 din pehle, due date pe aur overdue pe apne aap WhatsApp bhejta hai, UPI link ke saath.',
        fix: ['whatsapp-automation', 'rent-collection']
      },
      {
        p: 'Deposit ka jhagda hamesha move-out pe hota hai',
        why: 'Move-in ki halat ka koi record hi nahi tha.',
        s: 'Move-in checklist — har kamre ki photo, meter reading, inventory. Move-out pe side-by-side comparison.',
        fix: ['move-in-checklist', 'vacate-management']
      },
      {
        p: 'Tenant delete kiya to uske purane bills bhi chale gaye',
        why: 'Purane records ki zarurat kabhi bhi pad sakti hai — tax, dispute, reference.',
        s: 'Vacate hone pe tenant read-only history me jaata hai. Billing records hamesha available.',
        fix: ['vacate-management', 'reports-invoices']
      }
    ]
  },
  {
    slug: 'scale',
    name: 'Scale & Business',
    icon: 'fa-arrow-trend-up',
    headline: 'Business broker ki capacity pe atak jaata hai',
    summary: 'Ek aadmi din me 10 listing verify kar sakta hai, 20 lead handle kar sakta hai, aur bas. Jab tak har kaam manual hai, business kabhi 50 listings se aage nahi badhega. Automation hi growth hai.',
    problems: [
      {
        p: 'Har listing agent khud banata hai — 40 minute ek ki',
        why: 'Listings agent ke time pe depend karti hain. Isi liye 50 hain, 500 nahi.',
        s: 'Owner self-listing — owner 2 minute me daale, agent 5 minute me verify kare.',
        fix: ['owner-self-listing', 'verified-listings']
      },
      {
        p: 'Raat 11 baje aaya lead subah tak kisi aur ke paas chala jaata hai',
        why: 'Pehla reply dene wala hi deal leta hai. Aap so rahe the.',
        s: 'n8n lead auto-responder — 10 second me reply, CRM me entry, aur aapko alert.',
        fix: ['whatsapp-automation', 'broker-crm']
      },
      {
        p: 'Teen din baad yaad hi nahi rehta ki kisne kya poocha tha',
        why: 'Lead WhatsApp me hai, follow-up sirf yaad pe. 60% lead marr jaati hai.',
        s: 'Pipeline — New se Rented tak 5 stage, har stage pe auto follow-up reminder.',
        fix: ['broker-crm']
      },
      {
        p: 'Support ke wahi 10 sawaal roz baar-baar type karne padte hain',
        why: 'Har client wahi poochta hai, aur har baar aapka waqt jaata hai.',
        s: 'Mitraa assistant jo aapke data pe trained hai — jawab turant, aur mushkil sawaal aap tak handover.',
        fix: ['ai-assistant', 'whatsapp-automation']
      },
      {
        p: 'Income sirf commission pe — deal nahi to kamai zero',
        why: 'Mahine ka kharcha fix hai, income har mahine alag.',
        s: 'Owner subscription ₹599/saal aur listing boost ₹499 — recurring revenue commission ke upar.',
        fix: ['subscription-plans', 'owner-self-listing']
      },
      {
        p: 'Khali flat ka nuksaan dikhta hi nahi, isliye action nahi hota',
        why: 'Owner ko ye nahi dikhta ki har din ₹400 ja rahe hain.',
        s: 'Vacancy loss alert rupay me, aur concrete suggestion — "₹500 kam karo, 3 din me bhar jaayega".',
        fix: ['vacancy-intelligence', 'price-intelligence']
      }
    ]
  }
];

module.exports = { PILLARS };
