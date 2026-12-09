/**
 * Mitraa regression tests.  Run:  npm test
 *
 * These lock in the two behaviours that matter most:
 *   1. known questions reach the RIGHT knowledge entry
 *   2. off-topic questions HAND OVER instead of answering confidently
 *
 * (2) is the one that protects clients: an assistant that confidently
 * answers "cricket ka score" with a rent formula will eventually
 * confidently answer a pricing question with a wrong number.
 */
const { PERSONA, buildKB } = require('../src/assistant/knowledge');
const Engine = require('../src/assistant/engine');

const KB = buildKB();
const HANDOVER = Symbol('handover');

const CASES = [
  // --- policy: the honest "no" must always win ---
  ['rent apne aap collect ho jaata hai kya?', 'no-auto-collect'],
  ['kya platform automatic rent collect karta hai', 'no-auto-collect'],
  ['whatsapp pe message apne aap jaata hai?', 'whatsapp-manual'],
  ['tum bot ho?', 'am-i-bot'],
  ['are you a bot', 'am-i-bot'],

  // --- core product questions ---
  ['token refund hota hai?', 'token'],
  ['bachelor ko ghar milega?', 'bachelor'],
  ['shift karne me total kitna lagega', 'movein'],
  ['move in cost kya hai', 'movein'],
  ['plan kitne ka hai', 'cost'],
  ['pg me bed manage hote hain?', 'pg'],
  ['bijli ka bill kaise banta hai', 'electricity'],
  ['meter reading se bill banega?', 'electricity'],
  ['deposit wapas kab milega', 'deposit-refund'],
  ['plot bhi bechte ho?', 'sale'],
  ['mera kutta hai, pet allowed flat chahiye', 'pet'],
  ['complaint kaise karun geyser kharab hai', 'complaint'],
  ['nal tapak raha hai', 'complaint'],
  ['owner ka trust score kaise banta hai', 'trust-score'],
  ['namaste', 'greeting'],
  ['aapka number kya hai', 'contact'],
  ['demo dikhao', 'demo'],
  ['nobroker se better kaise ho', 'competitor'],

  // --- English is now the site's source language, so the same questions
  //     must resolve in English as well as Hinglish. Both sets of match
  //     terms live in knowledge.js; this is what stops one being dropped. ---
  ['what will it cost me to move in', 'movein'],
  ['total move in cost', 'movein'],
  ['do you collect rent automatically', 'no-auto-collect'],
  ['how much is the basic plan', 'cost'],
  ['my water heater is broken', 'complaint'],
  ['can i have a dog in the flat', 'pet'],
  ['i want to sell a plot', 'sale'],
  ['how do i get my deposit back', 'deposit-refund'],
  ['how is electricity billed', 'electricity'],
  ['who is allowed to live there', 'bachelor'],
  ['what do you charge as a fee', 'brokerage'],
  ['can i book a demo', 'demo'],
  ['hello', 'greeting'],

  // --- off-topic MUST hand over, never bluff ---
  ['aaj mausam kaisa hai', HANDOVER],
  ['cricket match ka score batao', HANDOVER],
  ['xyzzy qwerty', HANDOVER],
  ['mujhe biryani ki recipe batao', HANDOVER],
  ['python me for loop kaise likhte hain', HANDOVER],
  ['what is the weather today', HANDOVER],
  ['who won the football match', HANDOVER],
  ['write me a poem about the sea', HANDOVER]
];

let pass = 0;
const fails = [];

for (const [q, want] of CASES) {
  const r = Engine.ask(q, KB, PERSONA);
  const ok = want === HANDOVER
    ? (r.handover === true || r.confidence < Engine.CONFIDENCE_FLOOR)
    : String(r.intent).includes(want);
  if (ok) pass++;
  else fails.push({ question: q, expected: want === HANDOVER ? 'handover' : want, got: r.intent, confidence: r.confidence });
}

// Structural checks on the knowledge base itself
const structural = [];
if (KB.length < 100) structural.push(`KB too small: ${KB.length} entries`);
if (!KB.some(e => e.kind === 'policy')) structural.push('no policy entries');
if (!KB.some(e => e.kind === 'feature')) structural.push('no feature entries');
KB.forEach(e => {
  if (!e.answer || !String(e.answer).trim()) structural.push(`${e.id}: empty answer`);
  if (!e.id) structural.push('entry with no id');
});

console.log(`\n  Mitraa assistant tests`);
console.log(`  ${'-'.repeat(46)}`);
console.log(`  knowledge entries : ${KB.length}`);
console.log(`  intent cases      : ${pass}/${CASES.length} passed`);
console.log(`  structural checks : ${structural.length ? structural.length + ' FAILED' : 'ok'}`);
console.log(`  ${'-'.repeat(46)}\n`);

if (fails.length) {
  console.error('  Intent failures:');
  fails.forEach(f => console.error(`   - "${f.question}"\n       expected ~${f.expected}, got ${f.got} (conf ${f.confidence})`));
  console.error('');
}
if (structural.length) {
  console.error('  Structural failures:');
  structural.forEach(s => console.error('   - ' + s));
  console.error('');
}

if (fails.length || structural.length) process.exit(1);
console.log('  All assistant tests passed.\n');
