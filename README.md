# AI Development Academy: landing page

Statična stranica: HTML, CSS i JavaScript, bez frameworka i bez build koraka.

```
index.html      sadržaj stranice
css/style.css   izgled i animacije
js/main.js      animacije, odbrojavanje, mobilna traka za kupnju
js/i18n.js      hrvatski, bosanski i srpski: odabir jezika i rječnik
favicon.svg     ikona u kartici preglednika
img/autor.jpg   fotografija autora
```

## Prije objave popuni

1. **Cijene i rokovi**: na vrhu `js/main.js` je `PROMO`. Prvi rok je `2026-12-23T23:59` (hrvatsko vrijeme), a svakih 15 dana
   cijena raste za korak: 90 → 140 → 190 → 240 → 299 €. Stranica sama upisuje datum, cijenu, uštedu, odbrojavanje
   i cijenu u Google podacima (JSON-LD). Nakon zadnjeg koraka sav tekst o promociji nestaje.
   **Svaki korak mora biti stvaran**: za svaki korak upiši vlastiti Stripe Payment Link u `link`, a stari link deaktiviraj kad mu krug istekne.
   Lažni rok koji se vraća na početak je u EU zabranjen (Zakon o zaštiti potrošača / Direktiva o nepoštenoj poslovnoj praksi).
2. **Meta opis** (`<meta name="description">`) spominje 90 €. Kad cijena poraste, ažuriraj ga ručno.
3. **Pravne stranice**: linkovi Uvjeti korištenja, Privatnost i Kontakt u podnožju.
4. **Videi (uvodni i prve lekcije)**: u `index.html` potraži `data-video=""` (3 kartice) i upiši YouTube link
   (najbolje "unlisted") ili put do mp4 datoteke. Video se učitava tek kad posjetitelj klikne.

Cijena od 299 € mora biti stvarna cijena nakon zadnjeg koraka.

## Jezici (HR, BS, SR)

Tekst se piše samo na hrvatskom u `index.html`. Za bosanski i srpski `js/i18n.js` u pregledniku mijenja riječi
(sustav → sistem, tko → ko, cijena → cena...). Jezik se bira: `?lang=` u linku → ručni odabir u podnožju →
jezik preglednika → vremenska zona uređaja → hrvatski. Za oglase po državama koristi linkove s `?lang=bs` i `?lang=sr`.
Ako dodaš tekst s riječju koja se razlikuje, dodaj je u rječnik u `js/i18n.js`. Srpski je latinica, ekavica.

## Objava na GitHub Pages

1. Napravi javni repozitorij, npr. `ai-development-academy`.
2. Ubaci sve datoteke iz ove mape u korijen repozitorija.
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. Za minutu-dvije stranica je na `https://<korisnik>.github.io/ai-development-academy/`.

## Lokalni pregled

Samo otvori `index.html` u pregledniku.

## Animacije

- naslov: precrtavanje riječi „stranicu“
- admin panel: termini ulaze jedan po jedan, brojke rastu, obavijesti iskaču
- sekcije se otkrivaju pri skrolanju
- cijena u ponudi pada s 299 € na 90 €
- sjaj preko glavnih gumba za kupnju
- mobilna traka za kupnju pojavljuje se nakon prvog gumba
- odbrojavanje do kraja kruga (u traci i u ponudi)

Ako korisnik u sustavu ima uključeno smanjenje pokreta, animacije se gase. Bez JavaScripta stranica i dalje radi.
