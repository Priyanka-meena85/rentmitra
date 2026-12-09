/**
 * n8n automation endpoints.
 * These are the URLs the n8n workflows in /automation call.
 *
 *   POST /api/automation/whatsapp/inbound   client ka message -> reply + lead
 *   GET  /api/automation/rent-reminders     due/overdue tenants + ready messages
 *   GET  /api/automation/leads              pipeline snapshot
 *   POST /api/automation/delivery-log       n8n reports what it actually sent
 *   GET  /api/automation/health
 *
 * Auth: set AUTOMATION_TOKEN in the environment and send it as
 *       X-Automation-Token. If the variable is unset the endpoints stay
 *       open (fine for local demo, NOT for a public server).
 */
const db = require('../db');
const { PERSONA, buildKB, BRAND } = require('../assistant/knowledge');
const Engine = require('../assistant/engine');
const assistantRoute = require('./assistant');

const KB = buildKB();
const TOKEN = process.env.AUTOMATION_TOKEN || '';
const DELIVERY = [];

function authed(req) {
  if (!TOKEN) return true;
  return req.headers['x-automation-token'] === TOKEN;
}

function digits(s) { return String(s || '').replace(/[^0-9]/g, ''); }

function waLink(phone, text) {
  const p = digits(phone);
  if (!p) return null;
  return `https://wa.me/${p.length === 10 ? '91' + p : p}?text=${encodeURIComponent(text)}`;
}

function agentWaLink(text) {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
}

