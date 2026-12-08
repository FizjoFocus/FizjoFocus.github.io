# Mapa projektu

```text
satellite-star/
├── public/                 Pliki publiczne: zdjęcia, ikony, czcionki, analityka
├── src/
│   ├── pages/              Adresy URL i treści podstron
│   ├── sections/home/      Każda sekcja strony głównej osobno
│   ├── components/         Menu, stopka i wspólne elementy
│   ├── layouts/            Szablony HTML dla rodzajów stron
│   ├── articles/poradnik/  Wszystkie artykuły
│   ├── styles/             CSS i SCSS
│   │   ├── base/           Zmienne, reset, nagłówki, dostępność
│   │   ├── components/     Elementy wspólne
│   │   ├── home/           Sekcje głównej strony
│   │   └── pages/          Style podstron
│   ├── scripts/            Zachowania w przeglądarce
│   ├── data/               Metadane, powiązania, przypadki, publikacja
│   └── lib/                Dane firmy, generowanie SEO i nawigacja okruszkowa
├── scripts/                Testy projektu (nie są skryptami strony)
├── docs/                   Instrukcje
├── .github/workflows/      Automatyczna publikacja (nie zmieniona)
├── .vscode/                Zalecane rozszerzenia edytora
├── astro.config.mjs        Konfiguracja Astro i sitemap
├── package.json            Polecenia npm i zależności
├── package-lock.json       Dokładne wersje bibliotek (nie edytuj ręcznie)
└── README.md               Instrukcja główna
```

## Style CSS i SCSS

Pliki zaczynające się od `_` to części arkusza SCSS. Są wczytywane przez `@use` w plikach wejściowych. Możesz edytować ich treść. Nie musisz importować ich ponownie w plikach `.astro`.

`global.scss` zawiera kolejność wspólnych stylów. `main.scss` – kolejność stylów głównej strony. Pozostałe strony wczytują odpowiednie arkusze w `styles/pages/` i wspólne style. Zachowano oryginalną kolejność reguł – nie zmieniaj jej przypadkowo.

| Element | Pliki w `src/styles/` |
|---|---|
| Kolory bazowe, Roboto, wysokość menu | `base/_variables.scss` |
| Reset i czcionki | `base/_reset.scss` |
| Wspólny system nagłówków | `base/_headings.scss` |
| Odnośniki w treści | `base/_content-links.scss` |
| Justowanie i FAQ podstron | `base/_content-alignment.scss` |
| Dostępność, fokus, ograniczanie animacji | `base/_accessibility.scss` |
| Menu główne | `components/_navigation.scss`, `components/_navigation-responsive.scss`, `components/_responsive-shared.scss` |
| Stopka | `components/_footer.scss`, `_footer-links.scss`, `_footer-profiles.scss`, `_responsive-shared.scss` w tym samym folderze |
| Przyciski `.ff-button`, CTA | `components/_contact-cta-and-buttons.scss` (wariant strony głównej: `home/_final-adjustments.scss`) |
| Pasek kontaktu na telefonie | `components/_mobile-contact.scss`, `_floating-contact.scss` i `_contact-cta-and-buttons.scss` |
| Tabele cen | `components/price-table.css` |
| Wspólne style kafelków metod | `components/_method-cards.scss` |
| Kafelki powiązanych stron i artykułów | `components/_related-cards.scss` |
| Etapy wizyty | `components/_process-steps.scss` |
| Mapa i kalendarz wczytywane na żądanie | `components/_external-embeds.scss` |
| Baner zgody | `components/_cookie-banner.scss` |
| Nagłówek strony głównej | `home/_header.scss`, `home/_header-responsive.scss`, `home/_responsive.scss` |
| Mapa ciała | `home/_conditions.scss`, `home/_responsive.scss`, `home/_final-adjustments.scss` |
| Zakres terapii | `home/_scope-of-therapy.scss`, `home/_responsive.scss` |
| Metody pracy | `home/_methods.scss`, `home/_responsive.scss`, wspólne `components/_method-cards.scss` |
| O mnie na głównej | `home/_about.scss` |
| Kursy i galeria | `home/_courses.scss`, `home/_lightbox.scss`, `home/_responsive.scss` |
| Opinie | `home/_reviews.scss`, `home/_review-platforms.scss`, `home/_responsive.scss` |
| Cennik na głównej | `home/_prices.scss`, `home/_responsive.scss` |
| FAQ na głównej | `home/_faq.scss`, `home/_responsive.scss`, `base/_content-alignment.scss` |
| Kontakt i dojazd na głównej | `home/_contact.scss`, `home/_contact-responsive.scss`, `home/_route.scss`, `home/_responsive.scss` |
| Dolegliwości – podstrony | `pages/conditions.scss` |
| Metody – podstrony | `pages/methods.scss` |
| Zakres terapii – podstrony | `pages/therapies.scss` |
| Poradnik | `pages/poradnik.scss` |
| Okolice | `pages/local.scss` |
| O mnie – podstrona | `pages/_about.scss`, `pages/_simple-pages.scss` |
| Rezerwacja i strony informacyjne | `pages/_booking-and-text.scss`, `pages/_simple-pages.scss` |

