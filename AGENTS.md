# Norādes aģentiem (Claude, Copilot u.c.)

Ģeogrāfijas spēle bērnam latviski (karogi, galvaspilsētas; vēlāk citas tēmas). Statiski faili (`index.html`, `app.js`, `quiz.js`, `countries.js`, `flags/`, `fonts/`), bez servera un būvēšanas. Pārbaude: `node test.js`.

## Šis repo ir PUBLISKS

Repo `cikis15/Geografija-spele` ir publisks, un GitHub Pages to publicē internetā: https://cikis15.github.io/Geografija-spele/. Viss, kas nonāk commitā, ir publiski redzams uz visiem laikiem, arī git vēsturē pēc dzēšanas. Tāpēc drošību un privātumu pārbaudi rūpīgāk nekā parasti.

Pirms katra commit un push pārskati `git diff --staged` un pārliecinies, ka nekas no šī saraksta neiekļūst repo:
- personīgi dati: ģimenes vārdi (īpaši bērna), e-pasti, tālruņi, adreses, atrašanās vieta;
- mājas tīkla informācija: lokālās IP adreses, ierīču nosaukumi, Wi-Fi dati;
- paroles, tokeni, API atslēgas, `.env`, `.claude/settings.local.json`;
- foto, video un balss ieraksti ar ģimenes locekļiem. Tos drīkst pievienot tikai pēc lietotāja skaidras piekrišanas, jo tie kļūs publiski;
- lokālie ceļi ar lietotājvārdu (`/Users/...`) kodā, komentāros vai dokumentācijā.

Commitu autora e-pastam jābūt GitHub noreply adresei, nevis personīgajai.

## Bērns ir lietotājs

- Nekādas analītikas, trekeru, reklāmu vai datu vākšanas. Progress paliek tikai pārlūka `localStorage`.
- Spēle neielādē neko no citiem serveriem: fonts Andika ir lokāli `fonts/` mapē (nevis no Google Fonts). Jaunus ārējus skriptus, fontus vai pieprasījumus nepievieno bez lietotāja piekrišanas.
- Lejupielādētus failus (piem. karogu SVG) pirms commit pārbaudi, vai tajos nav `<script>`, notikumu atribūtu (`on...=`) vai ārēju saišu, un saglabā to licenci.
- Ja rodas šaubas, vai kaut ko drīkst publicēt, vispirms jautā lietotājam.
