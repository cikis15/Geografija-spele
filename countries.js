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
  // visa pasaule (ANO dalībvalstis + Vatikāns, Kosova, Palestīna, Taivāna)
  ir: 'Irāna', iq: 'Irāka', ae: 'Apvienotie Arābu Emirāti', qa: 'Katara', af: 'Afganistāna',
  sy: 'Sīrija', jo: 'Jordānija', lb: 'Libāna', kp: 'Ziemeļkoreja', sg: 'Singapūra',
  my: 'Malaizija', lk: 'Šrilanka', bd: 'Bangladeša', tw: 'Taivāna', ve: 'Venecuēla',
  ec: 'Ekvadora', bo: 'Bolīvija', uy: 'Urugvaja', py: 'Paragvaja', cr: 'Kostarika',
  pa: 'Panama', do: 'Dominikāna', ht: 'Haiti', dz: 'Alžīrija', tn: 'Tunisija', ly: 'Lībija',
  sd: 'Sudāna', tz: 'Tanzānija', ug: 'Uganda', cm: 'Kamerūna', ci: 'Kotdivuāra',
  sn: 'Senegāla', cd: 'Kongo DR', ao: 'Angola', mz: 'Mozambika', mg: 'Madagaskara',
  zw: 'Zimbabve', zm: 'Zambija', bw: 'Botsvāna', na: 'Namībija', am: 'Armēnija',
  az: 'Azerbaidžāna', uz: 'Uzbekistāna', kg: 'Kirgizstāna', tj: 'Tadžikistāna',
  tm: 'Turkmenistāna', kw: 'Kuveita', om: 'Omāna', ye: 'Jemena', bh: 'Bahreina', mm: 'Mjanma',
  kh: 'Kambodža', la: 'Laosa', bn: 'Bruneja', bt: 'Butāna', mv: 'Maldīvija',
  tl: 'Austrumtimora', ps: 'Palestīna', fj: 'Fidži', pg: 'Papua-Jaungvineja', ws: 'Samoa',
  to: 'Tonga', gt: 'Gvatemala', hn: 'Hondurasa', sv: 'Salvadora', ni: 'Nikaragva',
  bs: 'Bahamas', bb: 'Barbadosa', tt: 'Trinidāda un Tobāgo', bz: 'Beliza', gy: 'Gajāna',
  sr: 'Surinama', rw: 'Ruanda', so: 'Somālija', ss: 'Dienvidsudāna', er: 'Eritreja',
  dj: 'Džibutija', ml: 'Mali', ne: 'Nigēra', td: 'Čada', bf: 'Burkinafaso', mr: 'Mauritānija',
  gm: 'Gambija', gw: 'Gvineja-Bisava', gn: 'Gvineja', sl: 'Sjerraleone', lr: 'Libērija',
  tg: 'Togo', bj: 'Benina', ga: 'Gabona', gq: 'Ekvatoriālā Gvineja', cg: 'Kongo',
  cf: 'Centrālāfrikas Republika', bi: 'Burundija', mw: 'Malāvija', ls: 'Lesoto',
  sz: 'Esvatini', km: 'Komoru Salas', mu: 'Maurīcija', sc: 'Seišelas', cv: 'Kaboverde',
  st: 'Santome un Prinsipi', lc: 'Sentlūsija', vc: 'Sentvinsenta un Grenadīnas', gd: 'Grenāda',
  ag: 'Antigva un Barbuda', dm: 'Dominika', kn: 'Sentkitsa un Nevisa', vu: 'Vanuatu',
  sb: 'Zālamana Salas', ki: 'Kiribati', mh: 'Māršala Salas', fm: 'Mikronēzija', pw: 'Palau',
  nr: 'Nauru', tv: 'Tuvalu',
};

