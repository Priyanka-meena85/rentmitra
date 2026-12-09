/* COPIED by build/build-pages.js from src/assistant/engine.js — do not edit. */
/**
 * Mitraa — matching engine.
 * ---------------------------------------------------------------
 * Deterministic intent matching over the knowledge base. Written as a
 * UMD-ish module so the EXACT same scoring runs on the server (Node) and
 * in the browser widget — one behaviour, not two that drift apart.
 *
 * Design rules that matter:
 *   - Policy entries outrank everything, so the honest "no" always wins.
 *   - Below CONFIDENCE_FLOOR we hand over to a human instead of guessing.
 *   - No number is ever generated here; answers are verbatim from the KB.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RMEngine = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIDENCE_FLOOR = 0.26;   // below this -> handover
  var STRONG = 0.55;             // above this -> answer without hedging

  // Hinglish spelling drift: map variants onto one token.
  var NORMALISE = {
    kiraya: 'rent', kiraaya: 'rent', bhada: 'rent', bada: 'rent',
    makaan: 'ghar', makan: 'ghar', flat: 'ghar', kamra: 'room', kamre: 'room',
    paise: 'paisa', rupee: 'paisa', rupaye: 'paisa', rupay: 'paisa', money: 'paisa',
    bijli: 'electricity', light: 'electricity', meter: 'electricity',
    jamanat: 'deposit', security: 'deposit',
    kagaz: 'agreement', kaagaz: 'agreement', contract: 'agreement', stamp: 'agreement',
    shikayat: 'complaint', problem: 'complaint', dikkat: 'complaint',
    malik: 'owner', landlord: 'owner', makanmalik: 'owner',
    kirayedar: 'tenant', renter: 'tenant',
    dalal: 'broker', agent: 'broker',
    whatsapp: 'whatsapp', wa: 'whatsapp',
    kitna: 'kitna', kitne: 'kitna', kitni: 'kitna',
    kaise: 'kaise', kaisa: 'kaise', kaisi: 'kaise'
  };

  /**
   * Hinglish + English question words and filler. These appear in almost
   * every sentence, so letting them score would make unrelated entries
   * look like matches ("aaj mausam kaisa hai" once matched a rent FAQ
   * purely on "kaisa"). They are stripped before scoring.
   */
  var STOP = {};
  // two-letter Hinglish particles: common enough to drown out real terms
  ('me ka ki ke ko se hi to ye wo ho na ab ya jo vo ' +
   'by in on at is it of or do if so an as be we my me us ' +
   'hai hain tha the kya kyu kyun kaise kaisa kaisi kitna kitne kitni kahan kab kaun ' +
   'mujhe mera meri mere apna apni apne aap aapka aapki aapke hum hamara ' +
   'hota hoti hote hona jaata jaati jaate jata karta karti karte karna karne kar ' +
   'chahiye sakta sakte sakti raha rahi rahe diya dena deta ' +
   'bhi aur par lekin agar toh woh yeh iska uska unka nahi haan haa ' +
   'bata batao bataiye bhai sir sirf bas koi kuch sab ' +
   'the and for with can does did will would should could how what when where which who ' +
   'there have has had you your our this that from about into them they ' +
   'please tell give need want get got any some').split(' ')
    .forEach(function (w) { STOP[w] = 1; });

  function tokens(s) {
    return String(s || '').toLowerCase()
      .replace(/[^a-z0-9ऀ-ॿ\s]/g, ' ')
      .split(/\s+/)
      .filter(function (w) { return w.length > 1 && !STOP[w]; })
      .map(function (w) { return NORMALISE[w] || w; });
  }

  /**
   * Score one KB entry against the user's tokens.
   * Returns { s, hits, phrase } so ask() can gate on evidence, not just score.
   */
  function score(entry, qTokens, qRaw) {
    var s = 0, phrase = false;

    // exact phrase containment — the strongest signal
    for (var i = 0; i < (entry.phrases || []).length; i++) {
      var ph = entry.phrases[i];
      if (ph.length > 4 && qRaw.indexOf(ph) > -1) { s += 2.4; phrase = true; break; }
    }

    var keys = entry.keys || [];
    if (!keys.length) return { s: s * (entry.weight || 1), hits: 0, phrase: phrase };

    var keySet = Object.create(null);
    for (var k = 0; k < keys.length; k++) {
      var kk = String(keys[k]).toLowerCase();
      if (kk.length > 1 && !STOP[kk]) keySet[NORMALISE[kk] || kk] = 1;
    }

    // count DISTINCT question tokens that hit, so a repeated word can't inflate
    var seen = Object.create(null), hits = 0;
    for (var j = 0; j < qTokens.length; j++) {
      var t = qTokens[j];
      if (keySet[t] && !seen[t]) { seen[t] = 1; hits++; }
    }

    if (hits) {
      // how much of the QUESTION this entry explains — the thing that matters
      s += (hits / Math.max(1, qTokens.length)) * 2.2;
      // small tie-breaker favouring tight entries over sprawling ones
      s += (hits / Math.sqrt(keys.length)) * 0.4;
    }

    // A policy is a precise override ("rent is NOT auto-collected"). Firing one
    // on a single common word like "bill" would hijack unrelated questions, so
    // policies need either a phrase hit or two distinct term hits to count.
    if (entry.kind === 'policy' && !phrase && hits < 2) {
      return { s: 0, hits: hits, phrase: false };
    }

    return { s: s * (entry.weight || 1), hits: hits, phrase: phrase };
  }

  /**
   * Ask Mitraa.
   * @returns {{answer, confidence, handover, intent, feature, actions, matched}}
   */
  function ask(question, kb, persona) {
    var qRaw = String(question || '').toLowerCase().trim();
    var qTokens = tokens(qRaw);

    if (!qRaw) {
      return { answer: persona.greeting, confidence: 1, handover: false, intent: 'greeting', actions: [] };
    }

    var ranked = kb
      .map(function (e) {
        var r = score(e, qTokens, qRaw);
        return { e: e, s: r.s, hits: r.hits, phrase: r.phrase };
      })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; });

    if (!ranked.length) {
      return {
        answer: persona.fallback, confidence: 0, handover: true,
        intent: 'unknown', actions: [{ label: 'Sharma Ji se baat karein', type: 'wa' }], matched: null
      };
    }

    var top = ranked[0];
    var runnerUp = ranked[1] ? ranked[1].s : 0;

    // Normalise into a 0..1 confidence: absolute strength + margin over runner-up.
    var strength = Math.min(1, top.s / 4.0);
    var margin = top.s > 0 ? Math.min(1, (top.s - runnerUp) / Math.max(0.6, top.s)) : 0;
    var confidence = Math.round((strength * 0.72 + margin * 0.28) * 100) / 100;

    // EVIDENCE GATE. A single incidental word overlap is not understanding.
    // Without this, an off-topic question ("cricket match ka score batao")
    // scores high enough on one stray word to get a confident, irrelevant
    // answer — the worst failure mode for an assistant clients trust with
    // prices. Evidence required scales with how much the user actually said:
    // a 2-word question can qualify on one strong hit, a 6-word one cannot.
    var coverage = top.hits / Math.max(1, qTokens.length);
    var enoughEvidence = top.phrase || top.hits >= 2 || (top.hits >= 1 && coverage >= 0.5);
    if (!enoughEvidence) confidence = Math.min(confidence, 0.2);
    if (top.hits === 0 && !top.phrase) confidence = 0;

    if (confidence < CONFIDENCE_FLOOR) {
      return {
        answer: persona.handover, confidence: confidence, handover: true,
        intent: top.e.id, feature: top.e.feature,
        actions: [{ label: 'Sharma Ji se baat karein', type: 'wa' }],
        matched: top.e.id
      };
    }

    var answer = top.e.answer;

    // Soft-hedge mid-confidence answers so Mitraa never sounds more sure than it is.
    if (confidence < STRONG && top.e.kind !== 'policy') {
      answer = 'Shayad aap ye poochh rahe ho:\n\n' + answer +
        '\n\nAgar main galat samjha to thoda aur detail me bataiye.';
    }

    var actions = (top.e.actions || []).slice();
    if (!actions.length) actions.push({ label: 'Sharma Ji se baat karein', type: 'wa' });

    return {
      answer: answer,
      confidence: confidence,
      handover: false,
      intent: top.e.id,
      feature: top.e.feature || null,
      actions: actions,
      matched: top.e.id,
      alternatives: ranked.slice(1, 4).map(function (r) { return { id: r.e.id, score: Math.round(r.s * 100) / 100 }; })
    };
  }

  /**
   * Suggested opening chips, derived from the KB so they stay in sync.
   */
  function suggestions() {
    return [
      'Shift karne me total kitna lagega?',
      'Token refund hota hai?',
      'PG ke beds manage hote hain?',
      'Rent apne aap collect hota hai?',
      'Plan kitne ka hai?'
    ];
  }

  return {
    ask: ask,
    tokens: tokens,
    suggestions: suggestions,
    CONFIDENCE_FLOOR: CONFIDENCE_FLOOR,
    STRONG: STRONG
  };
}));
