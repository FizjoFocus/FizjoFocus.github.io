# Fizjo Focus – instrukcja obsługi strony

To jest kod źródłowy strony www.fizjofocus.com (Astro). Zwykłe teksty edytujesz w plikach `.astro`, podobnie jak w HTML. Nie musisz znać TypeScriptu.

## 1. Pierwsze uruchomienie (Windows + VS Code)

1. Rozpakuj ZIP do osobnego folderu. Otwórz w VS Code **folder, w którym jest `package.json`** (File → Open Folder).
2. Zainstaluj Node.js 22.12 lub nowszą wersję z linii 22 LTS (takiej używa GitHub Actions). Zainstaluj rozszerzenie **Astro** w VS Code, jeśli jeszcze go nie masz.
3. Otwórz terminal: Terminal → New Terminal. Wpisz kolejno:

   ```powershell
   node -v
   npm ci
   npm run dev
   ```

   `npm ci` pobiera biblioteki zgodnie z `package-lock.json`. Robisz to po rozpakowaniu oraz gdy zmienią się zależności. Nie edytuj `node_modules`.
4. Otwórz adres podany w terminalu, zwykle `http://localhost:4321/`. Po zapisaniu pliku (`Ctrl+S`) strona zwykle odświeży się sama. `Ctrl+C` zatrzymuje serwer.
5. Jeśli pojawia się „astro is not recognized”, sprawdź, czy terminal jest w folderze projektu, czy instalacja `npm ci` zakończyła się poprawnie i uruchamiaj `npm run dev`, nie samo `astro dev`. Jeżeli zmieniasz nazwę pliku lub konfigurację, czasem warto zrestartować serwer.

## 2. Gdzie mam szukać konkretnego tekstu?

W VS Code: `Ctrl+P` – wpisz nazwę pliku. `Ctrl+Shift+F` – szukaj tekstu we wszystkich plikach projektu. W VS Code otwórz folder główny projektu, nie folder `src`.

