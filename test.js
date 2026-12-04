// Palaid: node test.js
const assert = require('assert');
const Quiz = require('./quiz.js');
const COUNTRIES = require('./countries.js');
const fs = require('fs');

const order = COUNTRIES.filter(c => c.groups.includes('es')).map(c => c.code);
assert.strictEqual(order.length, 27);
for (const c of order) assert.ok(fs.existsSync(`${__dirname}/flags/${c}.svg`), `trūkst flags/${c}.svg`);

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
assert.ok(Quiz.learned(b, order) >= 25, `apgūti tikai ${Quiz.learned(b, order)}`);

console.log('OK');
