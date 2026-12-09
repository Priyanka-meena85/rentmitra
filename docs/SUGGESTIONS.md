# Suggestions — what to edit, and what to build next

Written for: **you (the owner)**, deciding where the next week of work goes.

Everything below refers to files that exist in this repo right now.

---

## Part 1 — What you can edit, and where

The whole site is generated from a handful of files. You never edit a feature
page directly: you edit the catalog and run `npm run build`.

| You want to change… | Edit this file | Then run |
|---|---|---|
| Phone, WhatsApp, email, brand name, domain | `build/catalog.js` → `BRAND` | `npm run build` |
| Who the platform is for (7 personas) | `build/catalog.js` → `PERSONAS` | `npm run build` |
| Mega-menu sections (8 groups) | `build/catalog.js` → `GROUPS` | `npm run build` |
| **Any feature's text, FAQs, steps** | `build/features/0X-<group>.js` | `npm run build` |
| **Add a brand-new feature page** | add one object to a `build/features/*.js` | `npm run build` |
| Problems on the solutions page | `build/solutions.js` | `npm run build` |
| Plan names and prices | `build/template.js` → `PLANS` | `npm run build` |
| Colours, spacing, fonts | `assets/css/rm.css` → `:root` tokens | nothing |
| Header / footer layout | `assets/js/rm-shell.js` | nothing |
| An interactive demo | `assets/js/rm-demos.js` | nothing |
| **What the assistant knows** | `src/assistant/knowledge.js` → `CUSTOM_QA` | `npm run build` |
| **What the assistant refuses to fake** | `src/assistant/knowledge.js` → `POLICY` | `npm run build` |
| WhatsApp flows | `automation/*.json` | re-import in n8n |

The build **validates before writing**. A feature missing its demo type, a
broken `related` link, or a persona pointing at a feature that doesn't exist —
all fail the build with a named error instead of shipping a broken page.

### Adding a feature, concretely

```js
// in build/features/04-money.js
{
  slug: 'security-deposit-escrow',
  name: 'Deposit Escrow',
  group: 'money',
  icon: 'fa-vault',
  tagline: 'Deposit held in a neutral account — trusted by both sides.',
  personas: ['tenant', 'landlord'],
  problem: { title: '...', body: '...', bullets: ['...', '...', '...'] },
  solution: { title: '...', body: '...' },
  outcomes: [ {metric:'...', label:'...'}, /* exactly 3 */ ],
  steps: [ {title:'...', body:'...'}, /* 3 or 4 */ ],
  capabilities: [ {icon:'fa-lock', title:'...', body:'...'}, /* 4-6 */ ],
  demo: { type: 'movein-cost' },   // reuse an existing demo, or add a new one
  faqs: [ {q:'...', a:'...'} ],
  related: ['token-lock', 'vacate-management']
}
```

`npm run build` → the page, the menu entry, the directory card, the sitemap
entry and the assistant's knowledge all update together.

---

## Part 2 — Priority order

You asked which to build first. My order differs slightly from yours, and
here's why.

### Already done in this pass

| # | Thing | Where |
|---|---|---|
| 1 | Owner self-listing | `features/owner-self-listing.html` |
| 2 | Total Move-in Cost + refund policy | `features/transparent-pricing.html` |
| 3 | WhatsApp automation (4 n8n flows) | `automation/` |
| 4 | Tenant portal: bill + UPI + receipt + complaint | `features/tenant-portal.html` |
| 5 | Token receipt + 24h countdown + lock | `features/token-lock.html` |
| 6 | Mitraa assistant, trained + tested, bilingual (English + Hinglish) | `src/assistant/` |
| 7 | Visit booking | `features/visit-booking.html` |
| 8 | Rent collection | `features/rent-collection.html` |
| — | Bachelor filter + compare | `features/property-search.html`, `compare-properties.html` |

**The reordering below has since been applied.** `build/features/*.js`'s `priority`
field now matches this list exactly — owner self-listing leads, with the rest
following in the order argued for below. This also reflects the move to a
global, non-location-specific product: no city or neighbourhood names in the
catalog, English as the primary language with a Hindi toggle, and prices shown
in multiple currencies (India stays the billing currency; see `BRAND.fxApprox`
in `build/catalog.js`).

**Important caveat:** these are *designed, documented and demonstrated* — each
page has a working interactive demo and the data model behind it. They are not
all wired to live payment, e-stamp or KYC providers. That's Part 3.

### What I'd actually build next, in order

**1. Owner self-listing — first, not fifth.**
You put this at #5. I'd put it at #1. Everything else on your list improves the
*conversion rate* of a visitor. This one changes the *number of visitors*. With
50 listings there isn't enough inventory for trust features to matter; a
bachelor filter over 50 flats returns 4 results. Get to 500 listings and every
other feature gets more valuable at the same time. It's also the cheapest of
the five to make real — it's a form plus a verification queue, no third-party
integration.

**2. Total Move-in Cost — your #1, and it stays near the top.**
One day of work, and it's the single clearest difference from every competitor.
The only real work is making the fields *mandatory* on listing creation. If
owners can leave brokerage blank, the number lies and you've built nothing.

**3. WhatsApp rent reminders.**
Flows are ready. The blocker is a WhatsApp Business API account, which takes a
few days of Meta verification — start that paperwork now so it isn't the thing
holding you up later.

