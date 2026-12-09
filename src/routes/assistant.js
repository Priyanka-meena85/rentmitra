/**
 * Mitraa assistant API.
 *
 *   POST /api/assistant            { message, sessionId?, channel? }
 *   GET  /api/assistant/health
 *   GET  /api/assistant/training   -> questions that scored low (what to teach next)
 *
 * The rule engine answers everything on its own, offline and free.
 * If CLAUDE_API_KEY is set, mid-confidence answers get rephrased more
 * naturally by the API — but the FACTS still come from the knowledge base,
 * never from the model, so prices can't drift.
 */
const { PERSONA, buildKB } = require('../assistant/knowledge');
const Engine = require('../assistant/engine');

const KB = buildKB();

/* ---- in-memory conversation + training log (resets on restart) ---- */
const LOG = [];
const MAX_LOG = 500;

function remember(entry) {
  LOG.push(entry);
  if (LOG.length > MAX_LOG) LOG.shift();
}

/* ------------------------------------------------------------------ */
/* Optional LLM polish — opt-in, never required                        */
/* ------------------------------------------------------------------ */
const LLM_KEY = process.env.CLAUDE_API_KEY || '';
const LLM_MODEL = process.env.CLAUDE_MODEL || 'claude-haiku-5-5';

async function polish(question, result) {
  if (!LLM_KEY) return result;
  if (result.confidence >= Engine.STRONG) return result;   // already confident, don't spend a call
  if (result.handover) return result;                      // handover text is deliberate, leave it

  const system = [
    `You are ${PERSONA.name}, ${PERSONA.role}.`,
    ...PERSONA.rules,
    '',
    'You will be given a user question and a VERIFIED answer from the platform database.',
    'Rewrite the verified answer so it reads naturally in English and directly answers the question.',
    'HARD RULES:',
    '- Do not add any fact, number, price or feature that is not in the verified answer.',
    '- Do not remove any caveat or limitation from the verified answer.',
    '- Keep it to 2-4 short lines.',
    '- Reply with the rewritten answer only, nothing else.'
  ].join('\n');

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': LLM_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: LLM_MODEL,
        max_tokens: 400,
        system,
        messages: [{
          role: 'user',
          content: `User question: ${question}\n\nVerified answer: ${result.answer}`
        }]
      })
    });
    if (!res.ok) return result;
    const data = await res.json();
    const text = (data.content || []).map(c => c.text || '').join('').trim();
    if (text) return Object.assign({}, result, { answer: text, polished: true });
  } catch (_) { /* network down -> rule engine answer stands */ }

  return result;
}

/* ------------------------------------------------------------------ */
module.exports = async function handleAssistant(req, res, pathname, method, parseBody, sendJson) {

  if (pathname === '/api/assistant/health' && method === 'GET') {
    const byKind = KB.reduce((a, e) => { a[e.kind] = (a[e.kind] || 0) + 1; return a; }, {});
    return sendJson(res, 200, {
      status: 'online',
      assistant: PERSONA.name,
      role: PERSONA.role,
      knowledgeEntries: KB.length,
      byKind,
      llmPolish: LLM_KEY ? `enabled (${LLM_MODEL})` : 'disabled (rule engine only)',
      confidenceFloor: Engine.CONFIDENCE_FLOOR,
      suggestions: Engine.suggestions()
    });
  }

  // What Mitraa could not answer — the list you use to train it further.
  if (pathname === '/api/assistant/training' && method === 'GET') {
    const weak = LOG.filter(l => l.handover || l.confidence < Engine.STRONG);
    const counts = {};
    weak.forEach(w => { counts[w.question] = (counts[w.question] || 0) + 1; });
    return sendJson(res, 200, {
      totalConversations: LOG.length,
      weakCount: weak.length,
      note: 'Add these to CUSTOM_QA in src/assistant/knowledge.js, then rebuild — Mitraa will learn them.',
      questions: Object.keys(counts)
        .map(q => ({ question: q, times: counts[q] }))
        .sort((a, b) => b.times - a.times)
        .slice(0, 50)
    });
  }

  if (pathname === '/api/assistant' && method === 'POST') {
    const body = await parseBody(req);
    const message = String(body.message || '').slice(0, 1000);

    if (!message.trim()) {
      return sendJson(res, 400, { error: 'message required' });
    }

    let result = Engine.ask(message, KB, PERSONA);
    result = await polish(message, result);

    remember({
      at: new Date().toISOString(),
      sessionId: body.sessionId || null,
      channel: body.channel || 'web',
      question: message,
      intent: result.intent,
      confidence: result.confidence,
      handover: result.handover
    });

    return sendJson(res, 200, {
      reply: result.answer,
      confidence: result.confidence,
      handover: result.handover,
      intent: result.intent,
      feature: result.feature || null,
      actions: result.actions || [],
      assistant: PERSONA.name
    });
  }

  return false;
};

module.exports.KB = KB;
module.exports.LOG = LOG;
module.exports.remember = remember;
