# RentMitraa

Property platform for **rental brokers, sales & resale agents, landlords, co-living/PG operators,
developers, buyers & sellers, and tenants** — for any property type, anywhere.
Verified listings, transparent move-in pricing, rent collection, WhatsApp automation and a trained assistant.

---

## Quick start

```bash
npm run build     # generate the 32 feature pages, solutions, pricing, sitemap
npm start         # http://localhost:4000
npm test          # assistant + site integrity + shell runtime tests
npm run check     # build + test + syntax check (run before deploying)
```

---

## What's where

```
d:\tenant\
├── index.html              Homepage / agent dashboard SPA (Tailwind)
├── solutions.html          GENERATED — problem → solution chart
├── pricing.html            GENERATED — plans and add-ons
├── features/               GENERATED — 32 feature pages, one per feature
│   └── index.html          GENERATED — feature directory with group filter
│
├── build/                  THE CONTENT LIVES HERE
│   ├── catalog.js          brand, 7 personas, 8 groups
│   ├── features/*.js       32 features, one file per group
│   ├── solutions.js        4 pillars, 23 problems → feature mapping
│   ├── template.js         page templates + the 4 plans
│   └── build-pages.js      generator (validates before writing)
│
├── assets/
│   ├── css/rm.css          design system, standalone, no Tailwind needed
│   └── js/
│       ├── rm-shell.js     mega-menu header + footer, injected on every page
│       ├── rm-demos.js     32 interactive demos, one per feature page
│       ├── rm-assistant.js Mitraa chat widget
│       ├── rm-catalog.js   GENERATED — browser copy of the catalog
│       ├── rm-engine.js    GENERATED — copy of src/assistant/engine.js
│       └── rm-kb.js        GENERATED — browser copy of the knowledge base
│
├── src/
│   ├── db.js               JSON database access
│   ├── assistant/
│   │   ├── knowledge.js    persona, policies, custom Q&A, KB builder
│   │   └── engine.js       intent matching (runs in Node AND the browser)
│   └── routes/             REST controllers (+ assistant.js, automation.js)
│
├── automation/             4 importable n8n workflows + setup guide
├── tests/                  assistant, site integrity, shell runtime
├── data/db.json            persistent demo database
└── archive/legacy-scripts/ the old one-off Python mutation scripts
```

---

## The one rule

**Content lives in `build/` and nowhere else.**

Add one object to `build/features/<group>.js`, run `npm run build`, and you get:

- a full feature page with hero, problem/solution, steps, capabilities, FAQ and a live demo
- an entry in the header mega-menu
- a card in the feature directory
- a link from the footer and from related features
- an entry in the sitemap
- **the assistant learns it** — `src/assistant/knowledge.js` reads the same catalog

There is no second place to update, so the site, the menu and Mitraa can't drift out of sync.

A new feature needs a `demo.type`. If it reuses an existing one (`movein-cost`, `countdown`,
`electricity`, `emi`, …) it works immediately; a new type needs a function in
`assets/js/rm-demos.js`. `npm test` fails if a demo type has no implementation.

---

## Mitraa — the assistant

Trained on this platform's own catalog: 165 knowledge entries built from the 32 features,
their FAQs, the 23 mapped problems, hand-written Q&A, and **6 policy entries that override
everything else**.

Design decisions worth knowing:

- **It never invents a number.** Prices come from knowledge entries, not from a model.
- **Policies outrank everything.** "Does rent get collected automatically?" always gets the
  honest no.
- **It hands over rather than guesses.** Below a confidence floor of 0.26 it routes to a human.
  An evidence gate stops a single stray word matching — a question like `"what's the cricket
  score"` hands over instead of answering with a rent formula.
- **It understands Hinglish too.** English is the answer language; a question typed in Hinglish
  (romanised Hindi mixed with English) still resolves to the same answer.
- **It doesn't pretend to be human.** Asked directly, it says it is RentMitraa's digital assistant.
- **Same engine both sides.** `src/assistant/engine.js` is UMD and is copied to the browser at
  build time, so the web widget and the WhatsApp bot answer identically — and the widget still
  works with the server down or the page opened from disk.

Optional LLM polish: set `CLAUDE_API_KEY` and mid-confidence answers get rephrased more
naturally. The facts still come from the knowledge base; the model only rewrites.

**To teach it something:** check `GET /api/assistant/training` for what it couldn't answer,
add entries to `CUSTOM_QA` in `src/assistant/knowledge.js`, rebuild.

---

## API