// Galvaspilsētas latviski. Izraēla un Palestīna izlaistas apzināti (galvaspilsēta ir strīdīga).
const CAPITALS = {
  // Eiropas Savienība
  lv: 'Rīga', lt: 'Viļņa', ee: 'Tallina', de: 'Berlīne', fr: 'Parīze', it: 'Roma',
  se: 'Stokholma', fi: 'Helsinki', gr: 'Atēnas', es: 'Madride', dk: 'Kopenhāgena', pl: 'Varšava',
  ie: 'Dublina', at: 'Vīne', be: 'Brisele', nl: 'Amsterdama', cz: 'Prāga', pt: 'Lisabona',
  hr: 'Zagreba', mt: 'Valleta', cy: 'Nikosija', lu: 'Luksemburga', ro: 'Bukareste', bg: 'Sofija',
  hu: 'Budapešta', sk: 'Bratislava', si: 'Ļubļana',
  // pārējā Eiropa
  gb: 'Londona', no: 'Oslo', is: 'Reikjavīka', ch: 'Berne', ua: 'Kijiva', by: 'Minska',
  ru: 'Maskava', md: 'Kišiņeva', rs: 'Belgrada', me: 'Podgorica', ba: 'Sarajeva', mk: 'Skopje',
  al: 'Tirāna', xk: 'Priština', ad: 'Andora la Vella', mc: 'Monako', li: 'Vaduca',
  sm: 'Sanmarīno', va: 'Vatikāns',
  // pasaule
  us: 'Vašingtona', ca: 'Otava', mx: 'Mehiko', br: 'Brazīlija', ar: 'Buenosairesa', cl: 'Santjago',
  co: 'Bogota', pe: 'Lima', cu: 'Havana', jm: 'Kingstona', cn: 'Pekina', jp: 'Tokija',
  kr: 'Seula', in: 'Deli', id: 'Džakarta', th: 'Bangkoka', vn: 'Hanoja', ph: 'Manila',
  pk: 'Islamabada', sa: 'Rijāda', tr: 'Ankara', kz: 'Astana', mn: 'Ulanbatora', np: 'Katmandu',
  ge: 'Tbilisi', eg: 'Kaira', ma: 'Rabāta', ng: 'Abudža', ke: 'Nairobi', za: 'Pretorija',
  et: 'Adisabeba', gh: 'Akra', au: 'Kanbera', nz: 'Velingtona',
  // visa pasaule
  ir: 'Teherāna', iq: 'Bagdāde', ae: 'Abū Dabī', qa: 'Doha', af: 'Kabula', sy: 'Damaska',
  jo: 'Ammāna', lb: 'Beirūta', kp: 'Phenjana', sg: 'Singapūra', my: 'Kualalumpura',
  lk: 'Šrī Džajavardanapura Kote', bd: 'Daka', tw: 'Taibei', ve: 'Karakasa', ec: 'Kito',
  bo: 'Sukre', uy: 'Montevideo', py: 'Asunsjona', cr: 'Sanhosē', pa: 'Panama',
  do: 'Santodomingo', ht: 'Portoprensa', dz: 'Alžīra', tn: 'Tunisa', ly: 'Tripole',
  sd: 'Hartūma', tz: 'Dodoma', ug: 'Kampala', cm: 'Jaunde', ci: 'Jamusukro', sn: 'Dakara',
  cd: 'Kinšasa', ao: 'Luanda', mz: 'Maputu', mg: 'Antananarivu', zw: 'Harare', zm: 'Lusaka',
  bw: 'Gaborone', na: 'Vindhuka', am: 'Erevāna', az: 'Baku', uz: 'Taškenta', kg: 'Biškeka',
  tj: 'Dušanbe', tm: 'Ašgabata', kw: 'Kuveita', om: 'Maskata', ye: 'Sana', bh: 'Manāma',
  mm: 'Neipjido', kh: 'Pnompeņa', la: 'Vjenčana', bn: 'Bandarseribegavana', bt: 'Thimphu',
  mv: 'Male', tl: 'Dili', fj: 'Suva', pg: 'Portmorsbi', ws: 'Apija', to: 'Nukualofa',
  gt: 'Gvatemala', hn: 'Tegusigalpa', sv: 'Sansalvadora', ni: 'Managva', bs: 'Naso',
  bb: 'Bridžtauna', tt: 'Portofspeina', bz: 'Belmopana', gy: 'Džordžtauna', sr: 'Paramaribo',
  rw: 'Kigali', so: 'Mogadīšo', ss: 'Džuba', er: 'Asmera', dj: 'Džibutija', ml: 'Bamako',
  ne: 'Niameja', td: 'Ndžamena', bf: 'Vagadugu', mr: 'Nuakšota', gm: 'Bandžula', gw: 'Bisava',
  gn: 'Konakri', sl: 'Frītauna', lr: 'Monrovija', tg: 'Lome', bj: 'Portonovo', ga: 'Librevila',
  gq: 'Malabo', cg: 'Brazavila', cf: 'Bangi', bi: 'Gitega', mw: 'Lilongve', ls: 'Maseru',
  sz: 'Mbabane', km: 'Moroni', mu: 'Portluisa', sc: 'Viktorija', cv: 'Praja', st: 'Santome',
  lc: 'Kastrī', vc: 'Kingstauna', gd: 'Sentdžordžesa', ag: 'Sentdžonsa', dm: 'Rozo',
  kn: 'Basetēra', vu: 'Portvila', sb: 'Honiara', ki: 'Tarava', mh: 'Madžuro', fm: 'Palikira',
  pw: 'Ngerulmuda', nr: 'Jarena', tv: 'Funafuti',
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
  azija: {
    name: 'Āzija', icons: ['jp', 'cn', 'in'],
    codes: ['jp', 'cn', 'in', 'kr', 'tr', 'th', 'vn', 'id', 'sa', 'il', 'kz', 'mn', 'np', 'pk',
      'ph', 'ae', 'qa', 'ir', 'iq', 'af', 'sg', 'my', 'lk', 'bd', 'kp', 'ge', 'am', 'az', 'uz',
      'kg', 'tj', 'tm', 'sy', 'jo', 'lb', 'kw', 'om', 'ye', 'bh', 'mm', 'kh', 'la', 'bn', 'bt',
      'mv', 'tl', 'ps', 'tw'],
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

// Visa pasaule: vispirms zināmākās (Pasaule, tad Eiropa), pēc tam pārējās NAMES secībā.
GROUPS.visa = {
  name: 'Visa pasaule', icons: ['un'],
  codes: [...new Set([...GROUPS.pasaule.codes, ...GROUPS.eiropa.codes, ...Object.keys(NAMES)])],
};

// Ekspertiem: 50 jautājumi pēc kārtas no visiem karogiem, pilnīgi nejauši, bez pakāpeniskas ieviešanas.
// Leitnera progresu neietekmē, lai nejauki iesācēja kopu secību.
GROUPS.eksperti = { name: 'Ekspertiem', icons: ['bt', 'np', 'ki'], codes: GROUPS.visa.codes, expert: true, len: 50 };

if (typeof module !== 'undefined') module.exports = { NAMES, CAPITALS, GROUPS };
