# Strona ŁódźBit

Statyczna strona firmy ŁódźBit. Nie wymaga budowania: to zwykłe pliki HTML, CSS i JavaScript.

| Plik | Zawartość |
| --- | --- |
| `index.html` | Treść strony i ilustracja fabryki (SVG) |
| `assets/style.css` | Wygląd. Kolory marki są w zmiennych na górze pliku |
| `assets/app.js` | Menu, zakładki oferty i formularz |
| `assets/logo.svg`, `assets/logo-ciemne-tlo.svg`, `assets/favicon.svg` | Logo na jasne i ciemne tło, ikona karty |
| `assets/og.jpg` | Obrazek przy udostępnianiu linku |
| `assets/video/` | Film MiTrix CRM i jego okładka |
| `assets/fonts/` | Krój Inter Tight (licencja OFL) |
| `archiwum/` | Poprzednie wersje strony. `lodzbit.pl-2026-12` to wersja z serwera z 22.12.2026 |

## Podgląd na komputerze

    python3 -m http.server 8000

Potem otwórz http://localhost:8000.

## Publikacja

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
Każda zmiana w gałęzi `main` publikuje się wtedy sama.

Formularz otwiera program pocztowy nadawcy. Strona nie zapisuje żadnych danych.