**4. Tenant portal.**
Biggest retention lever, but also the biggest build. Don't start it until 1-3
are live, because it only pays off once you have tenants who stayed.

**5. Token receipt + countdown.**
Lower than you ranked it, deliberately — see below.

---

## Part 3 — Things I'd flag before you promise them

**Token money is the one to think hardest about.**
"₹2,000 token, 100% refund in 24 hours" is a strong promise, and right now the
platform *records* the token — it doesn't *hold* it. If a token goes straight to
an owner's UPI and the owner refuses to refund, the promise is yours to honour
out of your own pocket. Two options: either hold tokens in your own account and
refund from there (simple, but may count as operating a payment system — check
with a CA), or use an escrow-capable payment gateway. Decide this before you
advertise the refund, not after the first dispute. This is why I ranked token
below self-listing despite its revenue appeal.

**e-Stamp, Aadhaar e-Sign, police verification.**
These are now tagged `region: 'IN'` in the catalog and labelled as India-specific
on their pages, since the platform itself is no longer India-only. The forms,
flows and documents are built. Each needs a provider account — e-stamp via a
licensed vendor, e-Sign via an ASP/ESP, police verification via the state
portal. Budget 2-4 weeks of paperwork, not engineering. Outside India, the
digital-agreement flow still works without these three steps.

**Trust Score needs data before it means anything.**
A score over 10 tenants is noise presented as fact. Build it, but keep it
hidden until you have ~100 rated relationships. The page already says "Unrated"
rather than 0 for new tenants — keep that behaviour.

**Price Intelligence has the same problem.**
Median rent from 50 listings in one society is not a benchmark. The copy
already says "limited data" where it's thin. Don't remove that.

**WhatsApp bans are easy to earn.**
Only message your own tenants and leads, get templates approved, honour opt-out.
A ban takes your main channel down with no warning.

---

## Part 4 — Technical debt worth clearing

| Issue | Why it matters | Effort | Status |
|---|---|---|---|
| `index.html` is 5,900 lines | Every change risks the whole homepage; it has no tests | 2-3 days to split into modules like the new pages | Open |
| Tailwind via CDN on the homepage | ~300KB, console warning, no purge. New pages already avoid it | half a day | Open |
| `data/db.json` as the database | No concurrency control — two simultaneous writes lose data | 1 day to SQLite | Open |
| No auth anywhere | Agent Portal opened for anyone who clicked it | 2 days | **Fixed** |
| Demo data in production | Sample tenants with fake Aadhaar numbers | 1 hour | Masked, not removed |

**The auth item is done.** `src/auth.js` + the gate in `server.js` now require
an Agent Portal login (`AGENT_PASSWORD`, `POST /api/auth/login`) before any
request for tenant names, phone numbers, ID references, rent collections,
commissions or maintenance tickets is answered — public actions (viewing
listings, booking a visit, filing a complaint, placing a token) stay open.
`index.html` no longer fetches or renders that data until the login succeeds.
One password for the whole agent side, not per-person accounts — the
straightforward thing to replace later if logins ever need to be per-person.

One thing this did **not** touch, on purpose: the bundled `DEFAULT_TENANTS`
etc. sample data baked into `index.html` (fake name, repeated placeholder
phone number, already-masked Aadhaar — kept so the Agent Portal still demos
with the server down) is a smaller version of the "demo data in production"
row above, not the auth gap.

**The tenant-portal "OTP login" has been replaced with real accounts, not
just hidden.** It used to show a phone number, a "Send OTP" button, and a
fixed demo code (1234) — pretend security that a real tenant would
reasonably mistake for a working login. The one reachable tenant-portal
entry point (the full-page one; the unreachable modal duplicate has been
deleted outright) now has an actual email+password sign-up/log-in form,
backed by `src/accounts.js`: scrypt-hashed passwords (per-account salt),
an HMAC-signed session token in its own namespace (separate from the Agent
Portal's tokens — one can't be used as the other), and real `POST
/api/account/signup` / `POST /api/account/login` / `GET /api/account/check`
endpoints. What this does *not* yet do: link a signed-in account to a
specific tenant or property record. There's no `tenantId` on a lease or
rent row yet, so the dashboard content a signed-in tenant sees (rent
history, agreement, visits) is still the same sample data for everyone —
the login is real, the per-tenant data behind it isn't. Wiring an account
to "this is the tenant of unit 204, and only unit 204" is the next piece
of this, not yet started.

---

## Part 5 — Business ideas worth testing

**Owner subscription (₹599/yr) is the right instinct.** Recurring revenue
smooths out the months with no deals. But sell it to owners who *already* have
a tenant through you — they've seen you work. Cold-selling software to an owner
who's never met you is a different, harder business.

**Listing boost (₹499/7 days)** is easier money and needs almost no build. The
dashboard already identifies which owners have vacant flats losing money daily
— that's your sales list, and the pitch writes itself.

**One you didn't list: charge for verification.** Owners pay ₹299 for a
verified badge with a date-stamped photo. It costs you one agent visit, it's the
thing tenants actually care about, and it scales with listings rather than deals.

---

## Where to look first

1. `build/features/03-booking.js` — the trust-and-money features, your priority 1 and 2
2. `src/assistant/knowledge.js` — the `POLICY` array, where the honest "no"s live
3. `automation/README.md` — the n8n setup, 30 minutes start to finish
4. `npm run check` — run it before every deploy
