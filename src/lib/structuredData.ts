import { isMedicalArticle, getMedicalArticleReviewDate } from '../data/articleMetadata.ts';
import { getPoradnikPost, poradnikPosts } from '../data/poradnik.ts';
import { getPublishedPatientCase } from '../data/patientCases.ts';
import { getBreadcrumbItems } from './breadcrumbs.ts';
import {
  siteUrl as base, businessId, personId, businessName, businessPhone,
  businessEmail, businessAddress, officeVisitPrice, homeVisitPrice,
} from './siteIdentity.ts';

const siteMap = 'https://www.google.com/maps/search/?api=1&query=Fizjo%20Focus%20Fizjoterapia%20-%20Pawe%C5%82%20Kozyra%2C%20Zygmunta%20Wr%C3%B3blewskiego%2025%2C%2051-627%20Wroc%C5%82aw%2C%20Polska&query_place_id=ChIJPRsCtzjpD0cRU27RyAVdQeg';

const siteBusiness = {
  '@type': ['MedicalBusiness', 'Physiotherapy'],
  '@id': businessId,
  name: businessName,
  url: base + '/',
  logo: base + '/img/LOGO_header.svg',
  image: base + '/img/og/og-image-2026.png',
  telephone: businessPhone,
  email: businessEmail,
  priceRange: `${officeVisitPrice}–${homeVisitPrice} PLN`,
  address: { '@type': 'PostalAddress', ...businessAddress },
  geo: { '@type': 'GeoCoordinates', latitude: 51.1039253, longitude: 17.0862946 },
  medicalSpecialty: 'https://schema.org/Physiotherapy',
  areaServed: ['Wrocław', 'Kiełczów', 'Wilczyce', 'Łany'],
  founder: { '@id': personId },
  hasMap: siteMap,
  sameAs: [
    'https://www.facebook.com/profile.php?id=100085838256435',
    'https://www.znanylekarz.pl/profil/pawel-kozyra',
    siteMap,
  ],
  // Brak openingHoursSpecification celowo – dni otwarcia nie są potwierdzone.
};

const person = {
  '@type': 'Person',
  '@id': personId,
  name: 'Paweł Kozyra',
  honorificPrefix: 'mgr',
  jobTitle: 'Fizjoterapeuta',
  url: base + '/o-mnie/',
  image: base + '/img/Zdjęcie_profilowe_big.webp',
  worksFor: { '@id': businessId },
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'PWZFz',
    name: 'Prawo wykonywania zawodu fizjoterapeuty',
    value: '66039',
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Akademia Wychowania Fizycznego we Wrocławiu' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'P-DTR Basic', recognizedBy: { '@type': 'Organization', name: 'Syntonic' } },
    { '@type': 'EducationalOccupationalCredential', name: 'P-DTR Intermediate', recognizedBy: { '@type': 'Organization', name: 'Syntonic' } },
    { '@type': 'EducationalOccupationalCredential', name: 'P-DTR Advanced', recognizedBy: { '@type': 'Organization', name: 'Syntonic' } },
    { '@type': 'EducationalOccupationalCredential', name: 'DNS A – Dynamic Neuromuscular Stabilization' },
    { '@type': 'EducationalOccupationalCredential', name: 'DNS B – Dynamic Neuromuscular Stabilization' },
    { '@type': 'EducationalOccupationalCredential', name: 'PNF – kurs podstawowy', recognizedBy: { '@type': 'Organization', name: 'Reha Plus' } },
  ],
  knowsAbout: ['P-DTR', 'NeuroSeminars', 'DNS', 'PNF', 'masaż tkanek głębokich', 'terapia manualna', 'terapia mięśniowo-powięziowa'],
  sameAs: [
    'https://www.znanylekarz.pl/profil/pawel-kozyra',
    'https://dctm.com.pl/terapia-manulna-wroclaw/pawel-kozyra/',
  ],
};

