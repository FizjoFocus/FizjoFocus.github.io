# Raport reorganizacji projektu Fizjo Focus

## Zmiany

- Strona główna: `index.astro` zmniejszony z 42 332 B do 1 232 B. Dziesięć sekcji w `src/sections/home/`; kolejność sekcji zachowana.
- Podstrony: wszystkie dotychczasowe 44 pliki tras w `src/pages/` zachowane pod tymi samymi nazwami. Treść metod, dolegliwości i terapii nadal bezpośrednio w plikach Astro.
- Szablony: `mainlayout` → `HomeLayout`, `methodslauout` → `MethodLayout`, `alimentslayout` → `ConditionLayout`, `therapieslayout` → `TherapyLayout`. `nav` → `Navigation`, `header` → `Header`; jedna wspólna stopka `Footer`, osobny `GalleryLightbox` na głównej. Zmienione odwołania w źródłach.
- Poradnik: wszystkie 10 artykułów w `src/articles/poradnik/`. Dwa krótkie pliki tras istniejących artykułów nadal zachowują ich adresy i dotychczasowy mechanizm dat w sitemap. Rejestr i harmonogram publikacji zachowane; dostosowane kontrole źródłowe.
- Style: 44 części SCSS, tematyczne foldery `base`, `components`, `home`, `pages`. Pliki wejściowe `global.scss` i `main.scss` zachowują kolejność kaskady. Lokalnych stylów `<style>` w Astro nie wyciągano, żeby nie zmieniać zakresu ich działania.
- Skrypty: nazwy `faq.js`, `conditions.js`, `about-certificates.js`; dawny `main.js` rozdzielony na `navigation.js` i `site-ui.js`. Usunięto nieużywany `aboutMe.js` po sprawdzeniu odwołań.
- Powiązania: dane kafelków i powiązań przeniesione z `RelatedPages.astro` do `data/relatedPages.ts`; zachowano mapy i obliczanie linków zwrotnych.
- Dane firmy: istniejący `lib/siteIdentity.ts` rozszerzony o koszt dojazdu i cenę kolejnego domownika. Wspólne kwoty wykorzystywane w cennikach, opisach i artykułach, także w istniejących metadanych z cenami. Telefon i e-mail podłączone do wspólnej konfiguracji w HTML, również telefon w komunikatach błędu rezerwacji. Cena bazowa 200 zł, dojazd 50 zł, wizyta domowa 250 zł; kwoty nie zmienione.
- Dokumentacja: polski README, mapa plików i stylów, instrukcja artykułów. Szablon opisu przypadku przeniesiono do `docs`. Dodano rekomendację rozszerzenia Astro i ustawienia wyszukiwania VS Code.
- Archiwum: bez zależności `node_modules`, plików generowanych `.astro` i ewentualnego `dist`.

## Wyniki weryfikacji

| Kontrola | Wynik |
|---|---|
| `npm run prebuild` | OK – poradnik, SEO, analityka, linki |
| Harmonogram | OK – 2 artykuły publiczne i 8 zaplanowanych, daty i filtr publikacji |
| SEO – kontrola źródłowa | OK – 42 trasy, unikalne tytuły i opisy, dane strukturalne |
| Linki źródłowe | OK – 50 tras, 1393 wystąpienia lokalnych adresów, 424 kotwice, 359 obrazów |
| `npm run check:structure` | OK – 106 plików Astro/JS/TS, 225 statycznych importów, 10 sekcji |
| Parser JavaScript/TypeScript | OK – 105 bloków kodu (frontmatter, skrypty JS/TS) bez błędów składni |
| Kompilacja SCSS | 7 z 7 arkuszy porównanych z oryginałem – identyczny skompresowany CSS (global, main, conditions, methods, therapies, local, poradnik) |
| Publiczne zasoby | 99 plików – te same ścieżki, identyczne bajty |
| Trasy | 44 pliki tras – brak usuniętych lub dodanych tras |
| GitHub Actions / `package-lock.json` | Identyczna zawartość jak w oryginale |
| `npm run check:content` | Nie przechodzi: oryginalny ZIP nie zawiera `MATERIALY_ROBOCZE_METOD.md`, którego test wymaga. Nie odtworzono brakującego dokumentu ani nie usunięto asercji. |
| Pełny build Astro / testy dist | Niezweryfikowane. Archiwum wejściowe zawierało binarne zależności Windows. W środowisku Linux brak `@rolldown/binding-linux-x64-gnu`; npm nie miał dostępu do registry (EAI_AGAIN). Błąd występował również przed zmianami. |

## Świadome ograniczenia

- Zachowano wszystkie publiczne adresy zdjęć, ikon i certyfikatów oraz ich zawartość. Nie usunięto także identycznych plików profilowych `big` i `medium`, bo każdy jest odwoływany pod własnym adresem. Porządek zasobów opisano w mapie zamiast ryzykownego przemianowania.
- Nie wszystkie reguły responsywne umieszczono w pojedynczym pliku elementu: zbiorcze reguły przy różnych szerokościach zachowano tam, gdzie rozdzielenie mogłoby zmienić kaskadę. CSS jest identyczny, a mapa wskazuje właściwe pliki. Nie wykonano agresywnej deduplikacji selektorów.
- Teksty kafelków głównej strony pozostają ręcznie edytowalne w HTML. Odpowiadające im dane automatycznych kafelków na podstronach są w `data/relatedPages.ts`. Przy zmianie nazwy lub hasła kafelka sprawdź oba miejsca. Nie przenoszono treści opisowych do TypeScriptu.
- Dane adresowe i godziny w kontekstowych opisach, Google Maps oraz `public/llms.txt` pozostały bez zmian. Po zmianie danych firmy trzeba je sprawdzić. Nie zmieniano merytorycznych tekstów poza podłączeniem aktualnych wartości cen/telefonu/e-maila.
- Bez pełnego buildu i przeglądarki nie można potwierdzić identyczności wyglądu całej strony, działania zdarzeń ani gotowego HTML. Zgodność CSS i testy źródłowe to silna kontrola, ale nie zastępują testu produkcyjnego.

Przed pierwszym wdrożeniem na żywo: rozpakuj w osobnym folderze, wykonaj `npm ci`, `npm run build`, `npm run preview` i sprawdź stronę na kilku szerokościach. Nie publikuj bez udanego buildu. W razie problemu zachowaj poprzednią wersję projektu.
