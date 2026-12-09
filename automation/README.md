# WhatsApp Automation (n8n)

Four ready-made workflows. Import them into n8n, add your credentials, and switch them on.

| File | What it does | Trigger |
|---|---|---|
| `01-lead-autoresponder.json` | New WhatsApp message → Mitraa replies within 10 sec + lead lands in the CRM + agent is alerted on tricky questions | WhatsApp inbound |
| `02-rent-reminders.json` | Reminder + UPI link 3 days before due, on the due date, and when overdue | Cron, daily 10:00 AM |
| `03-support-assistant.json` | Support question — auto reply when confident, otherwise hands over to a human | Webhook |
| `04-visit-followup.json` | Reminder 2 hours before a visit, feedback request 3 hours after | Cron, hourly |

---

## Understand this first

**The platform itself does not send WhatsApp messages.** There are two modes:

1. **Automatic** — WhatsApp Business API (Meta Cloud API or a BSP) + n8n. Only then do messages actually go out on their own.
2. **Prepare and send** — without the API. The platform drafts the message, WhatsApp opens, you check the recipient and press Send.

These workflows are for mode 1. In mode 2 you can look at the output of `/api/automation/rent-reminders` and send manually — every reminder already comes with a ready-made `whatsAppLink`.

---

## Setup — 30 minutes

### 1. Start the server

```bash
npm install     # no real dependencies, this just keeps npm happy
npm run build   # generate pages
npm start
```

Check: `http://localhost:4000/api/automation/health`

### 2. Environment variables

Set these before starting the server:

```bash
# REQUIRED if the server is public — otherwise anyone can read your data
AUTOMATION_TOKEN=some-long-random-string

# For the UPI link in rent reminders
UPI_VPA=your-vpa@bank
UPI_NAME=RentMitraa

# Optional: improves the phrasing of the assistant's answers.
# Facts still come from the knowledge base, never from the model.
CLAUDE_API_KEY=sk-ant-...
CLAUDE_MODEL=claude-haiku-5-5
```

In PowerShell:
```powershell
$env:AUTOMATION_TOKEN = "some-long-random-string"
$env:UPI_VPA = "your-vpa@bank"
npm start
```

### 3. Import into n8n

1. Open n8n → **Workflows** → **Import from File**
2. Import all four JSON files
3. In each workflow, replace `localhost:4000` with your server's URL (if n8n runs on a different machine)

### 4. n8n environment variables

Set these in n8n (Settings → Variables, or `.env`):

| Variable | What it is |
|---|---|
| `AUTOMATION_TOKEN` | the same value you set on the server |
| `WHATSAPP_PHONE_NUMBER_ID` | from your Meta WhatsApp Business account |
| `AGENT_WHATSAPP_NUMBER` | the agent's number, in `919876543210` format |

### 5. WhatsApp credential

Put your Meta Cloud API credential in n8n's WhatsApp node. From Meta Business Manager:
- Phone Number ID
- Permanent Access Token

### 6. Activate

Toggle each workflow to **Active**. Send a test message first to check it works.

---

## API endpoints (used by the workflows)

All of these require the `X-Automation-Token` header, if `AUTOMATION_TOKEN` is set.

### `POST /api/automation/whatsapp/inbound`
```json
{ "from": "919812345678", "name": "Ankit", "message": "What's the rent for a 2BHK?" }
```
Returns:
```json
{
  "reply": "...",
  "handover": false,
  "confidence": 0.93,
  "intent": "qa:bachelor",
  "leadCreated": true,
  "notifyAgent": false,
  "agentWhatsApp": "https://wa.me/..."
}
```
The first time a new number writes in, the lead automatically lands in the CRM at the `New` stage.

### `GET /api/automation/rent-reminders?window=3`
Tenants whose rent is due within `window` days, due today, or overdue — with the ready-made message and UPI link.

### `GET /api/automation/leads`
A pipeline snapshot, with a count per stage.

### `POST /api/automation/delivery-log`
n8n reports what was actually sent. `GET` shows the last 100.

---

## Training Mitraa

The list of questions Mitraa couldn't answer:

```
GET /api/assistant/training
```

Add the questions that keep coming up to `CUSTOM_QA` in `src/assistant/knowledge.js`:

```js
{
  id: 'parking-charge',
  match: ['parking', 'car parking charge', 'scooter parking', 'vehicle parking'],
  answer: 'Parking charges appear as a separate line item on the listing...',
  feature: 'transparent-pricing'
}
```

Then `npm run build && npm test`. That's it — Mitraa has now learned it, on the web and on WhatsApp both.

**Never forget:** for anything the platform genuinely doesn't do, say so plainly in the `answer` — a clear "no". That's what the `POLICY` array is for, and it takes priority over every other answer.

---

## Avoid getting banned

It's easy to get banned on WhatsApp. Rules:

- Only message your own tenants and leads — people who've messaged you first or given consent
- Get template messages approved by Meta (required for promotional content)
- Rate limit: `02-rent-reminders.json` already has a 3-second wait node
- On the Starter plan, don't send more than 10 reminders a day
- Always honour opt-out ("STOP")

Meta has its own separate rate limits, and they depend on your quality rating.
