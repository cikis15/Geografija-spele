# Karogi

Karogu minēšanas spēle bērnam, latviski. Parāda karogu un 4 nosaukumus LIELAJIEM BURTIEM, par pareizu atbildi dod zvaigzni. Karogi atkārtojas pēc Leitnera kastīšu principa: sākumā 5 karogi, jaunu pievieno, kad vecie jau ir zināmi.

Tie ir tikai statiski faili, serveris un datubāze nav vajadzīgi. Progress glabājas telefona pārlūkā (localStorage).

## Spēlēt mājas tīklā

Mac datorā šajā mapē palaid:

```bash
python3 -m http.server 8000
```

Telefonā (tajā pašā Wi-Fi) atver `http://<Mac IP>:8000`. Mac IP adresi parāda komanda `ipconfig getifaddr en0`.
iPhone: Safari → Kopīgot → “Pievienot sākuma ekrānam”, un spēle atvērsies kā lietotne.

## Uzlikt uz hostinga

Augšupielādē visus failus, izņemot `test.js`, `README.md` un `.claude/`, jebkura statiskā hostinga mapē, piemēram, Hostinger `public_html`.

## Faili

- `countries.js` — valstis, latviskie nosaukumi un grupas (`es`, `eiropa`). Secība nosaka, kurā kārtībā karogi tiek ieviesti.
- `quiz.js` — mācīšanās loģika (bez lapas).
- `app.js`, `index.html` — ekrāns.
- `flags/` — karogi no [flag-icons](https://github.com/lipis/flag-icons) 7.6.0 (MIT, sk. `flags/LICENSE`).
- `audio/` (vēl nav) — ieliec `lv.mp3`, `lt.mp3` utt., un pēc pareizas atbildes valsts nosaukums tiks nolasīts.

## Pārbaude

```bash
node test.js
```
