# EURO STIL — redizajn V2

Statička, responzivna verzija sajta sa postojećim fotografijama i logotipom. V2 uključuje novi prikaz partnera, dve lokacije, kontakt kanale i portfolio projekata. Finalna SEO i marketinška optimizacija ostaju za kasnije.

## Struktura

- `index.html`: početna strana
- `css/style.css`: stilovi i responzivni raspored
- `js/main.js`: navigacija i galerija
- `projekti/index.html`: lista projekata
- `projekti/topli-minimalizam/index.html`: demonstracioni šablon detalja projekta
- `images/`: postojeće fotografije i logo (originali nisu menjani)
- `images/partners/`: logotipi partnera
- `fonts/`: lokalni fontovi i OFL licence

## Dodavanje stvarnog projekta

1. Kopirati direktorijum `projekti/topli-minimalizam/` pod novi naziv (slug).
2. Zameniti naslov stranice i H1, opis, činjenice, uvod, materijale, opis rešenja, fotografije i alt atribute.
3. Nakon potvrde da je projekat stvarno realizovan, ukloniti oznaku demonstracionog koncepta i napomenu o ilustrativnim fotografijama.
4. Dodati karticu s linkom i slikom na `projekti/index.html`.
5. Po želji zameniti istaknuti primer na početnoj strani.

## Partneri

Logotipi su preuzeti iz javno dostupnih materijala brendova i poslovnih kataloga. Proveriti dozvole za javno korišćenje i po mogućnosti zameniti logo fajlove zvaničnim vektorskim materijalima partnera pre produkcije.

- Mega Lux: https://megalux.rs/product/mega-lux-essential-bolonia/90/
- Mega Concept: https://www.serbia-export.com/en/exporters
- BLANCO: https://shop.marueikogyo.co.jp/products/k-025
- Electrolux: https://www.home-tex.dk/shop/electrolux-8749s1.html
- EGGER: https://zentrum-holz.de/partnerprofil/egger
- Bosch: https://www.yapikatalogu.com/en/bosch-home-comfort-group

## Lokalni pregled

Pokrenuti `python3 -m http.server 8000 ` iz korena repozitorijuma. Otvoriti `http://localhost:8000/`.

Produkcijski sajt objaviti tek posle odobrenja V2.

Sačuvan je stari direktorijum EuroStil/HTML/; produkcijska grana nije menjana.
