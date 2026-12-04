{
  const KEY = 'karogi-v1';
  const pool = COUNTRIES.filter(c => c.groups.includes('es'));
  const order = pool.map(c => c.code);
  const name = Object.fromEntries(pool.map(c => [c.code, c.name]));
  const $ = id => document.getElementById(id);
  let save = load(), session, current, busy = false;

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.boxes && Number.isFinite(s.stars)) return s;
    } catch {}
    return { boxes: {}, stars: 0 };
  }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} }

  // 2. fāze: ieliec audio/lv.mp3 utt., un pareizās atbildes nosaukums tiks nolasīts. Ja faila nav, klusums.
  function playName(code) { new Audio('audio/' + code + '.mp3').play().catch(() => {}); }

  function startSession() {
    session = { results: [], last: null };
    $('end').hidden = true;
    $('quiz').hidden = false;
    next();
  }

  function next() {
    if (session.results.length === Quiz.SESSION_LEN) return finish();
    save.boxes = Quiz.introduce(save.boxes, order);
    const code = Quiz.pickCard(save.boxes, order, session.last);
    session.last = code;
    current = { code, wrong: false };
    $('flag').src = 'flags/' + code + '.svg';
    $('answers').replaceChildren(...Quiz.options(code, order).map(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ans';
      b.dataset.code = c;
      b.textContent = name[c];
      return b;
    }));
    busy = false;
    dots(false);
  }

  function dots(popLast) {
    const r = session.results;
    $('dots').replaceChildren(...Array.from({ length: Quiz.SESSION_LEN }, (_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (r[i] === true ? ' won' : r[i] === false ? ' miss' : i === r.length ? ' now' : '');
      if (popLast && i === r.length - 1 && r[i]) d.classList.add('pop');
      d.textContent = '★';
      return d;
    }));
    $('total').textContent = save.stars;
  }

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
    save.boxes = Quiz.grade(save.boxes, current.code, !current.wrong);
    session.results.push(!current.wrong);
    store();
    dots(true);
    setTimeout(next, 1100);
  });

  function finish() {
    const won = session.results.filter(Boolean).length;
    const n = Quiz.learned(save.boxes, order);
    $('quiz').hidden = true;
    $('end').hidden = false;
    $('cheer').textContent = won >= 8 ? 'LIELISKI!' : won >= 5 ? 'MALACIS!' : 'LABI, TURPINI!';
    $('won').textContent = won;
    $('word').textContent = won % 10 === 1 && won % 100 !== 11 ? 'ZVAIGZNI!' : 'ZVAIGZNES!';
    $('learned').textContent = n + ' NO ' + order.length;
    $('bar').style.width = (100 * n / order.length) + '%';
    $('again').focus();
  }

  $('again').addEventListener('click', startSession);
  $('reset').addEventListener('click', () => {
    if (!confirm('Dzēst visu progresu un zvaigznes?')) return;
    save = { boxes: {}, stars: 0 };
    store();
    startSession();
  });

  startSession();
}
