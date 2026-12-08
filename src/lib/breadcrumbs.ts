import { siteUrl } from './siteIdentity.ts';

export type BreadcrumbItem = { name: string; item: string };

// Nazwy skrócone do okruszków; pełny H1 i meta title pozostają indywidualne.
const methodNames: Record<string, string> = {
  'pdtr-wroclaw': 'P-DTR',
  'neuroseminars-wroclaw': 'NeuroSeminars',
  'dns-wroclaw': 'DNS',
  'pnf-wroclaw': 'PNF',
  'terapia-manualna-wroclaw': 'Terapia manualna',
  'mtg-wroclaw': 'Masaż tkanek głębokich',
  'terapia-miesniowo-powieziowa-wroclaw': 'Terapia mięśniowo-powięziowa',
  'masaz-wroclaw': 'Masaż leczniczy',
  'trening-rehabilitacyjny-wroclaw': 'Trening rehabilitacyjny',
};

/** Te same dane do widocznej nawigacji i BreadcrumbList JSON-LD. */
export function getBreadcrumbItems(pathname: string, title: string): BreadcrumbItem[] {
  const path = pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}/`;
  const items: BreadcrumbItem[] = [{ name: 'Strona główna', item: `${siteUrl}/` }];
  if (path === '/') return items;

  // Dodajemy pośredni okruszek tylko dla istniejącej strony kategorii.
  // /#metody i /#dolegliwosci to sekcje strony głównej, nie odrębne strony.
  if (path.startsWith('/poradnik/') && path !== '/poradnik/') {
    items.push({ name: 'Poradnik', item: `${siteUrl}/poradnik/` });
  }
  const segments = path.split('/').filter(Boolean);
  const name = segments[0] === 'metody'
    ? (methodNames[segments[1]] ?? title.split('|')[0].trim())
    : path === '/poradnik/' ? 'Poradnik' : title.split('|')[0].trim();
  items.push({ name, item: siteUrl + path });
  return items;
}