Niektóre pliki `.astro` mają własny `<style>` na końcu. To lokalny styl tej podstrony lub komponentu, np. cennik, najnowsze artykuły. Pozostawiono go obok treści, aby nie zmieniać zasięgu stylów Astro.

## Skrypty strony

| Plik w `src/scripts/` | Funkcja |
|---|---|
| `navigation.js` | Hamburger, rozwijane menu, zamykanie, klawiatura |
| `site-ui.js` | Powrót do góry, pływający kontakt, tabele, rok w stopce |
| `conditions.js` | Interaktywna mapa ciała |
| `faq.js` | Rozwijanie pytań i odpowiedzi |
| `reviews.js` | Karuzela opinii |
| `gallery.js` | Galeria kursów strony głównej |
| `about-certificates.js` | Certyfikaty na podstronie O mnie |
| `methods.js` | Animacje kafelków metod |
| `scope-of-therapy.js` | Animacje kafelków zakresu terapii |

Google Maps i Cal.com mają własną logikę w `components/GoogleMapOnDemand.astro` i `components/CalBooking.astro`. Analityka pozostaje w `public/js/ff-analytics.js`.

## Zdjęcia i pliki publiczne

Ścieżka w HTML zaczyna się od `/img/`, nie od `/public/img/`.

| Gdzie w `public/` | Co tam jest |
|---|---|
| `img/LOGO_*.svg` | Logo w trzech wariantach |
| `img/hero-*.webp` | Zdjęcia nagłówka |
| `img/Zdjęcie_profilowe_*.webp` | Zdjęcie profilowe, różne warianty |
| `img/Kursy_w_WebP/` | Pełne certyfikaty |
| `img/Kursy_w_WebP_miniatury/` | Miniatury certyfikatów |
| `img/o-mnie/` | Zdjęcia gabinetu |
| `img/og/` | Grafiki dla udostępnień i SEO |
| `img/skeleton.avif`, `img/skeleton.webp` | Mapa ciała |
| `img/favicon-*.png`, `favicon.*` | Ikony przeglądarki |
| `icons/nav-icons/` | Ikony menu |
| `icons/methods-icons/` | Niebieskie ikony metod |
| `icons/aliments-icons/` | Zasób mapy ciała |
| `fonts/roboto_woff2/` | Roboto |

Dodaj nowe zdjęcie do właściwego folderu. Najlepiej używaj małych liter, myślników i bez polskich znaków w nazwie nowych plików (np. `gabinet-2027.webp`). Nie zmieniaj adresów istniejących plików: mogą być zapisane w indeksie Google lub na innych stronach. Zachowano także dwie identyczne wersje zdjęcia profilowego `big` i `medium`, bo obie są używane pod dotychczasowymi adresami.

Aby dodać certyfikat, przygotuj pełny WebP i miniaturę o tej samej nazwie w obu odpowiednich katalogach. Skopiuj istniejący wpis w `sections/home/Kursy.astro`. `src` wskazuje miniaturę, `data-full` pełny plik, `alt` – opis. Jeżeli certyfikat ma się pojawić także na podstronie O mnie lub metodzie, dodaj odpowiedni wpis w tej podstronie.

## Mechanizmy techniczne

- `layouts/HomeLayout.astro`, `MethodLayout.astro`, `ConditionLayout.astro`, `TherapyLayout.astro` – układ, importy stylów, stopka i sekcje automatyczne.
- `components/SeoHead.astro` i `lib/structuredData.ts` – SEO i JSON-LD.
- `lib/breadcrumbs.ts` i `components/Breadcrumbs.astro` – ścieżka nawigacji.
- `data/relatedPages.ts`, `data/conditionRelations.ts` – powiązania metod z dolegliwościami; HTML kafelków w `components/RelatedPages.astro`.
- `data/relatedArticles.ts` – linki między poradnikiem a podstronami.
- `data/articleMetadata.ts` – daty przeglądu i źródła medyczne.
- `data/patientCases.ts` – przypadki kliniczne, `pages/poradnik/przypadki/[slug].astro` – ich szablon. Nie dodawaj danych identyfikujących pacjentów.
- `scripts/check-*.mjs` – kontrole przed publikacją. Nie są treścią strony.
