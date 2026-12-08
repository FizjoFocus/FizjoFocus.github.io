# Poradnik – edycja i publikacja

## Gdzie jest tekst?

Wszystkie 10 artykułów (2 opublikowane i 8 zaplanowanych) znajdziesz teraz w `src/articles/poradnik/`. Edytuj HTML w odpowiadającym im pliku `.astro`. Tytuły, daty publikacji, kategorie, krótkie opisy i zajawki znajdują się w `src/data/poradnik.ts`.

W `src/pages/poradnik/` pozostały jedynie strona listy artykułów (`index.astro`), mechanizm tworzenia przyszłych tras (`[slug].astro`), dwa krótkie pliki tras wcześniej opublikowanych artykułów (nie zawierają ich treści) i folder przypadków. Nie przenoś tu nowych tekstów. Te dwa krótkie pliki zachowują dotychczasowe adresy i obsługę sitemap.

## Jak dodać artykuł na przyszłość?

1. Skopiuj podobny artykuł z `src/articles/poradnik/`. Nazwij nowy plik np. `bol-kolana-po-bieganiu.astro` (bez spacji, małe litery i myślniki).
2. Zmień treść, nagłówki, odnośniki, źródła, unikalne identyfikatory sekcji (`id`) i spis treści. Zachowaj importy i sposób pobierania `post` z rejestru.
3. W `src/data/poradnik.ts` skopiuj wpis z końca tablicy `allPoradnikPosts`. Nadaj mu dokładnie taki `slug`, jak nazwa pliku bez `.astro`. Uzupełnij pola:

```ts
{
  slug: 'bol-kolana-po-bieganiu',
  title: 'Ból kolana po bieganiu | Fizjo Focus',
  heading: 'Ból kolana po bieganiu',
  description: 'Krótki opis dla wyszukiwarki.',
  excerpt: 'Krótka zajawka widoczna na liście artykułów.',
  category: 'Objawy i\u00A0bezpieczeństwo',
  published: '2027-09-01',
  updated: '2027-09-01',
  minutes: 4,
  scheduled: true,
  approved: false
}
```

4. Upewnij się, że między wpisami w tablicy jest przecinek. `minutes` jest wartością awaryjną – czas czytania jest liczony automatycznie na podstawie treści.
5. `approved: false` pozwala oglądać szkic w trybie deweloperskim bez publikowania go na stronie produkcyjnej. Zmień na `true` dopiero po zaakceptowaniu tekstu. To techniczna zgoda na publikację, nie potwierdzenie przeglądu medycznego.
6. Uruchom `npm run dev`, sprawdź artykuł. Potem `npm run build`, sprawdź `npm run preview` i listę artykułów. GitHub Action na gałęzi `astro` ma także harmonogram codziennego budowania; data jest liczona w strefie Europe/Warsaw. Publikacja następuje przy udanym buildzie po spełnieniu warunku daty i zgody. Nie wymaga ręcznego przenoszenia plików.

Jeśli artykuł ma się pojawić od razu, ustaw właściwą (dzisiejszą lub wcześniejszą) datę i `approved: true`, pozostawiając `scheduled: true`. Wtedy wejdzie do kolejnego udanego buildu.

## Powiązane odnośniki

Nowy artykuł możesz powiązać z innymi w `src/data/relatedArticles.ts`. Linki do artykułów zaplanowanych, które jeszcze nie są dostępne, powinny być warunkowe lub pochodzić z automatycznej sekcji powiązanych materiałów – inaczej w produkcji pojawi się niedziałający link.

Przykład istniejącego mechanizmu (jeśli w pliku jest już import `getPoradnikPost`):

```astro
{getPoradnikPost('/poradnik/bol-kolana-po-bieganiu/') && <a href="/poradnik/bol-kolana-po-bieganiu/">Ból kolana po bieganiu</a>}
```

Nie zmieniaj `slug` opublikowanego artykułu bez zaplanowania przekierowania. Data `updated` powinna oznaczać rzeczywistą aktualizację, a nie samo przeniesienie pliku.
