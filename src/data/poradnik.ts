import { articleWordCount, estimateReadingMinutes } from './readingTime.ts';

/**
 * Rejestr wszystkich artykułów (również zaplanowanych).
 * Nowe teksty umieszczaj w src/articles/poradnik, nie w src/pages.
 * approved to przełącznik publikacji, nie potwierdzenie przeglądu medycznego.
 */
export type PoradnikPost = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  excerpt: string;
  category: string;
  published: string;
  updated: string;
  /** Opcjonalna wartość awaryjna dla testów poza Astro. Na stronie liczona automatycznie. */
  minutes?: number;
  scheduled?: boolean;
  approved?: boolean;
};

export const allPoradnikPosts: PoradnikPost[] = [
  {
    slug: 'dlaczego-bol-wraca-mimo-cwiczen-i-masazu',
    title: 'Dlaczego ból wraca mimo ćwiczeń i\u00A0masażu? | Fizjo Focus',
    heading: 'Dlaczego ból wraca mimo ćwiczeń i\u00A0masażu?',
    description: 'Ból lub napięcie powracają mimo ćwiczeń, masaży i\u00A0wcześniejszej rehabilitacji? Poznaj możliwe przyczyny, objawy alarmowe i\u00A0sposób ponownej oceny problemu.',
    excerpt: 'Poprawa trwa kilka dni, a\u00A0potem wszystko wraca? Przyjrzyj się obciążeniu, doborowi ćwiczeń, regeneracji oraz temu, czego nie udało się ustalić podczas poprzedniej terapii.',
    category: 'Ból przewlekły i\u00A0nawracający',
    published: '2026-11-19',
    updated: '2026-11-19',
    minutes: 8
  },
  {
    slug: 'pdtr-co-to-jest-i-czy-dziala',
    title: 'P-DTR – co to jest i\u00A0czy działa? Badania i\u00A0przebieg wizyty | Fizjo\u00A0Focus',
    heading: 'P-DTR – co to jest i\u00A0czy działa?',
    description: 'Na czym polega P-DTR i\u00A0czy metoda działa? Sprawdź przebieg wizyty, badanie porównawcze z\u00A02025 roku, ograniczenia dowodów i\u00A0zasady bezpieczeństwa.',
    excerpt: 'Czym różni się opis metody od dowodu skuteczności? Wyjaśniam P-DTR, przebieg badania oraz wyniki i\u00A0ograniczenia najnowszych publikacji.',
    category: 'Metody i\u00A0badania naukowe',
    published: '2026-11-19',
    updated: '2026-11-19',
    minutes: 10
  },
  {
    "slug": "neurologia-funkcjonalna-co-to-jest",
    "title": "Neurologia funkcjonalna – co to jest i\u00A0czym różni się od klasycznej fizjoterapii? | Fizjo\u00A0Focus",
    "heading": "Neurologia funkcjonalna – co to jest i\u00A0czym różni się od klasycznej fizjoterapii?",
    "description": "Na czym polega neurologia funkcjonalna w\u00A0fizjoterapii? Poznaj przebieg badania, przykłady pracy z\u00A0ruchem i\u00A0równowagą oraz ograniczenia dowodów.",
    "excerpt": "Czy układ nerwowy ma znaczenie w\u00A0rehabilitacji bólu i\u00A0ruchu? Wyjaśniam, czym jest podejście NeuroSeminars i\u00A0czym różni się od standardowego badania.",
    "category": "Metody i\u00A0badania naukowe",
    "published": "2027-01-01",
    "updated": "2027-01-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "rwa-kulszowa-co-robic-w-pierwszych-dniach",
    "title": "Rwa kulszowa – co robić w\u00A0pierwszych dniach? | Fizjo\u00A0Focus",
    "heading": "Rwa kulszowa – co robić w\u00A0pierwszych dniach?",
    "description": "Co robić przy podejrzeniu rwy kulszowej? Sprawdź objawy alarmowe, bezpieczne modyfikacje aktywności, odpoczynek i\u00A0wskazania do konsultacji.",
    "excerpt": "Ból promieniuje z\u00A0pośladka do nogi? Dowiedz się, kiedy trzeba pilnie szukać pomocy i\u00A0jak rozsądnie organizować pierwsze dni z\u00A0dolegliwościami.",
    "category": "Objawy i\u00A0bezpieczeństwo",
    "published": "2027-02-01",
    "updated": "2027-02-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "jak-przygotowac-sie-do-fizjoterapeuty",
    "title": "Jak przygotować się do pierwszej wizyty u\u00A0fizjoterapeuty? | Fizjo\u00A0Focus",
    "heading": "Jak przygotować się do pierwszej wizyty u\u00A0fizjoterapeuty?",
    "description": "Co zabrać na pierwszą wizytę u\u00A0fizjoterapeuty, jak się ubrać, czy potrzebne jest skierowanie i\u00A0jakie pytania warto zadać podczas badania?",
    "excerpt": "Pierwsza konsultacja bez stresu: dokumenty, strój, opis dolegliwości, pytania o\u00A0plan rehabilitacji i\u00A0cele, które warto ustalić.",
    "category": "Wizyty i\u00A0rehabilitacja",
    "published": "2027-03-01",
    "updated": "2027-03-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "zawroty-glowy-od-kregoslupa-szyjnego",
    "title": "Zawroty głowy od kręgosłupa szyjnego – kiedy fizjoterapeuta, a\u00A0kiedy lekarz? | Fizjo\u00A0Focus",
    "heading": "Zawroty głowy od kręgosłupa szyjnego – kiedy fizjoterapeuta, a\u00A0kiedy lekarz?",
    "description": "Zawroty głowy i\u00A0ból szyi nie zawsze mają wspólną przyczynę. Dowiedz się, kiedy potrzebna jest pilna diagnostyka, a\u00A0kiedy rehabilitacja.",
    "excerpt": "Kręci Ci się w\u00A0głowie podczas obracania szyi? Poznaj różnice między wybranymi przyczynami zawrotów, objawy alarmowe i\u00A0rolę fizjoterapii.",
    "category": "Objawy i\u00A0bezpieczeństwo",
    "published": "2027-04-01",
    "updated": "2027-04-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "metoda-dns-dla-kogo-sa-cwiczenia",
    "title": "Metoda DNS – dla kogo są ćwiczenia według Kolářa? | Fizjo\u00A0Focus",
    "heading": "Metoda DNS – dla kogo są ćwiczenia według Kolářa?",
    "description": "Na czym polega Dynamic Neuromuscular Stabilization? Dowiedz się, jak wyglądają ćwiczenia DNS, dla kogo mogą być odpowiednie i\u00A0jakie są ograniczenia badań.",
    "excerpt": "DNS to nie tylko ćwiczenia na brzuch ani nauka oddychania. Poznaj cele metody, przykładowy przebieg zajęć i\u00A0sposób oceny postępów.",
    "category": "Metody i\u00A0badania naukowe",
    "published": "2027-05-01",
    "updated": "2027-05-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "fizjoterapia-w-domu-jak-wyglada-wizyta",
    "title": "Fizjoterapia w\u00A0domu – jak wygląda wizyta, co przygotować i\u00A0ile kosztuje? | Fizjo\u00A0Focus",
    "heading": "Fizjoterapia w\u00A0domu – jak wygląda wizyta, co przygotować i\u00A0ile kosztuje?",
    "description": "Praktyczny poradnik przed domową wizytą fizjoterapeuty we Wrocławiu: przygotowanie mieszkania, dokumenty, rehabilitacja po operacji i\u00A0koszt dojazdu.",
    "excerpt": "Jak przygotować mieszkanie, dokumentację i\u00A0miejsce do ćwiczeń? Sprawdź, co warto ustalić przed wizytą domową i\u00A0jak wykorzystać czas spotkania.",
    "category": "Wizyty i\u00A0rehabilitacja",
    "published": "2027-06-01",
    "updated": "2027-06-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "ile-wizyt-u-fizjoterapeuty",
    "title": "Ile wizyt u\u00A0fizjoterapeuty potrzeba i\u00A0od czego to zależy? | Fizjo\u00A0Focus",
    "heading": "Ile wizyt u\u00A0fizjoterapeuty potrzeba i\u00A0od czego to zależy?",
    "description": "Ile razy trzeba iść do fizjoterapeuty? Dowiedz się, jak ustalić liczbę wizyt, mierzyć postępy i\u00A0rozpoznać potrzebę zmiany planu rehabilitacji.",
    "excerpt": "Jedna konsultacja czy regularna rehabilitacja? Wyjaśniam, dlaczego liczba spotkań zależy od celu, stanu zdrowia i\u00A0reakcji na samodzielną pracę.",
    "category": "Wizyty i\u00A0rehabilitacja",
    "published": "2027-07-01",
    "updated": "2027-07-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  },
  {
    "slug": "fizjoterapeuta-prywatnie-czy-nfz-wroclaw",
    "title": "Fizjoterapeuta prywatnie czy na NFZ we Wrocławiu? | Fizjo\u00A0Focus",
    "heading": "Fizjoterapeuta prywatnie czy na NFZ we Wrocławiu?",
    "description": "Prywatna fizjoterapia czy rehabilitacja na NFZ we Wrocławiu? Porównaj skierowania, koszty, terminy i\u00A0sposób organizacji terapii.",
    "excerpt": "Kiedy warto zacząć od NFZ, a\u00A0kiedy rozważyć prywatną konsultację? Porównanie bez obiecywania szybszego powrotu do zdrowia i\u00A0bez zgadywania terminów.",
    "category": "Wizyty i\u00A0rehabilitacja",
    "published": "2027-08-01",
    "updated": "2027-08-01",
    "minutes": 4,
    "scheduled": true,
    "approved": true
  }
];

/** Data kalendarzowa w Polsce, niezależna od strefy serwera CI. */
export function publicationDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now);
  const part = (type: string) => parts.find(item => item.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

/** Podgląd pokazuje wszystkie wpisy, także wstrzymane. Produkcja filtruje datę i zgodę. */
export function getPublishedPosts(date = publicationDate(), preview = false): PoradnikPost[] {
  return allPoradnikPosts.filter(post => preview || (post.approved !== false && (!post.scheduled || post.approved === true) && post.published <= date));
}
export const poradnikPosts = getPublishedPosts(publicationDate(), import.meta.env?.DEV === true);

// Vite wczytuje źródła jako tekst, nie uruchamia komponentów. Node (testy poza Astro)
// nie posiada glob — w takim przypadku pozostawiamy metadane bez zmian.
let articleSources: Record<string, string> = {};
try {
  articleSources = import.meta.glob<string>('../articles/poradnik/*.astro', { eager: true, query: '?raw', import: 'default' });
} catch (error) {
  if (!(error instanceof TypeError)) throw error;
}
export function getReadingMinutes(post: PoradnikPost, source = articleSources[`../articles/poradnik/${post.slug}.astro`]): number {
  const words = source ? articleWordCount(source) : 0;
  return words ? estimateReadingMinutes(words) : (post.minutes ?? 1);
}
export function getLatestPosts(posts = poradnikPosts): PoradnikPost[] {
  return [...posts].sort((a, b) => b.published.localeCompare(a.published));
}
export function getPostCategories(posts = poradnikPosts): string[] {
  return [...new Set(posts.map(post => post.category.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pl'));
}
export function shouldShowCategoryFilters(posts = poradnikPosts): boolean {
  return posts.length >= 4 && getPostCategories(posts).length > 1;
}
export function getPoradnikPost(pathname: string): (PoradnikPost & { minutes: number }) | undefined {
  const slug = pathname.replace(/^\/poradnik\//, '').replace(/^\/+|\/+$/g, '');
  const post = poradnikPosts.find(post => post.slug === slug);
  return post ? { ...post, minutes: getReadingMinutes(post) } : undefined;
}
