// Funkcija, nevis { } bloks: iOS 16 Safari blokā deklarētās funkcijas neredz bloka const (ReferenceError).
(() => {
  const KEY = 'karogi-v1';
  const SCREENS = ['home', 'topic', 'quiz', 'end', 'album'];
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const flagImg = (code, alt = '') => {
    const i = el('img');
    i.src = 'flags/' + code + '.svg';
    i.alt = alt;
    return i;
  };
  const CAPITOL = '<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="5" fill="#003399"/><rect x="31" y="3" width="2" height="6" fill="#ffcc00"/><path fill="#ffcc00" d="M22 19a10 10 0 0 1 20 0z"/><path fill="#fff" d="M11 26 32 18l21 8z"/><path fill="#fff" d="M15 27h5v12h-5zm8 0h5v12h-5zm8 0h5v12h-5zm8 0h5v12h-5zm8 0h5v12h-5z"/><rect x="10" y="39" width="44" height="4" fill="#fff"/></svg>';

  // Tēmas: ko jautā par valsti. Jaunu tēmu pievieno šeit, datus countries.js.
  // q[režīms](kods) apraksta jautājumu: ask virsraksts; flag (liels karogs) un caption vai text (liels vārds);
  // answer(kods) apraksta atbildes pogu: text, flag vai abus.
  const TOPICS = {
    karogi: {
      name: 'Karogi', icons: ['lv', 'jp', 'br'], has: () => true, audio: true,
      modes: { flag: 'MINI VALSTI', name: 'ATRODI KAROGU', mix: 'JAUKTI' },
      q: {
        flag: c => ({ ask: 'KURAS VALSTS KAROGS?', flag: c, answer: o => ({ text: NAMES[o] }) }),
        name: c => ({ ask: 'ATRODI KAROGU:', text: NAMES[c], answer: o => ({ flag: o }) }),
      },
      card: c => [NAMES[c]],
    },
    galvaspilsetas: {
      name: 'Galvaspilsētas', svg: CAPITOL, has: c => c in CAPITALS,
      modes: { capital: 'MINI PILSĒTU', country: 'ATRODI VALSTI', mix: 'JAUKTI' },
      q: {
        capital: c => ({ ask: 'KĀDA IR GALVASPILSĒTA?', flag: c, caption: NAMES[c], answer: o => ({ text: CAPITALS[o] }) }),
        country: c => ({ ask: 'KURAS VALSTS GALVASPILSĒTA?', text: CAPITALS[c], answer: o => ({ flag: o, text: NAMES[o] }) }),
      },
      card: c => [NAMES[c], CAPITALS[c]],
    },
  };
  const topicModes = Object.fromEntries(Object.entries(TOPICS).map(([k, t]) => [k, Object.keys(t.modes)]));

  // Progress katrai tēmai atsevišķi, zvaigznes kopīgas. Latvija, apgūta ES kopā, ir apgūta arī pasaulē.
  // shortcut: viena kastīte uz valsti abiem virzieniem; ja otrādais virziens izrādās daudz grūtāks, glabāt atsevišķi.
  let save = load(), session, current, busy = false, albumGroup, screen;
  const topic = () => TOPICS[save.topic];
  const boxes = () => save.boxes[save.topic];
  const codesFor = (g, t = topic()) => GROUPS[g].codes.filter(t.has);

  function load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch {}
    return Quiz.migrate(raw, topicModes, Object.keys(GROUPS));
  }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} }

  // Skaņa: ieliec audio/lv.mp3 utt., un valsts nosaukums tiks nolasīts. Ja faila nav, klusums.
  function playName(code) { if (topic().audio) new Audio('audio/' + code + '.mp3').play().catch(() => {}); }

  function show(id) {
    screen = id;
    for (const s of SCREENS) $(s).hidden = s !== id;
    $('back').hidden = id === 'home';
    $('dots').hidden = id !== 'quiz' && id !== 'end';
    $('total').textContent = save.stars;
    $(id).scrollTop = 0;
  }

  // ← vienu līmeni atpakaļ: spēle, beigas, albums → tēma → sākums
  $('back').addEventListener('click', () => (screen === 'topic' ? home() : topicMenu()));

  function setBar(bar, n, total) { bar.style.width = (total ? 100 * n / total : 0) + '%'; }

  function card(icon, name, count, n, total) {
    const b = el('button', 'group');
    b.type = 'button';
    const text = el('span', 'gtext');
    text.append(el('span', 'gname', name), el('span', 'gcount', count));
    if (total) {
      const track = el('span', 'track');
      const bar = el('span', 'bar');
      setBar(bar, n, total);
      track.append(bar);
      text.append(track);
    }
    b.append(icon, text);
    return b;
  }
  function icons(list) {
    const s = el('span', 'icons');
    list.forEach(c => s.append(flagImg(c)));
    return s;
  }

  // ---------- sākums ----------
  function home() {
    $('topics').replaceChildren(...Object.entries(TOPICS).map(([k, t]) => {
      const all = codesFor('visa', t);
      const n = Quiz.learned(save.boxes[k], all);
      let icon;
      if (t.svg) { icon = el('span', 'icons'); icon.innerHTML = t.svg; } // fiksēts SVG no šī faila
      else icon = icons(t.icons);
      const b = card(icon, t.name, 'Apgūti ' + n + ' no ' + all.length, n, all.length);
      b.dataset.topic = k;
      return b;
    }));
    show('home');
  }

  $('topics').addEventListener('click', e => {
    const b = e.target.closest('.group');
    if (!b) return;
    save.topic = b.dataset.topic;
    store();
    topicMenu();
  });

  // ---------- tēmas izvēlne ----------
  function topicMenu() {
    const t = topic();
    $('topicTitle').textContent = t.name.toUpperCase();
    $('modes').replaceChildren(...Object.entries(t.modes).map(([k, label]) => {
      const b = el('button', 'mode', label);
      b.type = 'button';
      b.dataset.mode = k;
      b.setAttribute('aria-pressed', k === save.modes[save.topic]);
      return b;
    }));
    $('groups').replaceChildren(...Object.entries(GROUPS).map(([k, g]) => {
      const codes = codesFor(k);
      const n = Quiz.learned(boxes(), codes);
      const b = g.expert
        ? card(icons(g.icons), g.name, g.len + ' jautājumi no visām ' + codes.length + ' valstīm')
        : card(icons(g.icons), g.name, 'Apgūti ' + n + ' no ' + codes.length, n, codes.length);
      b.dataset.group = k;
      return b;
    }));
    show('topic');
  }

  $('modes').addEventListener('click', e => {
    const b = e.target.closest('.mode');
    if (!b) return;
    save.modes[save.topic] = b.dataset.mode;
    store();
    for (const m of $('modes').children) m.setAttribute('aria-pressed', m === b);
  });
  $('groups').addEventListener('click', e => {
    const b = e.target.closest('.group');
    if (!b) return;
    save.group = b.dataset.group;
    store();
    startSession();
  });

  // ---------- spēle ----------
  function startSession() {
    const g = GROUPS[save.group];
    const codes = codesFor(save.group);
    session = {
      results: [], last: null, codes,
      len: g.len || Quiz.SESSION_LEN,
      deck: g.expert ? Quiz.randomRound(codes, g.len) : null, // ekspertiem: iepriekš sajaukta kārta
    };
    show('quiz');
    next();
  }

  function next() {
    if (session.results.length === session.len) return finish();
    const t = topic();
    const order = session.codes;
    let code;
    if (session.deck) code = session.deck[session.results.length];
    else {
      save.boxes[save.topic] = Quiz.introduce(boxes(), order);
      code = Quiz.pickCard(boxes(), order, session.last);
    }
    const picked = save.modes[save.topic];
    const keys = Object.keys(t.q);
    const mode = picked === 'mix' ? keys[Math.floor(Math.random() * keys.length)] : picked;
    const q = t.q[mode](code);
    session.last = code;
    current = { code, wrong: false };

    $('stage').hidden = !q.flag;
    if (q.flag) $('flag').src = 'flags/' + q.flag + '.svg';
    $('caption').hidden = !q.caption;
    $('caption').textContent = q.caption || '';
    $('ask').textContent = q.ask;
    $('target').hidden = !q.text;
    $('target').textContent = q.text || '';

    const opts = Quiz.options(code, order);
    const flagAnswers = 'flag' in q.answer(opts[0]);
    $('answers').className = 'answers ' + (flagAnswers ? 'grid' : 'list');
    $('answers').replaceChildren(...opts.map((c, i) => {
      const a = q.answer(c);
      const b = el('button', 'ans');
      b.type = 'button';
      b.dataset.code = c;
      if (!a.flag) b.textContent = a.text;
      else {
        b.classList.add('fl');
        const pic = el('span', 'pic');
        pic.append(flagImg(c));
        b.append(pic);
        if (a.text) { b.classList.add('named'); b.append(el('span', 'cap', a.text)); }
        else b.setAttribute('aria-label', 'Karogs ' + (i + 1));
      }
      return b;
    }));
    busy = false;
    dots(false);
  }

  function dots(popLast) {
    const r = session.results;
    $('total').textContent = save.stars;
    $('dots').classList.toggle('count', session.len > Quiz.SESSION_LEN);
    if (session.len > Quiz.SESSION_LEN) {
      // 50 zvaigznes neietilpst rindā: rāda skaitītāju
      $('dots').textContent = Math.min(r.length + 1, session.len) + ' / ' + session.len + '   ★ ' + r.filter(Boolean).length;
      return;
    }
    $('dots').replaceChildren(...Array.from({ length: session.len }, (_, i) => {
      const d = el('span', 'dot' + (r[i] === true ? ' won' : r[i] === false ? ' miss' : i === r.length ? ' now' : ''), '★');
      if (popLast && i === r.length - 1 && r[i]) d.classList.add('pop');
      return d;
    }));
  }

  $('target').addEventListener('click', () => playName(current.code));

  $('answers').addEventListener('click', e => {
    const b = e.target.closest('.ans');
    if (!b || busy || b.disabled) return;
    if (b.dataset.code !== current.code) {
      // kļūda: parāda pareizo, un bērnam tā jāuzspiež pašam
      current.wrong = true;
      b.classList.add('bad');
      for (const x of $('answers').children) {
        if (x.dataset.code === current.code) x.classList.add('hint');
        else x.disabled = true;
      }
      return;
    }
    busy = true;
    b.classList.remove('hint');
    b.classList.add('ok');
    if (!current.wrong) b.classList.add('star');
    playName(current.code);
    if (!current.wrong) save.stars++;
    if (!session.deck) save.boxes[save.topic] = Quiz.grade(boxes(), current.code, !current.wrong);
    session.results.push(!current.wrong);
    store();
    dots(true);
    setTimeout(next, 1100);
  });

  function finish() {
    const won = session.results.filter(Boolean).length;
    const share = won / session.len;
    // ekspertiem rāda pareizās atbildes, citiem apgūtās valstis
    const n = session.deck ? won : Quiz.learned(boxes(), session.codes);
    const of = session.deck ? session.len : session.codes.length;
    show('end');
    $('cheer').textContent = share >= 0.8 ? 'LIELISKI!' : share >= 0.5 ? 'MALACIS!' : 'LABI, TURPINI!';
    $('learnLabel').textContent = session.deck ? 'PAREIZI' : 'APGŪTI ' + topic().name.toUpperCase();
    $('won').textContent = won;
    $('word').textContent = won % 10 === 1 && won % 100 !== 11 ? 'ZVAIGZNI!' : 'ZVAIGZNES!';
    $('learned').textContent = n + ' NO ' + of;
    setBar($('bar'), n, of);
    $('again').focus();
  }

  $('again').addEventListener('click', startSession);
  $('endMenu').addEventListener('click', topicMenu);

  // ---------- albums ----------
  function album() {
    const t = topic();
    const codes = codesFor(albumGroup);
    $('albumTitle').textContent = t.name.toUpperCase();
    $('albumChips').replaceChildren(...Object.entries(GROUPS).filter(([, g]) => !g.expert).map(([k, g]) => {
      const c = el('button', 'chip', g.name.toUpperCase());
      c.type = 'button';
      c.dataset.group = k;
      c.setAttribute('aria-pressed', k === albumGroup);
      return c;
    }));
    const n = Quiz.learned(boxes(), codes);
    $('albumCount').textContent = 'SAVĀKTI ' + n + ' NO ' + codes.length;
    $('grid').replaceChildren(...codes.map(c => {
      const box = boxes()[c];
      const state = box >= 3 ? 'got' : box != null ? 'seen' : 'new';
      const item = el('button', 'card ' + state);
      item.type = 'button';
      item.dataset.code = c;
      const img = flagImg(c);
      img.loading = 'lazy'; // visā pasaulē ~200 karogu, ielādē tikai redzamos
      item.append(img);
      if (state === 'new') item.append(el('span', '', '?'));
      else t.card(c).forEach((line, i) => item.append(el('span', i ? 'sub' : '', line)));
      return item;
    }));
    show('album');
  }

  $('toAlbum').addEventListener('click', () => { albumGroup = GROUPS[save.group].expert ? 'visa' : save.group; album(); });
  $('albumChips').addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    albumGroup = c.dataset.group;
    album();
  });
  $('grid').addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (c && !c.classList.contains('new')) playName(c.dataset.code);
  });

  $('reset').addEventListener('click', () => {
    if (!confirm('Dzēst visu progresu un zvaigznes visās tēmās?')) return;
    save = Quiz.migrate({ group: save.group, topic: save.topic, modes: save.modes }, topicModes, Object.keys(GROUPS));
    store();
    home();
  });

  home();
})();