function upiLink(amount, note) {
  // Standard UPI deep link. The payee VPA comes from env so it is never hard-coded.
  const vpa = process.env.UPI_VPA || 'rentmitraa@upi';
  const name = encodeURIComponent(process.env.UPI_NAME || BRAND.name);
  return `upi://pay?pa=${vpa}&pn=${name}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
}

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

/** Parse the db's "05 Dec 2026" format. Returns null if unparseable. */
function parseDueDate(s) {
  const m = String(s || '').trim().match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m) return null;
  const mon = MONTHS[m[2].toLowerCase()];
  if (mon === undefined) return null;
  const d = new Date(Number(m[3]), mon, Number(m[1]));
  d.setHours(0, 0, 0, 0);
  return isNaN(d.getTime()) ? null : d;
}

function inr(n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); }

/* ------------------------------------------------------------------ */
module.exports = async function handleAutomation(req, res, pathname, method, parseBody, sendJson) {

  if (!pathname.startsWith('/api/automation')) return false;

  if (pathname === '/api/automation/health' && method === 'GET') {
    return sendJson(res, 200, {
      status: 'online',
      knowledgeEntries: KB.length,
      auth: TOKEN ? 'token required (X-Automation-Token)' : 'OPEN — set AUTOMATION_TOKEN before going public',
      upiConfigured: !!process.env.UPI_VPA,
      endpoints: [
        'POST /api/automation/whatsapp/inbound',
        'GET  /api/automation/rent-reminders?window=3',
        'GET  /api/automation/leads',
        'POST /api/automation/delivery-log'
      ],
      deliveriesLogged: DELIVERY.length
    });
  }

  if (!authed(req)) {
    return sendJson(res, 401, { error: 'invalid or missing X-Automation-Token' });
  }

  /* ---- 1. Inbound WhatsApp message -------------------------------- */
  if (pathname === '/api/automation/whatsapp/inbound' && method === 'POST') {
    const body = await parseBody(req);
    const from = digits(body.from);
    const text = String(body.message || body.text || '').slice(0, 1000);
    const name = String(body.name || '').slice(0, 80);

    if (!from || !text.trim()) {
      return sendJson(res, 400, { error: 'from and message are required' });
    }

    const result = Engine.ask(text, KB, PERSONA);

    // Capture a lead the first time this number writes in.
    let leadCreated = false;
    try {
      const data = db.get();
      data.leads = data.leads || [];
      const existing = data.leads.find(l => digits(l.phone) === from);
      if (!existing) {
        const now = new Date();
        data.leads.push({
          id: 'LEAD-' + String(Date.now()).slice(-6),
          tenant: name || 'WhatsApp Lead',
          phone: from,
          property: '—',
          enquiry: text,
          date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          status: 'New',
          source: 'WhatsApp (auto)'
        });
        db.save(data);
        leadCreated = true;
      }
    } catch (e) {
      // A DB problem must never block the reply going back to the client.
      console.error('[automation] lead capture failed:', e.message);
    }

    assistantRoute.remember({
      at: new Date().toISOString(),
      sessionId: from,
      channel: 'whatsapp',
      question: text,
      intent: result.intent,
      confidence: result.confidence,
      handover: result.handover
    });

    return sendJson(res, 200, {
      // n8n sends this straight back to the client
      reply: result.answer,
      // and uses these to decide what else to do
      handover: result.handover,
      confidence: result.confidence,
      intent: result.intent,
      leadCreated,
      notifyAgent: result.handover || result.confidence < Engine.STRONG,
      agentNotice: `${name || from} ne poochha: "${text}"` +
        (result.handover ? ' — Mitraa answer nahi kar paaya, aap dekh lijiye.' : ''),
      agentWhatsApp: agentWaLink(`Lead: ${name || from}\nSawaal: ${text}`)
    });
  }

  /* ---- 2. Rent reminders (cron) ----------------------------------- */
  if (pathname.startsWith('/api/automation/rent-reminders') && method === 'GET') {
    const q = (req.url.split('?')[1] || '');
    const windowDays = Math.min(30, Math.max(0,
      parseInt((q.match(/window=(\d+)/) || [])[1] || '3', 10)));

    let rows = [], tenants = [];
    try {
      const data = db.get();
      rows = data.rentCollections || [];
      tenants = data.tenants || [];
    } catch (e) {
      return sendJson(res, 500, { error: 'database read failed: ' + e.message });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const skipped = [];
    const out = rows.map(r => {
      if (String(r.status || '').toLowerCase() === 'paid') return null;

      const pending = Number(r.amount || 0) - Number(r.paid || 0);
      if (pending <= 0) return null;

      const due = parseDueDate(r.dueDate);
      if (!due) { skipped.push({ id: r.id, reason: 'unparseable dueDate: ' + r.dueDate }); return null; }

      const diff = Math.round((due - today) / 86400000);   // +ve upcoming, -ve overdue

      let kind = null;
      if (diff > 0 && diff <= windowDays) kind = 'upcoming';
      else if (diff === 0) kind = 'due-today';
      else if (diff < 0) kind = 'overdue';
      if (!kind) return null;

      const name = r.tenant || 'Tenant';
      const t = tenants.find(x => x.name === r.tenant);
      const phone = digits(t && t.phone);

      const msg = kind === 'upcoming'
        ? `Hello ${name}, a reminder that ${inr(pending)} of rent is due on ${r.dueDate} for ${r.property}. Let us know if anything is a problem. — ${BRAND.name}`
        : kind === 'due-today'
          ? `Hello ${name}, rent is due today. ${inr(pending)} is outstanding for ${r.property}. If you have already sent it, please ignore this. — ${BRAND.name}`
          : `Hello ${name}, this is ${Math.abs(diff)} days past due — ${inr(pending)} is still outstanding for ${r.property}. If there is a problem, tell us and we will work it out. — ${BRAND.name}`;

      return {
        rentId: r.id,
        tenant: name,
        phone: phone || null,
        property: r.property || '',
        pending,
        dueDate: r.dueDate,
        daysFromDue: diff,
        kind,
        message: msg,
        upiLink: upiLink(pending, `Rent ${name}`),
        whatsAppLink: waLink(phone, msg)
      };
    }).filter(Boolean);

    return sendJson(res, 200, {
      generatedAt: new Date().toISOString(),
      window: windowDays,
      count: out.length,
      skipped,
      note: 'The platform does not send these messages itself. n8n (with the WhatsApp Business API) sends them, or you press Send manually.',
      reminders: out
    });
  }

  /* ---- 3. Leads snapshot ------------------------------------------ */
  if (pathname === '/api/automation/leads' && method === 'GET') {
    try {
      const data = db.get();
      const leads = data.leads || [];
      const byStage = leads.reduce((a, l) => {
        const k = l.status || l.stage || 'New';
        a[k] = (a[k] || 0) + 1; return a;
      }, {});
      return sendJson(res, 200, { count: leads.length, byStage, leads });
    } catch (e) {
      return sendJson(res, 500, { error: e.message });
    }
  }

  /* ---- 4. Delivery log -------------------------------------------- */
  if (pathname === '/api/automation/delivery-log' && method === 'POST') {
    const body = await parseBody(req);
    const entry = {
      at: new Date().toISOString(),
      to: String(body.to || '').slice(0, 20),
      kind: String(body.kind || 'unknown').slice(0, 40),
      status: String(body.status || 'sent').slice(0, 20),
      workflow: String(body.workflow || '').slice(0, 60)
    };
    DELIVERY.push(entry);
    if (DELIVERY.length > 1000) DELIVERY.shift();
    return sendJson(res, 200, { ok: true, logged: entry, total: DELIVERY.length });
  }

  if (pathname === '/api/automation/delivery-log' && method === 'GET') {
    return sendJson(res, 200, { count: DELIVERY.length, deliveries: DELIVERY.slice(-100) });
  }

  return sendJson(res, 404, { error: 'automation endpoint not found' });
};
