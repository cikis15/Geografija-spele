// Palaid: node test.js
const assert = require('assert');
const Quiz = require('./quiz.js');
const { NAMES, GROUPS } = require('./countries.js');
const fs = require('fs');

// katrai kopai: nosaukumi un karogi visiem, bez dublikātiem
for (const [k, g] of Object.entries(GROUPS)) {
  assert.strictEqual(new Set(g.codes).size, g.codes.length, `dublikāts kopā ${k}`);
  for (const c of [...g.codes, ...g.icons]) assert.ok(fs.existsSync(`${__dirname}/flags/${c}.svg`), `trūkst flags/${c}.svg`);
  for (const c of g.codes) assert.ok(NAMES[c], `nav nosaukuma ${c}`);
}
assert.deepStrictEqual(Object.values(GROUPS).map(g => g.codes.length), [27, 46, 48, 60, 197, 197]);
for (const c of [...GROUPS.eiropa.codes, ...GROUPS.pasaule.codes]) assert.ok(GROUPS.visa.codes.includes(c), `${c} nav visā pasaulē`);
assert.deepStrictEqual(GROUPS.visa.codes.slice(0, 5), GROUPS.pasaule.codes.slice(0, 5));
for (const c of GROUPS.es.codes) assert.ok(GROUPS.eiropa.codes.includes(c), `ES valsts ${c} nav Eiropā`);

const order = GROUPS.es.codes;

// sākumā 5 karogi, kastītē 0
let b = Quiz.introduce({}, order);
assert.deepStrictEqual(Object.keys(b), order.slice(0, 5));
// visi nedroši: nepievieno
assert.strictEqual(Object.keys(Quiz.introduce(b, order)).length, 5);
// visi apgūti līdz 2: pievieno tieši vienu
const steady = Object.fromEntries(order.slice(0, 5).map(c => [c, 2]));
assert.strictEqual(Object.keys(Quiz.introduce(steady, order)).length, 6);

// kastītes: augšā līdz 5, kļūda uz 0
assert.strictEqual(Quiz.grade({ lv: 5 }, 'lv', true).lv, 5);
assert.strictEqual(Quiz.grade({ lv: 3 }, 'lv', false).lv, 0);

// atbildes: 4 dažādas, ieskaitot pareizo
for (let i = 0; i < 100; i++) {
  const o = Quiz.options('lv', order);
  assert.strictEqual(new Set(o).size, 4);
  assert.ok(o.includes('lv'));
}

// izvēle: nekad tas pats pēc kārtas, tikai ieviestie
for (let i = 0; i < 200; i++) {
  const c = Quiz.pickCard(b, order, 'lv');
  assert.notStrictEqual(c, 'lv');
  assert.ok(c in b);
}

// bērns, kurš vienmēr atbild pareizi, ar laiku apgūst visus 27
b = {};
let last = null;
for (let i = 0; i < 400; i++) {
  b = Quiz.introduce(b, order);
  last = Quiz.pickCard(b, order, last);
  b = Quiz.grade(b, last, true);
}
assert.strictEqual(Object.keys(b).length, 27);

// progress no citas kopas netraucē: ieviešana un izvēle skatās tikai uz šīs kopas karogiem
const other = Quiz.introduce({ us: 5, jp: 5 }, order);
assert.strictEqual(Object.keys(other).length, 7);
assert.ok(order.includes(Quiz.pickCard(other, order, null)));
assert.ok(Quiz.learned(b, order) >= 25, `apgūti tikai ${Quiz.learned(b, order)}`);

// ekspertu kārta: 50 dažādi karogi no visas pasaules
const round = Quiz.randomRound(GROUPS.eksperti.codes, GROUPS.eksperti.len);
assert.strictEqual(round.length, 50);
assert.strictEqual(new Set(round).size, 50);
assert.ok(round.every(c => GROUPS.visa.codes.includes(c)));

// progresa pārnešana no vecā formāta (tikai karogi) uz tēmām
const TM = { karogi: ['flag', 'name', 'mix'], galvaspilsetas: ['capital', 'country', 'mix'] };
const GK = Object.keys(GROUPS);
const m1 = Quiz.migrate({ boxes: { lv: 3, lt: 1 }, stars: 42, group: 'eiropa', mode: 'name' }, TM, GK);
assert.deepStrictEqual(m1.boxes, { karogi: { lv: 3, lt: 1 }, galvaspilsetas: {} });
assert.deepStrictEqual(m1.modes, { karogi: 'name', galvaspilsetas: 'capital' });
assert.strictEqual(m1.stars, 42);
assert.strictEqual(m1.group, 'eiropa');
assert.strictEqual(m1.topic, 'karogi');
// jaunais formāts paliek kā ir
const m2 = Quiz.migrate({ boxes: { karogi: { lv: 2 }, galvaspilsetas: { lv: 1 } }, stars: 5, group: 'azija', topic: 'galvaspilsetas', modes: { karogi: 'mix', galvaspilsetas: 'country' } }, TM, GK);
assert.deepStrictEqual(m2.boxes, { karogi: { lv: 2 }, galvaspilsetas: { lv: 1 } });
assert.deepStrictEqual(m2.modes, { karogi: 'mix', galvaspilsetas: 'country' });
assert.strictEqual(m2.topic, 'galvaspilsetas');
// bojāti vai tukši dati nenogāž spēli
for (const bad of [null, 'x', 42, {}, { boxes: 'x', stars: -1, group: 'nav', topic: 'nav', modes: { karogi: 'nav' } }]) {
  const m = Quiz.migrate(bad, TM, GK);
  assert.deepStrictEqual(m.boxes, { karogi: {}, galvaspilsetas: {} });
  assert.strictEqual(m.stars, 0);
  assert.strictEqual(m.group, 'es');
  assert.strictEqual(m.topic, 'karogi');
  assert.strictEqual(m.modes.karogi, 'flag');
}

// galvaspilsētas: visām valstīm, izņemot strīdīgās
const { CAPITALS } = require('./countries.js');
assert.deepStrictEqual(GROUPS.visa.codes.filter(c => !(c in CAPITALS)), ['il', 'ps']);
assert.strictEqual(new Set(Object.values(CAPITALS)).size, Object.keys(CAPITALS).length, 'divām valstīm vienāda galvaspilsēta');
assert.strictEqual(GROUPS.azija.codes.length, 48);

console.log('OK');
