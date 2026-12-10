# Snapsboken · Pepps Julbord 2026

Snapsvisorna till julbordet, som en statisk sida på GitHub Pages:
**https://ji3throw.github.io/snaps/**

## Lägga till eller ändra en visa

Varje visa är en egen fil i `_visor/`. Kopiera en befintlig fil och ändra:

```markdown
---
nummer: 6
titel: Visans namn
melodi: Melodin den sjungs på
notis: Valfritt, t.ex. "Sjungs stående"
---
Första raden
andra raden

Tom rad = ny vers.
```

- `nummer` bestämmer ordningen och numret i innehållsförteckningen.
- **Feta fransyskor är alltid nummer 4.** Flytta inte på den. Om den hamnar på ett annat nummer, eller om två visor får samma nummer, visas en röd varning på sidan.
- Radbrytningar behålls som de står i filen.
- `*(Helan tages)*` blir en kursiv scenanvisning.
- `<span class="roll">Flickor:</span>` markerar vem som sjunger.
- `<strong class="ropa">JA!</strong>` blir stort och rött.
- Melodiraden döljs om melodin heter samma sak som visan.

## Övrigt

- Datum och plats på omslaget fylls i i `_config.yml` (`datum`, `plats`).
- QR-koden (`assets/img/qr.svg`) pekar på sidans adress. Byt den om adressen ändras.
- Sidan har `noindex` och syns därför inte på Google.
- Förhandsgranska lokalt: `jekyll serve --baseurl /snaps` och öppna http://localhost:4000/snaps/
