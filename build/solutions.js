/**
 * RentMitraa — Problem → Solution catalog.
 * Drives /solutions.html and feeds the AI assistant's objection handling.
 * Every `fix` must reference a real feature slug from build/features/.
 *
 * English is the source language; `hi` carries the Hindi name and headline
 * used by the language switcher.
 */

const PILLARS = [
  {
    slug: 'trust',
    name: 'Trust',
    icon: 'fa-shield-halved',
    headline: 'People still do not believe what an agent tells them',
    hi: { name: 'भरोसा', headline: 'लोग आज भी एजेंट पर भरोसा नहीं करते' },
    summary: 'Stale photographs, expired listings and undisclosed charges combine to create doubt before any deal begins. Trust is not a technical problem, but the solution to it is: verify every claim, and then show the verification.',
    problems: [
      {
        p: 'The photos are old, or they belong to a different property',
        why: 'Someone travels across the city and works out within minutes that they have been misled.',
        s: 'A burned-in date stamp on every photo and a GPS-verified visit behind it. The badge expires by itself after seven days.',
        fix: ['verified-listings', 'video-tours']
      },
      {
        p: 'There is no way to confirm whether this is the owner or another agent',
        why: 'It emerges mid-deal that the person described as the owner was an intermediary too.',
        s: 'Identity verified once against official documents, then a verified-owner check on every listing they post.',
        fix: ['verified-listings', 'trust-score']
      },
      {
        p: 'Testimonials read as fabricated — all five stars, never a date',
        why: 'Uniformly perfect reviews are the clearest warning sign there is, so nobody reads them.',
        s: 'Reviews only from people whose agreement is registered against that property, shown with the move-in month. Low ratings stay public.',
        fix: ['real-reviews']
      },
      {
        p: 'Owners withhold a large share of the deposit and tenants have no recourse',
        why: 'Trust is demanded in one direction only — the tenant is assessed, the owner never is.',
        s: 'A public score on both sides. The owner\'s is built from deposit return speed and repair response times.',
        fix: ['trust-score', 'move-in-checklist']
      },
      {
        p: 'Book a visit from photos, then be disappointed by the visit',
        why: 'Wide-angle photography doubles the apparent size of a room, and damp never photographs at all.',
        s: 'A 360° tour the visitor controls themselves, plus a live video call with the agent on request.',
        fix: ['video-tours', 'locality-map']
      }
    ]
  },
  {
    slug: 'money',
    name: 'Money Flow',
    icon: 'fa-sack-dollar',
    headline: 'Nobody is clear about what happens after money changes hands',
    hi: { name: 'पैसा', headline: 'पैसा देने के बाद क्या होता है — किसी को साफ नहीं' },
    summary: 'Money is where the confusion concentrates. How much, when, and whether it comes back are all answered verbally today. Every one of those answers should be written down and automatic.',
    problems: [
      {
        p: 'The advertised rent is less than half of what moving in actually costs',
        why: 'Deposit, maintenance, agency fee and agreement charges are always disclosed afterwards. That is where deals collapse.',
        s: 'A Total Move-in Cost breakdown on the first screen. What was shown is what goes in the agreement — or the booking amount is refunded in full.',
        fix: ['transparent-pricing', 'compare-properties']
      },
      {
        p: 'A holding payment buys you nothing but a payment screenshot',
        why: 'No receipt, nothing in writing that the property is held. The next day it has gone to somebody else.',
        s: 'An instant PDF receipt, a publicly visible "Locked" status on the listing, and a live 24-hour countdown.',
        fix: ['token-lock']
      },
      {
        p: 'The refund policy changes every time it is mentioned',
        why: 'What was never written down is never remembered the same way twice.',
        s: 'The refund policy is printed on the receipt itself — change your mind within 24 hours and it comes back in full.',
        fix: ['token-lock', 'digital-agreement']
      },
      {
        p: 'Rent is tracked in a notebook and in somebody\'s head',
        why: 'Twelve tenants, twelve due dates, half in cash and half by transfer — nothing is clear by month end.',
        s: 'Collected, pending and overdue, live. Part-payments tracked correctly. Receipts in one tap.',
        fix: ['rent-collection', 'monthly-billing']
      },
      {
        p: 'Electricity is the biggest recurring argument in shared housing',
        why: 'Nobody recorded the reading, the rate is disputed, and there is no proof either way.',
        s: 'Meter readings or direct units, your own per-unit rate, and a photo of the meter attached to the bill.',
        fix: ['electricity-billing', 'monthly-billing']
      },
      {
        p: 'You know what came in. You never know what is left.',
        why: 'Tradespeople, cleaning and deliveries are all paid in cash and recorded nowhere.',
        s: 'Categorised expense tracking with receipts attached, and a per-property view of in, out and remaining.',
        fix: ['expense-tracker', 'owner-payouts']
      }
    ]
  },
  {
    slug: 'after-shift',
    name: 'After the Move',
    icon: 'fa-house-chimney-user',
    headline: 'The tenant moves in and the agent disappears',
    hi: { name: 'शिफ्ट के बाद', headline: 'किराएदार शिफ्ट हो गया, और एजेंट गायब' },
    summary: 'This is where every agent loses, and where the real business is hiding. The deal happens once; the rent happens every month for a year. The agent who is still useful after the move is the one who gets called again.',
    problems: [
      {
        p: 'Keys handed over, commission paid, relationship over',
        why: 'Nothing survives the transaction, so next time the tenant calls somebody else.',
        s: 'A tenant portal with bills, payment, receipts and complaints. The agent stays in the relationship after the move.',
        fix: ['tenant-portal', 'maintenance-desk']
      },
      {
        p: 'The tenant has to chase for a bill every month',
        why: 'Bills get typed out by hand, forty times over, every month.',
        s: 'Bills draft themselves, you review and generate, and they stay permanently in the portal.',
        fix: ['monthly-billing', 'tenant-portal']
      },
      {
        p: 'Complaints arrive by phone and die by phone',
        why: 'No ticket means no accountability, so three days later the same call happens again.',
        s: 'Ticketing with photos, tradesperson assignment, after-photo proof, and the cost recorded automatically.',
        fix: ['maintenance-desk', 'expense-tracker']
      },
      {
        p: 'Sending rent reminders by hand costs ninety minutes a month',
        why: 'Forty tenants messaged one at a time — and some still get missed.',
        s: 'A scheduled flow that messages three days before, on the due date and once overdue, each with a payment link.',
        fix: ['whatsapp-automation', 'rent-collection']
      },
      {
        p: 'The deposit argument always happens on the way out',
        why: 'No record was ever made of the condition on day one.',
        s: 'A move-in checklist with room photos, meter readings and inventory, compared side by side on move-out.',
        fix: ['move-in-checklist', 'vacate-management']
      },
      {
        p: 'Deleting a tenant takes their billing history with them',
        why: 'Old records can be needed at any time — for tax, for a dispute, for a reference.',
        s: 'On vacating, the tenant moves into read-only history. The billing records stay available.',
        fix: ['vacate-management', 'reports-invoices']
      }
    ]
  },
  {
    slug: 'scale',
    name: 'Scale & Business',
    icon: 'fa-arrow-trend-up',
    headline: 'The business is capped by one team\'s capacity',
    hi: { name: 'स्केल और बिज़नेस', headline: 'बिज़नेस एजेंट की कैपेसिटी पर अटक जाता है' },
    summary: 'One person can verify about ten listings and handle about twenty leads in a day, and that is the ceiling. While every task is manual the business never gets past a few dozen listings. Automation is the only route to growth.',
    problems: [
      {
        p: 'Every listing is built by an agent, at around forty minutes each',
        why: 'Listings depend on agent time. That is precisely why there are fifty of them rather than five hundred.',
        s: 'Owner self-listing — two minutes of the owner\'s time, five minutes of verification. This is the highest-leverage change available, because it increases how many listings exist rather than how well the existing ones convert.',
        fix: ['owner-self-listing', 'verified-listings']
      },
      {
        p: 'A lead that arrives late at night is gone by morning',
        why: 'Whoever replies first takes the deal, and you were asleep.',
        s: 'An auto-responder that replies within ten seconds, creates the CRM entry and alerts you.',
        fix: ['whatsapp-automation', 'broker-crm']
      },
      {
        p: 'Three days on, nobody remembers who asked what',
        why: 'Leads sit in a chat thread and follow-up runs on memory, so most of them die.',
        s: 'A five-stage pipeline from new enquiry to closed, with an automatic follow-up reminder at each stage.',
        fix: ['broker-crm']
      },
      {
        p: 'The same ten support questions get typed out every day',
        why: 'Every customer asks the same things, and every one costs you time.',
        s: 'An assistant trained on your own data — instant answers, with hard questions handed over to you.',
        fix: ['ai-assistant', 'whatsapp-automation']
      },
      {
        p: 'Income is commission only, so a month without a deal earns nothing',
        why: 'Costs are fixed while income swings month to month.',
        s: 'Owner subscriptions and paid listing promotion, as recurring revenue on top of commission.',
        fix: ['subscription-plans', 'owner-self-listing']
      },
      {
        p: 'The cost of an empty property is invisible, so nothing is done about it',
        why: 'The owner cannot see the money leaving every single day.',
        s: 'A vacancy loss alert expressed in money, with a concrete suggestion and a button that applies it.',
        fix: ['vacancy-intelligence', 'price-intelligence']
      }
    ]
  }
];

module.exports = { PILLARS };
