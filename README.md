# slides

[Katalog prezentacji naukowych Huberta Zembrowskiego](https://zembrowski.net/slides/). Katalog oraz podfoldery prezentacji zawierają statyczny HTML, CSS, JavaScript i lokalne fonty. Nie wymagają instalacji zależności ani kompilacji.

## Published decks

- [Od Organonu przez Calculemus! do maszyny uniwersalnej](https://zembrowski.net/slides/pierwszy-filozof-ai/) — Arystoteles, Leibniz i Turing u filozoficznych źródeł sztucznej inteligencji. Studencka Sesja Filozoficzna, WFCh UKSW, 16.11.2026. [Plakat PDF](https://zembrowski.net/slides/pierwszy-filozof-ai/plakat.pdf) · [Symulator maszyny Turinga](https://zembrowski.net/slides/pierwszy-filozof-ai/#slide-8)
  - [Who Was the First Philosopher of Artificial Intelligence?](https://zembrowski.net/slides/pierwszy-filozof-ai/en/) — *Aristotle, Leibniz and Turing at the Philosophical Origins of AI* (English version, 11 slides). [Turing machine simulator](https://zembrowski.net/slides/pierwszy-filozof-ai/en/#slide-8)

Przełącznik EN lub PL prowadzi do tego samego slajdu w drugim języku. Obie wersje korzystają z tych samych lokalnych stylów, fontów i skryptów. Do pracy offline skopiuj cały folder `pierwszy-filozof-ai/` wraz z podfolderem `en/`.

Dawny adres `/slides/ssfhz/` przekierowuje do prezentacji. Bezpośrednie odnośniki do plakatu należy kierować do `/slides/pierwszy-filozof-ai/plakat.pdf`.

## Podgląd lokalny

Jeśli folder repozytorium nazywa się `slides`, uruchom poniższe polecenie **z jego katalogu nadrzędnego**. W ten sposób odnośnik powrotny z prezentacji prowadzi do właściwej ścieżki `/slides/`.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Otwórz [lokalny katalog](http://127.0.0.1:8000/slides/). Adres `/` na serwerze produkcyjnym obsługuje osobna strona autora. Do pracy bez Internetu wystarczy lokalna kopia repozytorium i serwer HTTP.

## Sterowanie prezentacją

| Działanie | Klawisze |
| --- | --- |
| Poprzedni lub następny slajd | ← / →, Page Up / Page Down |
| Następny slajd | Spacja poza elementami interaktywnymi |
| Początek lub koniec | Home / End |
| Spis lub siatka slajdów | M / G |
| Zamknięcie widoku | Esc |
| Motyw lub pełny ekran | T / F |
| Druk do PDF | Ctrl+P lub Cmd+P |

Na telefonie przesuń palcem w poziomie. Adres bieżącego slajdu zawiera fragment w formacie `#slide-8`. Wydruk używa jasnego motywu i układu A4 w poziomie.

## Szablon nowej prezentacji

1. Utwórz podfolder w formacie `kebab-case`. Z `pierwszy-filozof-ai/` skopiuj do niego `fonts/`, `utilities.css`, `tailwind-LICENSE.txt`, `deck.css` i `deck.js`. Każda prezentacja ma własną kopię potrzebnych zasobów.
2. Zapisz poniższy szablon jako `index.html`. Zastąp tekst przykładowy treścią wystąpienia i dodaj sekcje `.slide`. Klasa `active` powinna początkowo występować tylko przy pierwszym slajdzie. Nawigacja korzysta z `data-title` i kolejności sekcji.
3. W głównym `index.html` dodaj kartę na podstawie istniejącego artykułu. Użyj odnośnika `./nazwa-folderu/` i jednej lub kilku kategorii oddzielonych spacjami, np. `data-category="filozofia ai"`. Dostępne kategorie to `filozofia`, `ai` i `seminaria`.
4. Uzupełnij listę „Published decks”. Sprawdź odnośniki, filtry, gesty i klawiaturę, widoki 375 px oraz 1280 × 720 i wydruk każdej strony.

```html
<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tytuł wystąpienia</title>
  <link rel="stylesheet" href="fonts/fonts.css">
  <link rel="stylesheet" href="utilities.css">
  <link rel="stylesheet" href="deck.css">
  <script src="deck.js" defer></script>
</head>
<body>
  <main id="presentation-viewport">
    <section class="slide active px-6 pt-8 pb-24" data-title="Wprowadzenie">
      <h1 class="my-auto font-serif text-4xl md:text-7xl">Tytuł wystąpienia</h1>
    </section>
    <section class="slide px-6 pt-8 pb-24" data-title="Podsumowanie">
      <h2 class="my-auto font-serif text-4xl md:text-5xl">Pytania do dyskusji</h2>
      <footer><a href="https://zembrowski.net/">zembrowski.net</a></footer>
    </section>
  </main>
</body>
</html>
```

Plik `utilities.css` zawiera statyczny zestaw klas wygenerowanych przez Tailwind CSS 3.4.17 (MIT). Nowe style dopisuj w lokalnym arkuszu. Fonty pochodzą z Google Fonts i są dołączone wraz z licencjami SIL Open Font License w odpowiednich folderach `fonts/`.
