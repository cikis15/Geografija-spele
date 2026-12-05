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
assert.deepStrictEqual(Object.values(GROUPS).map(g => g.codes.length), [27, 46, 60, 197, 197]);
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

console.log('OK');
