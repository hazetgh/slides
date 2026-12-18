# slides

Catalog of interactive HTML presentations by **Hubert Zembrowski** (philosophy sessions, seminars, and institute conferences).

**Live catalog:** [https://hazetgh.github.io/slides/](https://hazetgh.github.io/slides/)

## Published decks

- [`/ssfhz/`](https://hazetgh.github.io/slides/ssfhz/) — *Od Organonu przez Calculemus! do maszyny uniwersalnej. Arystoteles, Leibniz i Turing u filozoficznych źródeł sztucznej inteligencji* (16.11.2026, Sesja Filozoficzna, WFCh UKSW)

## Adding a new presentation

1. Create a new subfolder (e.g. `new-talk/`) and place the presentation inside as `index.html` (plus any local assets/PDFs).
2. Add a new `<article class="deck-card">` entry in the root `index.html`.
3. Commit and push to `main` — GitHub Pages rebuilds automatically.

## Local preview

Because links use clean directory URLs (e.g. `./ssfhz/`), preview via a local HTTP server instead of opening files directly with `file://`:
