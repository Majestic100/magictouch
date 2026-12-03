# Magic Touch, ny hjemmeside

Redesign af [magict.dk](https://magict.dk/) med fokus på booking. Statisk site (HTML, CSS, lidt JS), intet build-step og ingen WordPress.

## Kør lokalt

```bash
python3 -m http.server 8000
```

Åbn http://localhost:8000. Siden kan også åbnes direkte som fil.

## Booking

Al booking går til Timma (`https://book.timma.dk/reservation/magictouch`).

- `?service=<id>` forvælger en ydelse, så kunden lander direkte på næste trin.
- Links med `data-book` åbnes i et booking-vindue (iframe) på siden. Uden JavaScript åbnes Timma i en ny fane.
- Timma kan ikke forvælge barber via URL. Kunden vælger barber i bookingen.

| Ydelse | Timma service-id |
| --- | --- |
| Signaturpakke | 152 |
| VIP-pakke | 153 |
| Herreklip | 202 |
| Klipning med ekstra tid | 204 |
| Børneklip | 205 |
| Skægtrim | 251 |
| Barbering med kniv | 252 |
| Hovedbarbering | 253 |

## Priser

Fra-priserne på de fire ydelseskort står direkte i `index.html` og er hentet fra Timma i december 2026. De opdateres **ikke** automatisk. Ændres en pris i Timma, skal den også rettes her.

## Åbningstider og Google-rating

Også statiske. Åbningstider står tre steder, som skal holdes ens: "Find os" og JSON-LD i `index.html`, og `HOURS` i `assets/js/main.js` (bruges til "Åbent nu til 18" i toppen). Google-ratingen (4,6, 166 anmeldelser, december 2026) skal opdateres i hånden.

## Filer

```
index.html
assets/css/styles.css
assets/js/main.js
assets/brand/   logo.svg (farve styres med CSS color), favicon og app-ikoner
assets/fonts/   Manrope, selv-hostet (SIL Open Font License)
assets/img/     WebP i flere størrelser, beskåret fra fotoshoots på Drive
```

Hero-videoen er klippet fra MAGICTOUCH_B-ROLL (Drive) til 13 sek. uden lyd: `assets/video/hero-1080.mp4` (desktop) og `hero-mobile.mp4` (9:16). Posterbillederne er første frame og vises, indtil videoen spiller, og altid ved "reducer bevægelse" eller datasparetilstand. AKs portræt er fra kundens fotoshoot i marts (Drive). Hakans portræt er fra Timma og Stepans fra det gamle site, da de ikke findes i Drive-mappen.
