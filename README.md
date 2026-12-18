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

## Grafisk profil

Sidan ska se ut som ett **tryckt snapshäfte**: något någon har gjort själv och kopierat till bordet, inte en app. Därför används krämvitt papper, två tryckfärger och lite guld från loggan. Gradienter, mjuka skuggor, rundade kort och emojis undviks.

### Färger

Alla färger finns som variabler överst i `assets/css/style.css`.

| Variabel | Ljust läge | Mörkt läge | Används till |
|---|---|---|---|
| `--papper` | `#f4ecda` | `#13231a` | Bakgrund |
| `--papper-mork` | `#e9dec4` | `#0d1912` | Knappar i verktygsraden när man trycker på dem |
| `--black` | `#1d3a26` | `#efe5cc` | All text (mörkt granngrönt, aldrig svart) |
| `--black-svag` | `#4c6352` | `#b5ad94` | Melodi och notiser |
| `--rod` | `#900603` | `#e4675c` | Nummer, rubriker, ramen runt omslaget, knappen Dela |
| `--guld` | `#a8851f` | `#d4af37` | Små detaljer: linjer, ❦ mellan visorna |
| `--guld-ljus` | `#d4af37` | `#d4af37` | Loggans guld |
| `--groda` | `#8fa83e` | – | Kermits grön, finns i reserv |

- Den röda är samma som i loggan (`#900603`). I mörkt läge ljusas den upp så att den går att läsa.
- Röd och grön är de två tryckfärgerna. Guld används sparsamt, aldrig till text som ska läsas.
- Mörkt läge ("Släck lampan") är tänkt för levande ljus: mörkt granngrönt papper och krämvit text.

### Typsnitt

| Typsnitt | Används till |
|---|---|
| **IM Fell English** (`--rubrik`) | Rubriker, knappar och verktygsraden. Ett gammalt trycksnitt med ojämna kanter. |
| **Alegreya** (`--text`) | Vistexten och all brödtext. Lättläst även sent på kvällen. |
| **Alegreya, raka siffror** (`--siffror`) | Alla nummer. Fell har gammaldags siffror där 1 ser ut som I. |
| **Comic Neue** | Bara i loggans runttext, som reserv på telefoner som saknar Comic Sans. Typsnittet ligger inbäddat i loggfilen. |

Typsnitten ligger i `assets/fonts/` och laddas inte från Google. Alla har fri licens (SIL Open Font License).

Storlekar på mobil: vistext 19 px med radavstånd 1,55, visrubrik 28 px och visnummer 54 px.

### Logga och bilder

| Fil | Vad | Var |
|---|---|---|
| `assets/img/pepps.svg` | Pepps-medaljongen med Kermit i tomtehatt | Omslaget |
| `assets/img/kermit.svg` | Kermits huvud | Fliksymbol i webbläsaren och knappen Kermit väljer |
| `assets/img/kermit-skal.png` | Kermit som dricker | "Skål!" längst ner |
| `assets/img/qr.svg` | QR-kod till sidan | Dela-rutan. Alltid svart på vitt, även i mörkt läge. |
| `assets/img/delning.png` | 1200 × 630 px | Förhandsbilden när länken delas i en chatt |

Loggan lutar 4° åt vänster och har en liten hård skugga, som en stämpel som satts lite snett.

### Detaljer som bär stilen

- **Menykort:** omslaget har en dubbel röd ram, som ett menykort på ett julbord.
- **Feltryck:** de stora rubrikerna har en röd skugga förskjuten 2 px, som när två tryckfärger hamnat lite fel.
- **Papperskorn:** ett svagt brus över bakgrunden så att ytan inte blir helt slät.
- **Kermits krage:** den röda sicksackkanten under omslaget och ovanför "Skål!" är hans krage.
- **Innehållsförteckning:** titel, prickad linje och nummer, som i en riktig bok.
- **❦ i guld** mellan visorna.
- **Hårda skuggor:** knappar och rutor har en röd skugga utan oskärpa, förskjuten snett nedåt.
- **Stämpel:** när man hoppar till en visa trycks numret dit med en liten stämpelrörelse.

### Mobil först

- Allt utgår från en telefon på 360 px. Datorn får samma spalt, högst 34rem bred.
- Det man behöver under festen ligger inom tummens räckhåll i verktygsraden längst ner: Innehåll, Nr, Kermit väljer och Dela.
- Knapparna i verktygsraden är minst 44 px höga, så att de är lätta att träffa.

## Övrigt

- Datum och plats på omslaget fylls i i `_config.yml` (`datum`, `plats`).
- QR-koden (`assets/img/qr.svg`) pekar på sidans adress. Byt den om adressen ändras.
- Sidan har `noindex` och syns därför inte på Google.
- Förhandsgranska lokalt: `jekyll serve --baseurl /snaps` och öppna http://localhost:4000/snaps/
