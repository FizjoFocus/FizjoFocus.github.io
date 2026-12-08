/**
 * Mapa powiązań tematycznych (również dla zaplanowanych artykułów).
 * Sam wpis tutaj NIE publikuje artykułu. Publikację określa poradnikPosts
 * w poradnik.ts (data i approved) oraz odpowiadający mu plik artykułu.
 * Kolejność slugs w pages oznacza priorytet na danej podstronie.
 */
import type { PoradnikPost } from './poradnik';

const pain = 'dlaczego-bol-wraca-mimo-cwiczen-i-masazu';
const pdtr = 'pdtr-co-to-jest-i-czy-dziala';
const neuro = 'neurologia-funkcjonalna-co-to-jest';
const home = 'fizjoterapia-w-domu-jak-wyglada-wizyta';
const nfz = 'fizjoterapeuta-prywatnie-czy-nfz-wroclaw';
const prep = 'jak-przygotowac-sie-do-fizjoterapeuty';
const dizziness = 'zawroty-glowy-od-kregoslupa-szyjnego';
const sciatica = 'rwa-kulszowa-co-robic-w-pierwszych-dniach';
const dns = 'metoda-dns-dla-kogo-sa-cwiczenia';
const visits = 'ile-wizyt-u-fizjoterapeuty';

export const pageArticleRelations: Record<string, readonly string[]> = {
  '/': [prep], // sekcja pod FAQ na stronie głównej
  '/metody/pdtr-wroclaw/': [pdtr, neuro, pain],
  '/metody/neuroseminars-wroclaw/': [neuro, pdtr, dizziness],
  '/metody/dns-wroclaw/': [dns, pain],
  '/metody/pnf-wroclaw/': [pain],
  '/metody/mtg-wroclaw/': [pain],
  '/metody/masaz-wroclaw/': [pain],
  '/metody/terapia-manualna-wroclaw/': [pain, dizziness, sciatica],
  '/metody/terapia-miesniowo-powieziowa-wroclaw/': [pain],
  '/metody/trening-rehabilitacyjny-wroclaw/': [dns, pain, visits],
  '/terapie/fizjoterapia-wroclaw/': [pain, prep, visits, nfz],
  '/terapie/rehabilitacja-wroclaw/': [visits, pain, nfz, home],
  '/terapie/kinezyterapia-wroclaw/': [dns, pain, visits],
  '/terapie/trening-medyczny-wroclaw/': [pain, dns, visits],
  '/dolegliwosci/rehabilitacja-kregoslupa-wroclaw/': [sciatica, pain, dns],
  '/dolegliwosci/rwa-kulszowa-wroclaw/': [sciatica],
  '/dolegliwosci/dyskopatia-ledzwiowa-wroclaw/': [sciatica],
  '/dolegliwosci/rehabilitacja-glowy-i-karku-wroclaw/': [dizziness, pain],
  '/dolegliwosci/zawroty-glowy-a-kregoslup-szyjny-wroclaw/': [dizziness],
  '/dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw/': [pain],
  '/dolegliwosci/lokiec-tenisisty-wroclaw/': [pain],
  '/dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw/': [pain, dns],
  '/dolegliwosci/rehabilitacja-kolana-wroclaw/': [visits, pain],
  '/dolegliwosci/rehabilitacja-po-rekonstrukcji-acl-wroclaw/': [visits],
  '/dolegliwosci/rehabilitacja-reki-wroclaw/': [visits],
  '/dolegliwosci/rehabilitacja-stopy-i-podudzia-wroclaw/': [visits],
  '/dolegliwosci/skrecenie-stawu-skokowego-wroclaw/': [visits],
  '/wizyty-domowe-wroclaw/': [home, prep, visits],
  '/cennik/': [visits, prep, nfz, home],
  '/okolice/biskupin-sepolno-dabie-wroclaw/': [home, prep],
  '/okolice/kielczow-wilczyce/': [home, prep],
  '/okolice/psie-pole-zakrzow-wroclaw/': [home, prep],
};

// Każda para jest dwukierunkowa: wystarczy wpisać ją raz.
export const articlePairs: ReadonlyArray<readonly [string, string]> = [
  [pdtr, neuro], [pdtr, pain], [neuro, dizziness], [neuro, pain],
  [pain, dns], [pain, visits], [pain, sciatica], [dns, sciatica],
  [home, prep], [home, visits], [home, nfz], [nfz, prep], [nfz, visits],
  [prep, visits],
];

export function normalizeArticlePath(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

/** Zwraca wyłącznie powiązania istniejące w rejestrze publikacji. */
export function getRelatedArticles(pathname: string, posts: readonly PoradnikPost[]): PoradnikPost[] {
  const path = normalizeArticlePath(pathname);
  const bySlug = new Map(posts.map(post => [post.slug, post]));
  const currentSlug = /^\/poradnik\/([^/]+)\/$/.exec(path)?.[1];
  let slugs: readonly string[];
  if (currentSlug && bySlug.has(currentSlug)) {
    slugs = articlePairs.flatMap(([a, b]) => a === currentSlug ? [b] : b === currentSlug ? [a] : []);
  } else {
    slugs = pageArticleRelations[path] ?? [];
  }
  return [...new Set(slugs)]
    .filter(slug => slug !== currentSlug)
    .flatMap(slug => {
      const post = bySlug.get(slug);
      return post ? [post] : [];
    });
}