| Co chcę zmienić? | Plik lub folder |
|---|---|
| Kolejność sekcji na stronie głównej | `src/pages/index.astro` |
| Pierwszy ekran z logo i hasłem | `src/components/Header.astro` |
| Menu (komputer, tablet i telefon) | `src/components/Navigation.astro` |
| Stopka wszystkich stron | `src/components/Footer.astro` |
| Kontakt, dojazd, mapa – strona główna | `src/sections/home/Kontakt.astro` |
| Dolegliwości i mapa ciała – strona główna | `src/sections/home/Dolegliwosci.astro` |
| Kafelki metod – strona główna | `src/sections/home/MetodyPracy.astro` |
| Kafelki powiązanych metod na podstronach | `src/data/relatedPages.ts` |
| Zakres terapii – strona główna | `src/sections/home/ZakresTerapii.astro` |
| Krótki opis O mnie | `src/sections/home/OMnie.astro` |
| Pełny opis O mnie | `src/pages/o-mnie.astro` |
| Opinie | `src/sections/home/Opinie.astro` |
| Kursy na stronie głównej | `src/sections/home/Kursy.astro` |
| FAQ na stronie głównej | `src/sections/home/FAQ.astro` |
| Cennik na stronie głównej | `src/sections/home/Cennik.astro` |
| Podstrona cennika | `src/pages/cennik.astro` |
| Kwoty, telefon i e-mail | `src/lib/siteIdentity.ts` |
| Podstrony metod | `src/pages/metody/` |
| Podstrony dolegliwości | `src/pages/dolegliwosci/` |
| Zakres terapii – podstrony | `src/pages/terapie/` |
| Wizyty domowe | `src/pages/wizyty-domowe-wroclaw.astro` |
| Lokalne podstrony | `src/pages/okolice/` |
| Rezerwacja online | `src/pages/umow-wizyte.astro` oraz `src/components/CalBooking.astro` |
| Artykuły poradnika – wszystkie | `src/articles/poradnik/` |
| Daty publikacji i opisy artykułów | `src/data/poradnik.ts` |
| Sekcja najnowszych artykułów | `src/sections/home/Poradnik.astro` |
| Powiązane artykuły | `src/data/relatedArticles.ts` |
| Zdjęcia, certyfikaty | `public/img/` |
| Kolory bazowe i czcionka | `src/styles/base/_variables.scss` |
| Przyciski, menu, style sekcji | Zobacz [mapę stylów](docs/STRUKTURA.md#style-css-i-scss) |

## 3. Zwykły tekst – HTML w Astro

Plik `.astro` składa się zazwyczaj z dwóch części. Na początku między `---` znajdują się importy i konfiguracja. Poniżej jest HTML. Edytując tekst, nie musisz zmieniać importów.

```astro
---
import Layout from '../layouts/MethodLayout.astro';
---
<Layout title="Tytuł strony" description="Krótki opis dla wyszukiwarki">
  <h1 class="ff-page-title">Nagłówek główny</h1>
  <p>To jest akapit z&nbsp;niełamliwą spacją.</p>
  <p><strong>Pogrubiony tekst</strong> i <a href="/cennik/">cennik</a>.</p>
</Layout>
```

- `<p>…</p>` – akapit; `<h2>…</h2>` – nagłówek sekcji; `<h3>…</h3>` – podsekcja.
- `<strong>…</strong>` – pogrubienie; `<em>…</em>` – kursywa.
- `&nbsp;` – niełamliwa spacja, np. `w&nbsp;gabinecie`, `i&nbsp;terapia`. Wstawiaj ją w zwykłym HTML, nie w importach.
- `<a href="/cennik/">Zobacz cennik</a>` – odnośnik wewnętrzny. Zachowuj końcowy ukośnik w adresach podstron.
- `<!-- komentarz -->` – komentarz niewidoczny dla użytkownika strony.
- `class="…"` łączy element ze stylem, `id="…"` z kotwicą lub skryptem. Nie zmieniaj ich bez powodu.

Przykład: aby zmienić tekst na stronie P-DTR, otwórz `src/pages/metody/pdtr-wroclaw.astro`. Tekst jest w tym pliku. Zostaw importy, `schema` i klasy; zmień zwykłe akapity.

Jeżeli edytujesz napis w pliku `.ts` (np. metadane poradnika), `&nbsp;` nie jest tam zwykłym HTML. Użyj `\u00A0` wewnątrz cudzysłowu. W HTML generowanym przez Astro `&nbsp;` działa normalnie.

## 4. Jak zmienić cenę lub numer telefonu?

Otwórz `src/lib/siteIdentity.ts`. W części **CENNIK**:

```ts
export const officeVisitPrice = 200;
export const travelPrice = 50;
export const homeVisitPrice = officeVisitPrice + travelPrice;
export const householdVisitPrice = officeVisitPrice;
```

Zmień pierwsze dwie kwoty. Cena domowa i cena kolejnego domownika wynikają z nich automatycznie. Cenniki, teksty ofertowe, przykłady kosztów w poradniku, metadane z cenami i dane strukturalne pobierają te wartości. W pliku `.astro` możesz zobaczyć np. `{officeVisitPrice}&nbsp;zł` – to wstawia liczbę ze wspólnej konfiguracji.

Telefon zapisany jest w dwóch formach w tym samym pliku: `businessPhone` (do odnośników `tel:`) i `businessPhoneDisplay` (do wyświetlenia). Zmień obie. E-mail zmień w `businessEmail`.

**Pamiętaj:** po zmianie ceny, telefonu, adresu lub godzin sprawdź również `public/llms.txt` (statyczny plik informacyjny), teksty dotyczące adresu/godzin oraz zewnętrzne profile, cennik w Cal.com i grafiki z tekstem. Adresy Google Maps i godziny przyjęć nie zostały automatycznie zunifikowane – opisują też konkretne miejsca i kontekst wizyty.

## 5. Zmiana wyglądu

Otwórz `docs/STRUKTURA.md` → mapa stylów. SCSS to CSS z dodatkowymi możliwościami, np. zmiennymi kolorów i zagnieżdżaniem selektorów.

W przeglądarce kliknij prawym przyciskiem element → Zbadaj (Inspect). Odczytaj klasę, np. `ff-button` lub `methods-item`, a potem w VS Code wyszukaj ją przez `Ctrl+Shift+F`. W zakładce Styles przeglądarki zobaczysz, która reguła aktualnie wygrywa. `@media` oznacza reguły dla określonej szerokości ekranu. Nie przestawiaj importów w `global.scss` i `main.scss`: ich kolejność zachowuje dotychczasowe nadpisania.

## 6. Nowa podstrona lub artykuł

Zwykła strona: skopiuj podobny plik `.astro` z `src/pages/`, nadaj mu nową nazwę, zmień tytuł, opis, H1, treść, unikalne `id` i ewentualne dane schema. Nazwa pliku odpowiada adresowi: `src/pages/przyklad.astro` → `/przyklad/`. Sprawdź linkowanie, SEO i powiązania.

Poradnik: przeczytaj [instrukcję dodawania artykułów](docs/PORADNIK.md). Wszystkie teksty, również opublikowane, są w jednym folderze, a data i dopuszczenie do publikacji w rejestrze.

## 7. Sprawdzenie i wysłanie na serwer

Zatrzymaj podgląd (`Ctrl+C`) i wykonaj:

```powershell
npm run prebuild
npm run check:structure
npm run build
npm run preview
```

`build` automatycznie uruchamia prebuild oraz testy gotowego HTML i harmonogramu. `preview` pokazuje gotową wersję produkcyjną. Sprawdź m.in. telefon i desktop, nawigację, FAQ, galerię, mapę, rezerwację, ceny i linki. Podgląd deweloperski może pokazywać przyszłe artykuły, ale wersja produkcyjna ma je ukrywać do daty publikacji.

**Ważne przy wdrażaniu tej reorganizacji:** najpierw zrób kopię obecnego projektu i zachowaj jego `.git`. Nie nadpisuj starych folderów bez usunięcia przeniesionych plików (dwa pliki trasy lub stary plik stylu mogą powodować błędy). Najbezpieczniej pracować w osobnej gałęzi testowej istniejącego repozytorium i zastąpić wersjonowane źródła nowymi, zachowując ewentualne lokalne pliki `.env`. ZIP nie zawiera historii Git.

Na właściwej gałęzi `astro` (po weryfikacji):

```powershell
git branch --show-current
git status
git add -A
git diff --cached --stat
git commit -m "Uporządkowanie projektu Astro"
git push origin astro
```

Istniejąca GitHub Action buduje stronę i publikuje `dist` w `public` gałęzi `main`. Nie wysyłaj ręcznie `node_modules`, `.astro` ani `dist`; są odtwarzalne. Nie zmieniałem konfiguracji CI/CD, hostingu ani adresów podstron.

## 8. Dodatkowe dokumenty

- [Mapa folderów i stylów](docs/STRUKTURA.md)
- [Dodawanie i planowanie artykułów](docs/PORADNIK.md)
- [Raport zmian oraz weryfikacja](docs/RAPORT-ZMIAN.md)
- [Szablon opisu przypadku łokcia](docs/SZABLON-opis-przypadku-lokiec.txt)
