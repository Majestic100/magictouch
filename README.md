# Magic Touch, ny hjemmeside

Redesign af [magict.dk](https://magict.dk/) med fokus på booking. Statisk site (HTML, CSS, lidt JS), intet build-step.

## Kør lokalt

```bash
python3 -m http.server 8000
```

Åbn http://localhost:8000. Siden skal serveres over http, ikke åbnes som fil: logoet hentes via `<use href="assets/brand/logo.svg#mark">`, og det blokerer browsere på `file://`.

## Booking

Al booking går til Timma (`https://book.timma.dk/reservation/magictouch`).

- `?service=<id>` forvælger en ydelse, så kunden lander direkte på næste trin.
- Links med `data-book` åbnes i et booking-vindue (iframe) på siden. Uden JavaScript åbnes Timma i en ny fane.
- Links med `data-barber="Navn"` viser et hint om at vælge den barber. Timma kan ikke forvælge medarbejder via URL.
- Hvis Google Tag Manager tilføjes, sendes eventet `booking_open` til `dataLayer`.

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

Priserne står direkte i `index.html` og er hentet fra Timma i december 2026. De opdateres **ikke** automatisk. Ændres en pris i Timma, skal den også rettes her (både "fra"-prisen og prisen pr. barber).

## Filer

```
index.html
assets/css/styles.css
assets/js/main.js
assets/brand/   logo.svg (farve styres med CSS color), favicon og app-ikoner
assets/fonts/   Manrope og Fraunces, selv-hostet (SIL Open Font License)
assets/img/     WebP i flere størrelser, beskåret fra fotoshoots på Drive
```

Billederne er udvalgt fra kundens Drive-mappe (fotoshoot marts og august) og fra det nuværende site. Hakans portræt er fra Timma, Stepans fra det nuværende site, da de ikke findes i Drive-mappen.
