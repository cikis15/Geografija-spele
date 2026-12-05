{
  const KEY = 'karogi-v1';
  const SCREENS = ['menu', 'quiz', 'end', 'album'];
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
  // Progress ir kopīgs visām kopām un abiem režīmiem: Latvija, apgūta ES kopā, ir apgūta arī pasaulē.
  // shortcut: viena kastīte uz valsti abiem virzieniem; ja "atrodi karogu" izrādās daudz grūtāks, glabāt atsevišķi.
  let save = load(), session, current, busy = false, albumGroup;

  function load() {
    const def = { boxes: {}, stars: 0, group: 'es', mode: 'flag' };
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.boxes && Number.isFinite(s.stars)) {
        const out = { ...def, ...s };
        if (!GROUPS[out.group]) out.group = 'es';
        if (!['flag', 'name', 'mix'].includes(out.mode)) out.mode = 'flag';
        return out;
      }
    } catch {}
    return def;
  }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} }

  // Skaņa: ieliec audio/lv.mp3 utt., un nosaukums tiks nolasīts. Ja faila nav, klusums.
  function playName(code) { new Audio('audio/' + code + '.mp3').play().catch(() => {}); }

  function show(id) {
    for (const s of SCREENS) $(s).hidden = s !== id;
    $('home').hidden = id === 'menu';
    $('dots').hidden = id !== 'quiz' && id !== 'end';
    $('total').textContent = save.stars;
  }

  function setBar(bar, n, total) { bar.style.width = (100 * n / total) + '%'; }

  // ---------- izvēlne ----------
  function menu() {
    for (const m of $('modes').children) m.setAttribute('aria-pressed', m.dataset.mode === save.mode);
    $('groups').replaceChildren(...Object.entries(GROUPS).map(([k, g]) => {
      const n = Quiz.learned(save.boxes, g.codes);
      const b = el('button', 'group');
      b.type = 'button';
      b.dataset.group = k;
      const icons = el('span', 'icons');
      g.icons.forEach(c => icons.append(flagImg(c)));
      const text = el('span', 'gtext');
      const track = el('span', 'track');
      const bar = el('span', 'bar');
      setBar(bar, n, g.codes.length);
      track.append(bar);
      if (g.expert) text.append(el('span', 'gname', g.name), el('span', 'gcount', g.len + ' jautājumi no visiem ' + g.codes.length + ' karogiem'));
      else text.append(el('span', 'gname', g.name), el('span', 'gcount', 'Apgūti ' + n + ' no ' + g.codes.length), track);
      b.append(icons, text);
      return b;
    }));
    show('menu');
  }

  $('modes').addEventListener('click', e => {
    const b = e.target.closest('.mode');
    if (!b) return;
    save.mode = b.dataset.mode;
    store();
    menu();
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
    session = {
      results: [], last: null, codes: g.codes,
      len: g.len || Quiz.SESSION_LEN,
      deck: g.expert ? Quiz.randomRound(g.codes, g.len) : null, // ekspertiem: iepriekš sajaukta kārta
    };
    show('quiz');
    next();
  }

  function next() {
    if (session.results.length === session.len) return finish();
    const order = session.codes;
    let code;
    if (session.deck) code = session.deck[session.results.length];
    else {
      save.boxes = Quiz.introduce(save.boxes, order);
      code = Quiz.pickCard(save.boxes, order, session.last);
    }
    const mode = save.mode === 'mix' ? (Math.random() < 0.5 ? 'flag' : 'name') : save.mode;
    session.last = code;
    current = { code, wrong: false };
    $('quiz').className = mode === 'flag' ? 'by-flag' : 'by-name';
    if (mode === 'flag') {
      $('flag').src = 'flags/' + code + '.svg';
      $('ask').textContent = 'KURAS VALSTS KAROGS?';
    } else {
      $('ask').textContent = 'ATRODI KAROGU:';
      $('target').textContent = NAMES[code];
    }
    $('answers').replaceChildren(...Quiz.options(code, order).map((c, i) => {
      const b = el('button', 'ans');
      b.type = 'button';
      b.dataset.code = c;
      if (mode === 'flag') b.textContent = NAMES[c];
      else {
        b.classList.add('fl');
        b.setAttribute('aria-label', 'Karogs ' + (i + 1));
        b.append(flagImg(c));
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
    $('dots').replaceChildren(...Array.from({ length: Quiz.SESSION_LEN }, (_, i) => {
      const d = el('span', 'dot' + (r[i] === true ? ' won' : r[i] === false ? ' miss' : i === r.length ? ' now' : ''), '★');
      if (popLast && i === r.length - 1 && r[i]) d.classList.add('pop');
      return d;
    }));
    $('total').textContent = save.stars;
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
    if (!session.deck) save.boxes = Quiz.grade(save.boxes, current.code, !current.wrong);
    session.results.push(!current.wrong);
    store();
    dots(true);
    setTimeout(next, 1100);
  });

  function finish() {
    const won = session.results.filter(Boolean).length;
    const share = won / session.len;
    // ekspertiem rāda pareizās atbildes, citiem apgūtos karogus
    const n = session.deck ? won : Quiz.learned(save.boxes, session.codes);
    const of = session.deck ? session.len : session.codes.length;
    show('end');
    $('cheer').textContent = share >= 0.8 ? 'LIELISKI!' : share >= 0.5 ? 'MALACIS!' : 'LABI, TURPINI!';
    $('learnLabel').textContent = session.deck ? 'PAREIZI' : 'APGŪTI KAROGI';
    $('won').textContent = won;
    $('word').textContent = won % 10 === 1 && won % 100 !== 11 ? 'ZVAIGZNI!' : 'ZVAIGZNES!';
    $('learned').textContent = n + ' NO ' + of;
    setBar($('bar'), n, of);
    $('again').focus();
  }

  $('again').addEventListener('click', startSession);
  $('endMenu').addEventListener('click', menu);
  $('home').addEventListener('click', menu);

  // ---------- albums ----------
  function album() {
    const g = GROUPS[albumGroup];
    $('albumChips').replaceChildren(...Object.entries(GROUPS).filter(([, gr]) => !gr.expert).map(([k, gr]) => {
      const c = el('button', 'chip', gr.name.toUpperCase());
      c.type = 'button';
      c.dataset.group = k;
      c.setAttribute('aria-pressed', k === albumGroup);
      return c;
    }));
    const n = Quiz.learned(save.boxes, g.codes);
    $('albumCount').textContent = 'SAVĀKTI ' + n + ' NO ' + g.codes.length;
    $('grid').replaceChildren(...g.codes.map(c => {
      const box = save.boxes[c];
      const state = box >= 3 ? 'got' : box != null ? 'seen' : 'new';
      const card = el('button', 'card ' + state);
      card.type = 'button';
      card.dataset.code = c;
      const img = flagImg(c);
      img.loading = 'lazy'; // visā pasaulē ~200 karogu, ielādē tikai redzamos
      card.append(img, el('span', '', state === 'new' ? '?' : NAMES[c]));
      return card;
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
    if (!confirm('Dzēst visu progresu un zvaigznes?')) return;
    save = { ...save, boxes: {}, stars: 0 };
    store();
    menu();
  });

  menu();
}