| Endpoint | Purpose |
|---|---|
| `GET /api/health` | server status |
| `POST /api/auth/login` | agent login — `{ password }` → `{ token }` |
| `GET /api/auth/check` | is this `Authorization: Bearer <token>` still valid |
| `POST /api/account/signup` | tenant sign-up — `{ email, password, name? }` → `{ token, account }` |
| `POST /api/account/login` | tenant login — `{ email, password }` → `{ token, account }` |
| `GET /api/account/check` | is this tenant `Authorization: Bearer <token>` still valid |
| `GET /api/stats` 🔒 | dashboard numbers |
| `GET /api/properties` | public listings |
| `POST/PUT/DELETE /api/properties` 🔒 | add/edit/remove a listing |
| `GET/POST/PUT/DELETE /api/tenants` 🔒 | tenant records — name, phone, ID reference |
| `POST /api/visits` `/leads` | book a visit (public) |
| `GET /api/visits` `/leads` 🔒, `PUT/DELETE .../:id` 🔒 | pipeline, lead updates |
| `POST /api/maintenance` | file a complaint (public) |
| `GET /api/maintenance` 🔒, `PUT .../:id/assign` `/status` 🔒 | ticket list, assign, update |
| `GET /api/rent` 🔒, `POST .../:id/pay` 🔒 | rent collections |
| `GET /api/commissions` 🔒, `POST .../:id/receive` 🔒 | commission tracker |
| `POST /api/token` | place a token / holding payment (public) |
| `POST /api/assistant` | ask Mitraa |
| `GET /api/assistant/health` | KB size, confidence floor, LLM status |
| `GET /api/assistant/training` 🔒 | questions it couldn't answer |

🔒 = requires an Agent Portal session (`Authorization: Bearer <token>` from `/api/auth/login`).
See `src/auth.js` for the full list of which routes are gated and why. The `/api/account/*`
routes are a separate, always-public tenant account system (see `src/accounts.js`) — a tenant's
token from `/api/account/login` cannot be used on an Agent Portal route, and vice versa.
| `POST /api/automation/whatsapp/inbound` | n8n: inbound message → reply + lead |
| `GET /api/automation/rent-reminders?window=3` | n8n: who to remind, with UPI links |
| `GET /api/automation/leads` | n8n: pipeline snapshot |
| `POST /api/automation/delivery-log` | n8n: what was actually sent |

See [automation/README.md](automation/README.md) for the n8n setup.

---

## Before you deploy

- [x] **Agent Portal authentication.** Done — `/api/tenants`, `/leads`, `/rent`, `/commissions`,
      `/maintenance` (reads) and all property writes now require a login (see `src/auth.js`).
      The browser no longer fetches or renders this data until that login succeeds.
- [x] **Tenant accounts.** Done — the Tenant Portal is real email+password sign-up/login
      (`src/accounts.js`, scrypt-hashed passwords, HMAC-signed session tokens), not a demo
      OTP gate. It does not yet link an account to a specific tenant/property record — the
      dashboard content a signed-in tenant sees is still sample data.
- [ ] **`AGENT_PASSWORD` set.** Without it the server generates a random one every restart and
      prints it to the console — fine for trying things out, not for a real deployment.
- [ ] `AUTOMATION_TOKEN` set — without it the automation endpoints are **open to anyone**
- [ ] `UPI_VPA` and `UPI_NAME` set, or reminders carry a placeholder UPI id
- [ ] `npm run check` passes
- [ ] Served over HTTPS (the service worker and Add-to-Home-Screen need it)
- [ ] `BRAND.domain` in `build/catalog.js` updated, then rebuild — it drives canonical
      URLs, Open Graph tags and the sitemap
- [ ] Replace demo data in `data/db.json` with real records

**Static file serving is allow-listed.** Only `assets/`, `features/` and a short list of root
files are web-reachable. `data/db.json`, `src/`, `build/`, `.git/` and `package.json` return
404 by design — they were all publicly readable before. If you add a new public directory,
add it to `ROOT_DIRS` in `server.js`.

---

## Honest limits

These are built as described, and the UI says so too — worth knowing before you promise them:

- **Rent is not auto-collected.** The platform bills, reminds and records. Money moves through
  your own UPI/bank. Selecting "UPI" tags the payment method; it does not verify the transaction.
- **WhatsApp sending needs the Business API.** Without it the platform prepares the message and
  you tap Send.
- **Expenses are separate from rent bills.** A ₹1,500 repair does not add ₹1,500 to a tenant's bill.
- **Listing boost is placement, not a guarantee** of finding a tenant.
- **e-Stamp, Aadhaar e-Sign and police verification** need the respective provider integrations;
  the flows, forms and documents are built, the provider accounts are yours to connect.
- **Demo data.** `data/db.json` ships with sample properties and tenants.
