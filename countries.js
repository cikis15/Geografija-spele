// Valstis mācīšanās secībā: pirmās 5 ir sākuma komplekts (kaimiņi un viegli atšķirami karogi).
// groups: 'es' = Eiropas Savienība; vēlāk var pievienot 'eiropa', 'pasaule'.
const COUNTRIES = [
  { code: 'lv', name: 'Latvija', groups: ['es', 'eiropa'] },
  { code: 'lt', name: 'Lietuva', groups: ['es', 'eiropa'] },
  { code: 'ee', name: 'Igaunija', groups: ['es', 'eiropa'] },
  { code: 'de', name: 'Vācija', groups: ['es', 'eiropa'] },
  { code: 'fr', name: 'Francija', groups: ['es', 'eiropa'] },
  { code: 'it', name: 'Itālija', groups: ['es', 'eiropa'] },
  { code: 'se', name: 'Zviedrija', groups: ['es', 'eiropa'] },
  { code: 'fi', name: 'Somija', groups: ['es', 'eiropa'] },
  { code: 'gr', name: 'Grieķija', groups: ['es', 'eiropa'] },
  { code: 'es', name: 'Spānija', groups: ['es', 'eiropa'] },
  { code: 'dk', name: 'Dānija', groups: ['es', 'eiropa'] },
  { code: 'pl', name: 'Polija', groups: ['es', 'eiropa'] },
  { code: 'ie', name: 'Īrija', groups: ['es', 'eiropa'] },
  { code: 'at', name: 'Austrija', groups: ['es', 'eiropa'] },
  { code: 'be', name: 'Beļģija', groups: ['es', 'eiropa'] },
  { code: 'nl', name: 'Nīderlande', groups: ['es', 'eiropa'] },
  { code: 'cz', name: 'Čehija', groups: ['es', 'eiropa'] },
  { code: 'pt', name: 'Portugāle', groups: ['es', 'eiropa'] },
  { code: 'hr', name: 'Horvātija', groups: ['es', 'eiropa'] },
  { code: 'mt', name: 'Malta', groups: ['es', 'eiropa'] },
  { code: 'cy', name: 'Kipra', groups: ['es', 'eiropa'] },
  { code: 'lu', name: 'Luksemburga', groups: ['es', 'eiropa'] },
  { code: 'ro', name: 'Rumānija', groups: ['es', 'eiropa'] },
  { code: 'bg', name: 'Bulgārija', groups: ['es', 'eiropa'] },
  { code: 'hu', name: 'Ungārija', groups: ['es', 'eiropa'] },
  { code: 'sk', name: 'Slovākija', groups: ['es', 'eiropa'] },
  { code: 'si', name: 'Slovēnija', groups: ['es', 'eiropa'] },
];

if (typeof module !== 'undefined') module.exports = COUNTRIES;
