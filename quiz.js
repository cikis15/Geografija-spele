// Leitnera kastītes: pareiza atbilde pārceļ karogu kastītē augstāk (rādās retāk), kļūda atpakaļ uz 0.
// Tikai loģika, bez lapas elementiem, lai to var pārbaudīt ar `node test.js`.
const Quiz = (() => {
  const MAX_BOX = 5, LEARNED_BOX = 3, START_SET = 5, SESSION_LEN = 10;
  const WEIGHTS = [8, 6, 4, 2, 1, 1]; // cik bieži rādīt karogu no katras kastītes
  // shortcut: atkārtošana pēc svariem, nevis pēc dienām; ja vajag ilgtermiņa grafiku, glabāt pēdējās atbildes datumu.

  const shuffle = (arr, rnd) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Sākumā 5 karogi; jaunu pievieno tikai tad, kad nedrošo (kastīte 0–1) ir mazāk par 3.
  function introduce(boxes, order) {
    const out = { ...boxes };
    const have = order.filter(c => c in out).length;
    const shaky = order.filter(c => out[c] < 2).length;
    const n = have < START_SET ? START_SET - have : shaky < 3 ? 1 : 0;
    order.filter(c => !(c in out)).slice(0, n).forEach(c => { out[c] = 0; });
    return out;
  }

  function pickCard(boxes, order, last, rnd = Math.random) {
    let cards = order.filter(c => c in boxes);
    if (cards.length > 1) cards = cards.filter(c => c !== last);
    const w = cards.map(c => WEIGHTS[boxes[c]]);
    let r = rnd() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < cards.length; i++) if ((r -= w[i]) < 0) return cards[i];
    return cards[cards.length - 1];
  }

  const options = (code, order, rnd = Math.random) =>
    shuffle([code, ...shuffle(order.filter(c => c !== code), rnd).slice(0, 3)], rnd);

  const grade = (boxes, code, ok) => ({ ...boxes, [code]: ok ? Math.min(boxes[code] + 1, MAX_BOX) : 0 });

  // Ekspertu kārta: n dažādi karogi nejaušā secībā, bez atkārtojumiem.
  const randomRound = (order, n, rnd = Math.random) => shuffle(order, rnd).slice(0, n);

  // Saglabātā progresa nolasīšana. Vecais formāts { boxes: { lv: 2 }, mode } bija tikai karogiem:
  // to pārnes uz { boxes: { karogi: {...} }, modes: { karogi } }, lai dēla progress nepazūd.
  // topicModes: { karogi: ['flag', 'name', 'mix'], ... }; pirmais režīms ir noklusējums.
  function migrate(raw, topicModes, groupKeys) {
    const s = raw && typeof raw === 'object' ? raw : {};
    const rawBoxes = s.boxes && typeof s.boxes === 'object' ? s.boxes : {};
    const old = Object.values(rawBoxes).some(v => typeof v === 'number');
    const boxes = old ? { karogi: rawBoxes } : { ...rawBoxes };
    const modes = s.modes && typeof s.modes === 'object' ? { ...s.modes } : {};
    if (typeof s.mode === 'string' && !s.modes) modes.karogi = s.mode;
    const topics = Object.keys(topicModes);
    for (const t of topics) {
      if (!boxes[t] || typeof boxes[t] !== 'object') boxes[t] = {};
      if (!topicModes[t].includes(modes[t])) modes[t] = topicModes[t][0];
    }
    return {
      boxes, modes,
      stars: Number.isFinite(s.stars) && s.stars >= 0 ? s.stars : 0,
      group: groupKeys.includes(s.group) ? s.group : groupKeys[0],
      topic: topics.includes(s.topic) ? s.topic : topics[0],
    };
  }

  const learned = (boxes, order) => order.filter(c => boxes[c] >= LEARNED_BOX).length;

  return { SESSION_LEN, introduce, pickCard, options, grade, learned, randomRound, migrate };
})();

if (typeof module !== 'undefined') module.exports = Quiz;
