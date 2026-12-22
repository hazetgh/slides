# slides

[Prezentacje naukowe (PL)](https://zembrowski.net/slides/) · [Academic Presentations (EN)](https://zembrowski.net/slides/en/)

Katalog prezentacji Huberta Zembrowskiego korzysta ze statycznego HTML, CSS, JavaScriptu i lokalnych fontów. Obie wersje językowe współdzielą `style.css`, `catalog.js` i `fonts/`. Bez JavaScriptu wszystkie karty i odnośniki językowe pozostają dostępne.

## Published decks

- [Od Organonu przez Calculemus! do maszyny uniwersalnej](https://zembrowski.net/slides/pierwszy-filozof-ai/) — Arystoteles, Leibniz i Turing u filozoficznych źródeł sztucznej inteligencji. Studencka Sesja Filozoficzna, WFCh UKSW, 16.11.2026. [Plakat PDF](https://zembrowski.net/slides/pierwszy-filozof-ai/plakat.pdf) · [Symulator maszyny Turinga](https://zembrowski.net/slides/pierwszy-filozof-ai/#slide-8)
  - [Who Was the First Philosopher of Artificial Intelligence?](https://zembrowski.net/slides/pierwszy-filozof-ai/en/) — *Aristotle, Leibniz and Turing at the Philosophical Origins of AI* (English version, 11 slides). [Turing machine simulator](https://zembrowski.net/slides/pierwszy-filozof-ai/en/#slide-8)

Przełącznik EN lub PL prowadzi do tego samego slajdu w drugim języku. Obie wersje korzystają z tych samych lokalnych stylów, fontów i skryptów. Do pracy offline skopiuj cały folder `pierwszy-filozof-ai/` wraz z podfolderem `en/`.

## Podgląd lokalny

Jeśli folder repozytorium nazywa się `slides`, uruchom poniższe polecenie **z jego katalogu nadrzędnego**. W ten sposób odnośnik powrotny z prezentacji prowadzi do właściwej ścieżki `/slides/`.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Otwórz lokalny katalog [po polsku](http://127.0.0.1:8000/slides/) lub [po angielsku](http://127.0.0.1:8000/slides/en/). Adresy `/` i `/en/` na serwerze produkcyjnym obsługuje osobna strona autora. Do pracy bez Internetu wystarczy lokalna kopia repozytorium i serwer HTTP.

## Nawigacja w wersjach PL i EN

Przy dodawaniu prezentacji zachowaj język użytkownika na całej trasie. Tytuł i główny przycisk karty otwierają prezentację w języku katalogu. Przycisk powrotu w prezentacji prowadzi do katalogu w języku slajdów. Linki w nagłówku i stopce katalogu oraz na ostatnim slajdzie prowadzą do odpowiedniej wersji strony autora.

| Język | Strona autora | Katalog | Prezentacja |
| --- | --- | --- | --- |
| PL | `/` | `/slides/` | `/slides/<slug>/` |
| EN | `/en/` | `/slides/en/` | `/slides/<slug>/en/` |

Edytuj polski katalog w `index.html`, a angielski w `en/index.html`. Zmianę języka pozostaw użytkownikowi. Przełącznik PL/EN w prezentacji zachowuje fragment `#slide-N`. Przy linkach do materiałów dostępnych tylko po polsku dodaj w angielskim interfejsie oznaczenie „Available in Polish only”.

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
3. Dla wersji angielskiej utwórz `<slug>/en/index.html`, ustaw `lang="en"` i użyj ścieżek `../` do wspólnych zasobów. W polskim szablonie poniżej zmień wówczas link końcowy na `https://zembrowski.net/en/`. W obu wersjach ustaw własny `canonical` i wzajemne odnośniki `hreflang`.
4. Dodaj po jednej karcie w każdej dostępnej wersji katalogu. Główny odnośnik w katalogu PL ma postać `./<slug>/`, a w katalogu EN `../<slug>/en/`. Dostępne kategorie to `filozofia`, `ai` i `seminaria`. Kilka kategorii oddzielaj spacjami, np. `data-category="filozofia ai"`.
5. Uzupełnij listę „Published decks”. Sprawdź każdą dostępną trasę z tabeli w obu kierunkach, w tym powrót po zmianie języka. Przetestuj filtry, gesty i klawiaturę, widoki 375 px oraz 1280 × 720 i wydruk każdej strony.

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
