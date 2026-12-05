# Ģeogrāfija

Ģeogrāfijas spēle bērnam latviski: karogi un galvaspilsētas, nosaukumi LIELAJIEM BURTIEM, zvaigznes par pareizām atbildēm.

**Spēlēt:** https://cikis15.github.io/Geografija-spele/ (GitHub Pages atjaunojas pēc katra `git push` uz `master`)

## Kā tā uzbūvēta

**Sākums → tēma → reģions → spēle.** Poga ← vienmēr ved vienu līmeni atpakaļ.

- **Tēmas:** Karogi, Galvaspilsētas. Katrai tēmai savi režīmi, progress un albums. Zvaigznes ir kopīgas.
  - Karogi: “Mini valsti” (karogs → 4 nosaukumi), “Atrodi karogu” (nosaukums → 4 karogi), “Jaukti”.
  - Galvaspilsētas: “Mini pilsētu” (karogs un valsts → 4 galvaspilsētas), “Atrodi valsti” (galvaspilsēta → 4 valstis ar karogu), “Jaukti”. Izraēla un Palestīna izlaistas, jo to galvaspilsēta ir strīdīga.
- **Reģioni** (visām tēmām vienādi): Eiropas Savienība (27), Eiropa (46), Āzija (48), Pasaule (60 zināmākās), Visa pasaule (197: ANO dalībvalstis + Vatikāns, Kosova, Palestīna, Taivāna), Ekspertiem.
- **Ekspertiem:** 50 jautājumi pēc kārtas no visām valstīm, pilnīgi nejauši, bez atkārtojumiem un bez pakāpeniskas ieviešanas. Dod zvaigznes, bet nemaina apgūto progresu.
- **Albums:** visas reģiona valstis. Apgūtās ar ★, redzētās krāsainas, vēl neredzētās pelēkas ar “?”.
- **Mācīšanās:** Leitnera kastītes. Sākumā 5 valstis, jaunu pievieno, kad nedrošo paliek mazāk par 3. Valsts skaitās apgūta pēc 3 pareizām atbildēm pēc kārtas. Progress ir kopīgs visiem reģioniem un abiem virzieniem.

Tie ir tikai statiski faili, serveris un datubāze nav vajadzīgi. Progress glabājas telefona pārlūkā (localStorage).

## Jaunas tēmas pievienošana

1. Dati: `countries.js` pievieno vārdnīcu kā `CAPITALS` (valsts kods → vērtība).
2. Tēma: `app.js` objektā `TOPICS` pievieno ierakstu ar nosaukumu, ikonu, `has` (kurām valstīm ir dati), režīmiem `modes`, jautājumiem `q` un albuma rindām `card`.
3. `test.js`: pārbaude, ka dati ir pilnīgi. `quiz.js` `migrate` jaunās tēmas progresu izveido pats.

## Spēlēt mājas tīklā

Mac datorā šajā mapē palaid:

```bash
python3 -m http.server 8000
```

Telefonā (tajā pašā Wi-Fi) atver `http://<Mac IP>:8000`. Mac IP adresi parāda komanda `ipconfig getifaddr en0`.
iPhone: Safari → Kopīgot → “Pievienot sākuma ekrānam”, un spēle atvērsies kā lietotne ar zvaigznes ikonu.

Pēc `app.js`, `quiz.js` vai `countries.js` maiņas palielini `?v=` numuru `index.html` faila beigās, lai telefons neielādē vecos failus.

## Uzlikt uz cita hostinga

Augšupielādē visus failus, izņemot `test.js`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `.git/` un `.claude/`, jebkura statiskā hostinga mapē, piemēram, Hostinger `public_html`.

## Faili

- `countries.js`: valstu nosaukumi (`NAMES`), galvaspilsētas (`CAPITALS`) un reģioni (`GROUPS`). Secība reģionā nosaka, kurā kārtībā valstis tiek ieviestas.
- `quiz.js`: mācīšanās loģika un saglabātā progresa pārnešana (bez lapas).
- `app.js`, `index.html`: tēmas un ekrāni (sākums, tēma, spēle, beigas, albums).
- `fonts/`: fonts [Andika](https://software.sil.org/andika/) (SIL Open Font License, sk. `fonts/OFL.txt`), glabāts lokāli, lai spēle neko nesūtītu Google.
- `flags/`: karogi no [flag-icons](https://github.com/lipis/flag-icons) 7.6.0 (MIT, sk. `flags/LICENSE`).
- `audio/` (vēl nav): ieliec `lv.mp3`, `lt.mp3` utt. Karogu tēmā valsts nosaukums tiks nolasīts pēc pareizas atbildes, uzspiežot nosaukumu un uzspiežot karogu albumā.

## Pārbaude

```bash
node test.js
```
