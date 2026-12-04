// Valstu nosaukumi latviski (atslēga = karoga faila nosaukums flags/xx.svg).
const NAMES = {
  // Eiropas Savienība
  lv: 'Latvija', lt: 'Lietuva', ee: 'Igaunija', de: 'Vācija', fr: 'Francija', it: 'Itālija',
  se: 'Zviedrija', fi: 'Somija', gr: 'Grieķija', es: 'Spānija', dk: 'Dānija', pl: 'Polija',
  ie: 'Īrija', at: 'Austrija', be: 'Beļģija', nl: 'Nīderlande', cz: 'Čehija', pt: 'Portugāle',
  hr: 'Horvātija', mt: 'Malta', cy: 'Kipra', lu: 'Luksemburga', ro: 'Rumānija', bg: 'Bulgārija',
  hu: 'Ungārija', sk: 'Slovākija', si: 'Slovēnija',
  // pārējā Eiropa
  gb: 'Lielbritānija', no: 'Norvēģija', is: 'Islande', ch: 'Šveice', ua: 'Ukraina',
  by: 'Baltkrievija', ru: 'Krievija', md: 'Moldova', rs: 'Serbija', me: 'Melnkalne',
  ba: 'Bosnija un Hercegovina', mk: 'Ziemeļmaķedonija', al: 'Albānija', xk: 'Kosova',
  ad: 'Andora', mc: 'Monako', li: 'Lihtenšteina', sm: 'Sanmarīno', va: 'Vatikāns',
  // pasaule
  us: 'ASV', ca: 'Kanāda', mx: 'Meksika', br: 'Brazīlija', ar: 'Argentīna', cl: 'Čīle',
  co: 'Kolumbija', pe: 'Peru', cu: 'Kuba', jm: 'Jamaika', cn: 'Ķīna', jp: 'Japāna',
  kr: 'Dienvidkoreja', in: 'Indija', id: 'Indonēzija', th: 'Taizeme', vn: 'Vjetnama',
  ph: 'Filipīnas', pk: 'Pakistāna', sa: 'Saūda Arābija', il: 'Izraēla', tr: 'Turcija',
  kz: 'Kazahstāna', mn: 'Mongolija', np: 'Nepāla', ge: 'Gruzija', eg: 'Ēģipte', ma: 'Maroka',
  ng: 'Nigērija', ke: 'Kenija', za: 'Dienvidāfrika', et: 'Etiopija', gh: 'Gana',
  au: 'Austrālija', nz: 'Jaunzēlande',
};

// Kopas. Secība nosaka, kurā kārtībā karogi tiek ieviesti: pirmie 5 ir sākuma komplekts
// (labi atšķirami karogi), tālāk pamazām grūtāki un retāk dzirdēti.
const EU = ['lv', 'lt', 'ee', 'de', 'fr', 'it', 'se', 'fi', 'gr', 'es', 'dk', 'pl', 'ie', 'at',
  'be', 'nl', 'cz', 'pt', 'hr', 'mt', 'cy', 'lu', 'ro', 'bg', 'hu', 'sk', 'si'];

const GROUPS = {
  es: { name: 'Eiropas Savienība', icons: ['eu'], codes: EU },
  eiropa: {
    name: 'Eiropa', icons: ['gb', 'ch', 'no'],
    codes: ['lv', 'lt', 'ee', 'de', 'fr', 'gb', 'ch', 'it', 'se', 'no', 'fi', 'ua', 'gr', 'es',
      'is', 'dk', 'pl', 'ie', 'at', 'be', 'nl', 'cz', 'pt', 'hr', 'ru', 'by', 'mt', 'cy', 'lu',
      'ro', 'md', 'bg', 'hu', 'sk', 'si', 'rs', 'me', 'ba', 'mk', 'al', 'xk', 'ad', 'mc', 'li',
      'sm', 'va'],
  },
  pasaule: {
    name: 'Pasaule', icons: ['us', 'jp', 'br'],
    codes: ['lv', 'jp', 'ca', 'br', 'us', 'de', 'fr', 'it', 'cn', 'au', 'lt', 'ee', 'se', 'fi',
      'gb', 'ch', 'ua', 'in', 'mx', 'eg', 'kr', 'gr', 'es', 'no', 'ar', 'tr', 'nz', 'za', 'ru',
      'pl', 'nl', 'dk', 'is', 'pt', 'ie', 'at', 'cz', 'be', 'hr', 'ke', 'ma', 'ng', 'gh', 'et',
      'sa', 'il', 'th', 'vn', 'id', 'ph', 'pk', 'kz', 'mn', 'np', 'ge', 'cl', 'co', 'pe', 'cu',
      'jm'],
  },
};

if (typeof module !== 'undefined') module.exports = { NAMES, GROUPS };