export function makeStructuredData(pathname: string, title: string, original?: string, description?: string): string {
  const path = pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}/`;
  const pageUrl = base + path;
  let prior: any;
  if (original) {
    try { prior = JSON.parse(original); }
    catch (e) { console.warn('Invalid legacy JSON-LD for', pathname, e); }
  }
  const nodes: any[] = [];
  // Każdy graf samodzielnie definiuje identyfikatory, których używa.
  nodes.push(siteBusiness, person, {
    '@type': 'WebSite', '@id': base + '/#website', url: base + '/',
    name: 'Fizjo Focus', inLanguage: 'pl-PL', publisher: { '@id': businessId },
  });

  const items = getBreadcrumbItems(path, title);
  if (path !== '/') {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': pageUrl + '#breadcrumb',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem', position: index + 1, name: item.name, item: item.item,
      })),
    });
  }
  const priorNodes = Array.isArray(prior?.['@graph']) ? prior['@graph'] : [];
  const therapies = priorNodes.filter((node: any) => node?.['@type'] === 'Service' || node?.['@type'] === 'MedicalTherapy')
    .map((node: any, index: number) => ({ ...node, '@id': node['@id'] || pageUrl + '#service-' + (index + 1), provider: { '@id': businessId } }));

  if (!therapies.length && (path.startsWith('/terapie/') || path === '/wizyty-domowe-wroclaw/')) {
    const home = path === '/wizyty-domowe-wroclaw/';
    therapies.push({
      '@type': 'Service', '@id': pageUrl + '#service', name: title.split('|')[0].trim(),
      serviceType: home ? 'Fizjoterapia z dojazdem do domu' : 'Fizjoterapia',
      ...(description ? { description } : {}), provider: { '@id': businessId },
      areaServed: home ? ['Wrocław', 'Kiełczów', 'Wilczyce', 'Łany'] : 'Wrocław',
      ...(home ? { offers: { '@type': 'Offer', price: homeVisitPrice, priceCurrency: 'PLN', url: base + '/cennik/' } } : {}),
    });
  }
  nodes.push({
    '@type': path === '/o-mnie/' ? 'ProfilePage' : path === '/poradnik/' ? 'CollectionPage' : 'WebPage', '@id': pageUrl + '#webpage',
    url: pageUrl, name: title, ...(description ? { description } : {}),
    inLanguage: 'pl-PL', isPartOf: { '@id': base + '/#website' },
    about: { '@id': businessId },
    ...(isMedicalArticle(path) || path.startsWith('/poradnik/') || path === '/polityka-redakcyjna/' ? { author: { '@id': personId } } : {}),
    publisher: { '@id': businessId },
    ...(path === '/o-mnie/' ? { mainEntity: { '@id': personId } } : {}),
    ...(path === '/poradnik/' ? { mainEntity: { '@id': pageUrl + '#blog' } } : {}),
    ...(therapies.length ? { mainEntity: { '@id': therapies[0]['@id'] } } : {}),
    ...(isMedicalArticle(path) ? { dateModified: getMedicalArticleReviewDate(path) } : {}),
    ...(path !== '/' ? { breadcrumb: { '@id': pageUrl + '#breadcrumb' } } : {}),
  });

  if (path === '/poradnik/') {
    nodes.push({
      '@type': 'Blog', '@id': pageUrl + '#blog', url: pageUrl,
      name: 'Poradnik Fizjo Focus',
      description: 'Artykuły edukacyjne o fizjoterapii, bólu i rehabilitacji',
      publisher: { '@id': businessId }, inLanguage: 'pl-PL',
      isPartOf: { '@id': base + '/#website' },
      blogPost: poradnikPosts.map(post => ({ '@id': base + '/poradnik/' + post.slug + '/#post' })),
    });
  }
  const post = path.startsWith('/poradnik/') && path !== '/poradnik/' ? getPoradnikPost(path) : undefined;
  if (post) {
    nodes.push({
      '@type': 'BlogPosting', '@id': pageUrl + '#post',
      url: pageUrl, headline: post.heading, description: post.description,
      datePublished: post.published, dateModified: post.updated,
      articleSection: post.category, inLanguage: 'pl-PL',
      isAccessibleForFree: true,
      author: { '@id': personId }, publisher: { '@id': businessId },
      mainEntityOfPage: { '@id': pageUrl + '#webpage' },
      isPartOf: { '@id': base + '/poradnik/#blog' },
      image: base + '/img/og/og-image-2026.png',
    });
    const page = nodes.find(node => node['@id'] === pageUrl + '#webpage');
    page.mainEntity = { '@id': pageUrl + '#post' };
  }
  const match = path.match(/^\/poradnik\/przypadki\/([a-z0-9-]+)\/$/);
  const patientCase = match ? getPublishedPatientCase(match[1]) : undefined;
  if (patientCase) {
    nodes.push({
      '@type': 'Article', '@id': pageUrl + '#artykul',
      headline: patientCase.title, description: patientCase.excerpt,
      datePublished: patientCase.datePublished, dateModified: patientCase.dateModified,
      inLanguage: 'pl-PL', articleSection: 'Opis przypadku',
      author: { '@id': personId }, publisher: { '@id': businessId },
      mainEntityOfPage: { '@id': pageUrl + '#webpage' },
      isAccessibleForFree: true,
      isPartOf: { '@id': base + '/poradnik/#blog' },
    });
  }
  nodes.push(...therapies);
  // FAQ pozostaje widoczne w HTML. Od maja 2026 Google nie pokazuje wyników
  // rozszerzonych FAQ; nie generujemy osobnych FAQPage z ryzykiem rozbieżności.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

// Oferta na podstronie metody dotyczy wizyty fizjoterapeutycznej,
// a nie gwarantowanego zastosowania techniki podczas każdej wizyty.
export function makeMethodServiceSchema(path: string, method: { title: string; meta: string }): string {
  const url = base + (path.endsWith('/') ? path : path + '/');
  return JSON.stringify({ '@graph': [{
    '@type': 'Service', '@id': url + '#service',
    name: method.title, serviceType: 'Fizjoterapia – indywidualny dobór metod',
    description: method.meta,
    provider: { '@id': businessId },
    areaServed: 'Wrocław',
    offers: {
      '@type': 'Offer', price: officeVisitPrice, priceCurrency: 'PLN',
      url: base + '/umow-wizyte/',
      description: 'Wizyta fizjoterapeutyczna: metoda dobierana indywidualnie po badaniu',
    },
  }] });
}
