# WhatsApp Automation (n8n)

Chaar ready workflows. n8n me import karo, do credentials daalo, chalu.

| File | Kya karta hai | Trigger |
|---|---|---|
| `01-lead-autoresponder.json` | Naya WhatsApp message → Mitraa ka reply 10 sec me + CRM me lead + mushkil sawaal par agent ko alert | WhatsApp inbound |
| `02-rent-reminders.json` | Due se 3 din pehle, due date par, aur overdue par reminder + UPI link | Cron, roz 10:00 AM |
| `03-support-assistant.json` | Support sawaal — confident ho to auto reply, warna insaan ko transfer | Webhook |
| `04-visit-followup.json` | Visit se 2 ghante pehle reminder, visit ke 3 ghante baad feedback | Cron, har ghante |

---

## Pehle ye samajh lo

**Platform khud WhatsApp message nahi bhejta.** Do mode hain:

1. **Automatic** — WhatsApp Business API (Meta Cloud API ya koi BSP) + n8n. Tabhi messages sach me apne aap jaate hain.
2. **Prepare and send** — API ke bina. Platform message draft karta hai, WhatsApp khulta hai, aap recipient dekhkar Send dabate ho.

Ye workflows mode 1 ke liye hain. Mode 2 me aap `/api/automation/rent-reminders` ka output dekhkar manually bhej sakte ho — har reminder ke saath `whatsAppLink` already bana hua aata hai.

---

## Setup — 30 minute

### 1. Server chalu karo

```bash
npm install     # koi dependency nahi hai, bas npm ko khush rakhne ke liye
npm run build   # pages generate
npm start
```

Check: `http://localhost:4000/api/automation/health`

### 2. Environment variables

Server start karne se pehle set karo:

```bash
# ZAROORI agar server public hai — warna koi bhi aapka data padh lega
AUTOMATION_TOKEN=koi-lamba-random-string

# Rent reminder me UPI link ke liye
UPI_VPA=aapka-vpa@bank
UPI_NAME=Sharma Rentals

# Optional: assistant ke jawab ki bhasha behtar karne ke liye.
# Facts phir bhi knowledge base se hi aate hain, model se nahi.
CLAUDE_API_KEY=sk-ant-...
CLAUDE_MODEL=claude-haiku-5-5
```

PowerShell me:
```powershell
$env:AUTOMATION_TOKEN = "koi-lamba-random-string"
$env:UPI_VPA = "aapka-vpa@bank"
npm start
```

### 3. n8n me import

1. n8n kholo → **Workflows** → **Import from File**
2. Chaaron JSON import karo
3. Har workflow me `localhost:4000` ko apne server ke URL se badlo (agar n8n alag machine par hai)

### 4. n8n ke environment variables

n8n me ye set karo (Settings → Variables, ya `.env`):

| Variable | Kya |
|---|---|
| `AUTOMATION_TOKEN` | wahi jo server par set kiya |
| `WHATSAPP_PHONE_NUMBER_ID` | Meta ke WhatsApp Business account se |
| `AGENT_WHATSAPP_NUMBER` | Sharma Ji ka number, `919876543210` format me |

### 5. WhatsApp credential

n8n ke WhatsApp node me apna Meta Cloud API credential lagao. Meta Business Manager se:
- Phone Number ID
- Permanent Access Token

### 6. Activate

Har workflow ka toggle **Active** karo. Pehle ek test message bhejkar dekho.

---

## API endpoints (jo workflows use karte hain)

Sab par `X-Automation-Token` header lagta hai, agar `AUTOMATION_TOKEN` set hai.

### `POST /api/automation/whatsapp/inbound`
```json
{ "from": "919812345678", "name": "Ankit", "message": "2bhk indirapuram kitne ka hai" }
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
Naya number pehli baar likhe to lead apne aap CRM me `New` stage par aa jaata hai.

### `GET /api/automation/rent-reminders?window=3`
Jin tenants ka rent `window` din me due hai, due aaj hai, ya overdue hai — unki list, ready message aur UPI link ke saath.

### `GET /api/automation/leads`
Pipeline snapshot, stage-wise count ke saath.

### `POST /api/automation/delivery-log`
n8n batata hai kya sach me bheja gaya. `GET` se pichhle 100 dekh sakte ho.

---

## Mitraa ko train karna

Jo sawaal Mitraa answer nahi kar paaya, unki list:

```
GET /api/assistant/training
```

Jo sawaal baar-baar aa rahe hain, unhe `src/assistant/knowledge.js` ke `CUSTOM_QA` me add karo:

```js
{
  id: 'parking-charge',
  match: ['parking', 'gaadi khadi', 'car parking charge', 'scooter'],
  answer: 'Parking ka charge listing me alag line item hota hai...',
  feature: 'transparent-pricing'
}
```

Phir `npm run build && npm test`. Bas — ab Mitraa ye seekh gaya, web par bhi aur WhatsApp par bhi.

**Kabhi mat bhoolo:** jo baat platform sach me nahi karta, uska `answer` me saaf "nahi" likho. `POLICY` array usi ke liye hai, aur woh baaki sab answers se upar chalti hai.

---

## Spam se bacho

WhatsApp par ban lag jaana asaan hai. Rules:

- Sirf apne tenants aur apne leads ko bhejo — jinhone aapko pehle message kiya ho ya consent diya ho
- Template messages Meta se approve karao (promotional content ke liye zaroori)
- Rate limit: `02-rent-reminders.json` me 3-second wait node already hai
- Starter plan par din me 10 reminder se zyada mat bhejo
- Opt-out ("STOP" / "band karo") hamesha honour karo

Meta ke apne rate limits alag hain aur woh aapke quality rating par depend karte hain.
