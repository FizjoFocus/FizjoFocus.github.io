# Poprawki po audycie Lighthouse – grudzień 2026

## Instalacja paczki

Paczka zawiera wyłącznie zmienione i nowe pliki (`src/`, `public/`, `docs/`). Rozpakuj ją bezpośrednio w istniejącym folderze `satellite-star-newest`, tak aby katalogi połączyły się z istniejącymi. Zrób wcześniej kopię. Jeśli edytowałeś któryś z wymienionych plików po poprzednim pobraniu projektu, porównaj wersje przed nadpisaniem.

Nie podmieniaj `package.json`, `package-lock.json`, `.git` ani `node_modules`. Paczka ich nie zawiera. Zachowaj lokalnie zaktualizowane Astro 7.4.14.

## Zmiany

- `src/sections/home/Dolegliwosci.astro`: `srcset` i `sizes` dla mapy ciała, z zachowaniem proporcji 400:1046. Nowe pliki `public/img/skeleton-small.avif` (200×523, 16 478 B) oraz `skeleton-small.webp` (200×523, 30 272 B). Oryginały zachowane. CSS ogranicza wysokość do `min(70vh, 500px)` – stąd `sizes="(max-height: 714px) 26.77vh, 191px"`. Przeglądarka wybiera wariant odpowiedni dla ekranu.
- `src/sections/home/Opinie.astro`: atrybuty `width="48" height="48"` dla strzałek. `src/styles/home/_reviews.scss`: `width: 100%; height: auto;` zachowują 40×40 na telefonie oraz 48×48 na tablecie i komputerze.
- `src/components/CertificateDialog.astro`: wspólny dialog podglądu certyfikatu, zawiera import `about-certificates.js`. Zastępuje powtarzany HTML na stronie O mnie i siedmiu stronach metod. Atrybuty dostępności zachowane. `src/layouts/MethodLayout.astro`: usunięto globalny import skryptu certyfikatów – nie jest potrzebny na podstronach bez dialogu. Dodając kolejny podgląd, importuj i wstaw `<CertificateDialog />` w danej podstronie.
- Nagłówek sprawdzony: logo ma `fetchpriority="high"`, preload w `SeoHead.astro`, brak `loading="lazy"` i brak animacji ukrywającej logo. Bez zmian. Raport nie pozwala ustalić całego opóźnienia LCP.
- FAQ, pozostałe skrypty wspólne, sposób ładowania CSS i SEO pozostawiono bez zmian. Skrypty mapy, animacji kafelków, galerii i opinii były już ograniczone do strony głównej. Skrypt FAQ jest współdzielony, a jego oszczędność jest niewielka; nie ryzykowano opóźnienia obsługi kliknięć.

## Testy wykonane

- `npm run check:structure`: 107 plików, 233 importy, 10 sekcji.
- `npm run prebuild`: poradnik, SEO, analityka, linki – OK (1396 lokalnych adresów, 424 kotwice).
- Kompilacja SCSS w Sass – OK.
- Test wycinków HTML/CSS w Chromium: strzałki zachowały wymiary przy szerokościach 390, 768, 1440 px. Responsywne obrazy testowane z lokalnymi danymi Blob: na ekranie 1x wybrano mniejszy AVIF, przy DPR 2 pełny AVIF; wymiary mapy zachowane. Test dialogu z istniejącym JS: otwarcie, podpis, zamknięcie i powrót fokusu – OK.
- Pełny build i Lighthouse całej strony nie zostały zweryfikowane w środowisku roboczym: dostępna jest starsza instalacja Astro 7.0.6 z zależnościami dla Windows, bez natywnego modułu Rolldown dla Linuksa. Paczka została opracowana na bazie poprzedniego ZIP-a, nie na podstawie aktualnego lokalnego folderu użytkownika. Nie gwarantuje określonej zmiany punktacji.

## Po instalacji

W terminalu (po zatrzymaniu działającego serwera `Ctrl+C`):

```powershell
npm run check:structure
npm run build
npm run preview
```

Sprawdź w przeglądarce mapę ciała, karuzelę, otwieranie certyfikatów na O mnie i metodach. Powtórz Lighthouse bez rozszerzeń. Nie trzeba instalować dodatkowych pakietów.
