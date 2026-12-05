# Karogi

Karogu minēšanas spēle bērnam, latviski, ar nosaukumiem LIELAJIEM BURTIEM un zvaigznēm par pareizām atbildēm.

**Spēlēt:** https://cikis15.github.io/Karogi-spele/ (GitHub Pages atjaunojas pēc katra `git push` uz `master`)

- **Kopas:** Eiropas Savienība (27), Eiropa (46), Pasaule (60 zināmākās valstis), Visa pasaule (197: ANO dalībvalstis + Vatikāns, Kosova, Palestīna, Taivāna).
- **Ekspertiem:** 50 jautājumi pēc kārtas no visiem 197 karogiem, pilnīgi nejauši, bez atkārtojumiem un bez pakāpeniskas ieviešanas. Dod zvaigznes, bet nemaina apgūto karogu progresu.
- **Režīmi:** “Mini valsti” (karogs → 4 nosaukumi), “Atrodi karogu” (nosaukums → 4 karogi, lasīšanas prakse), “Jaukti”.
- **Albums:** visi kopas karogi. Apgūtie ar ★, redzētie krāsaini, vēl neredzētie pelēki ar “?”.
- **Mācīšanās:** Leitnera kastītes. Sākumā 5 karogi, jaunu pievieno, kad nedrošo paliek mazāk par 3. Karogs skaitās apgūts pēc 3 pareizām atbildēm pēc kārtas. Progress ir kopīgs visām kopām un režīmiem.

Tie ir tikai statiski faili, serveris un datubāze nav vajadzīgi. Progress glabājas telefona pārlūkā (localStorage).

## Spēlēt mājas tīklā

Mac datorā šajā mapē palaid:

```bash
python3 -m http.server 8000
```

Telefonā (tajā pašā Wi-Fi) atver `http://<Mac IP>:8000`. Mac IP adresi parāda komanda `ipconfig getifaddr en0`.
iPhone: Safari → Kopīgot → “Pievienot sākuma ekrānam”, un spēle atvērsies kā lietotne ar zvaigznes ikonu.

Pēc `app.js`, `quiz.js` vai `countries.js` maiņas palielini `?v=` numuru `index.html` faila beigās, lai telefons neielādē vecos failus.

## Uzlikt uz hostinga

Augšupielādē visus failus, izņemot `test.js`, `README.md`, `.git/` un `.claude/`, jebkura statiskā hostinga mapē, piemēram, Hostinger `public_html`.

## Faili

- `countries.js`: valstu nosaukumi (`NAMES`) un kopas (`GROUPS`). Secība kopā nosaka, kurā kārtībā karogi tiek ieviesti. Jaunu valsti pievieno ar nosaukumu `NAMES`, kodu kopā un `flags/xx.svg`.
- `quiz.js`: mācīšanās loģika (bez lapas).
- `app.js`, `index.html`: ekrāni (izvēlne, spēle, beigas, albums).
- `fonts/`: fonts [Andika](https://software.sil.org/andika/) (SIL Open Font License, sk. `fonts/OFL.txt`), glabāts lokāli, lai spēle neko nesūtītu Google.
- `flags/`: karogi no [flag-icons](https://github.com/lipis/flag-icons) 7.6.0 (MIT, sk. `flags/LICENSE`).
- `audio/` (vēl nav): ieliec `lv.mp3`, `lt.mp3` utt. Nosaukums tiks nolasīts pēc pareizas atbildes, uzspiežot nosaukumu režīmā “Atrodi karogu” un uzspiežot karogu albumā.

## Pārbaude

```bash
node test.js
```
