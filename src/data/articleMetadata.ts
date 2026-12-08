// Data rzeczywistego przeglądu treści: zmieniaj tylko po przejrzeniu i aktualizacji materiałów.
// Źródła odnoszą się do wskazanych problemów klinicznych, nie są dowodem skuteczności
// każdej metody wymienionej na stronie.
export const medicalArticleReviewDate = '2026-11-18';

const newArticlePaths = new Set([
  '/dolegliwosci/rwa-kulszowa-wroclaw/',
  '/dolegliwosci/dyskopatia-ledzwiowa-wroclaw/',
  '/dolegliwosci/zawroty-glowy-a-kregoslup-szyjny-wroclaw/',
  '/dolegliwosci/napieciowe-bole-glowy-wroclaw/',
  '/dolegliwosci/lokiec-tenisisty-wroclaw/',
  '/dolegliwosci/bol-barku-wroclaw/',
  '/dolegliwosci/rehabilitacja-po-rekonstrukcji-acl-wroclaw/',
  '/dolegliwosci/skrecenie-stawu-skokowego-wroclaw/'
]);

export function getMedicalArticleReviewDate(pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return newArticlePaths.has(path) ? '2026-11-19' : medicalArticleReviewDate;
}

export type ClinicalReference = { title: string; url: string; scope: string };

export const clinicalReferences: Record<string, ClinicalReference[]> = {

  '/dolegliwosci/rwa-kulszowa-wroclaw/': [
    { title: 'NICE NG59 – ból krzyża i\u00A0rwa kulszowa: ocena oraz postępowanie', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'badanie, aktywność i\u00A0postępowanie zachowawcze w\u00A0rwie kulszowej' }
  ],
  '/dolegliwosci/dyskopatia-ledzwiowa-wroclaw/': [
    { title: 'NICE NG59 – ból krzyża, rwa kulszowa i\u00A0diagnostyka', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'postępowanie zależne od objawów, wskazania do diagnostyki i\u00A0ćwiczeń' }
  ],
  '/dolegliwosci/zawroty-glowy-a-kregoslup-szyjny-wroclaw/': [
    { title: 'Reiley i\u00A0wsp. (2017) – różnicowanie zawrotów głowy wiązanych z\u00A0szyją', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5759906/', scope: 'przegląd diagnostyki różnicowej; rozpoznanie szyjnego pochodzenia zawrotów jest rozpoznaniem z\u00A0wykluczenia' },
    { title: 'APTA / JNPT (2022) – rehabilitacja w\u00A0obwodowej hipofunkcji przedsionkowej', url: 'https://pubmed.ncbi.nlm.nih.gov/34864777/', scope: 'wytyczne dotyczą określonych zaburzeń przedsionkowych, nie wszystkich zawrotów głowy' }
  ],
  '/dolegliwosci/napieciowe-bole-glowy-wroclaw/': [
    { title: 'NICE CG150 – rozpoznawanie i\u00A0postępowanie w\u00A0bólach głowy', url: 'https://www.nice.org.uk/guidance/cg150/chapter/recommendations', scope: 'różnicowanie bólu napięciowego z\u00A0innymi postaciami bólu głowy' }
  ],
  '/dolegliwosci/lokiec-tenisisty-wroclaw/': [
    { title: 'JOSPT / APTA (2022) – ból bocznej strony łokcia i\u00A0zaburzenia funkcji mięśni', url: 'https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/lateral-elbow-pain-and-muscle-function-impairments', scope: 'wytyczne badania i\u00A0postępowania fizjoterapeutycznego przy tendinopatii bocznej łokcia' }
  ],
  '/dolegliwosci/bol-barku-wroclaw/': [
    { title: 'JOSPT (2025) – tendinopatia stożka rotatorów: rozpoznanie i\u00A0rehabilitacja', url: 'https://pubmed.ncbi.nlm.nih.gov/40165544/', scope: 'dotyczy przede wszystkim podejrzenia tendinopatii stożka rotatorów, nie wszystkich przyczyn bólu barku' }
  ],
  '/dolegliwosci/rehabilitacja-po-rekonstrukcji-acl-wroclaw/': [
    { title: 'Aspetar / BJSM (2023) – rehabilitacja po rekonstrukcji ACL', url: 'https://bjsm.bmj.com/content/57/9/500', scope: 'progresja ćwiczeń oraz kryteria funkcjonalne w\u00A0powrocie do aktywności i\u00A0sportu' }
  ],
  '/dolegliwosci/skrecenie-stawu-skokowego-wroclaw/': [
    { title: 'JOSPT (2021) – skręcenie więzadeł bocznych stawu skokowego', url: 'https://pubmed.ncbi.nlm.nih.gov/33789434/', scope: 'wytyczne postępowania po skręceniu oraz przy przewlekłej niestabilności' }
  ],

  '/dolegliwosci/rehabilitacja-kolana-wroclaw/': [
    { title: 'NICE NG226 (2022) – choroba zwyrodnieniowa stawów: rozpoznanie i\u00A0postępowanie', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', scope: 'dotyczy m.in. choroby zwyrodnieniowej kolana i\u00A0ćwiczeń terapeutycznych' },
    { title: 'Aspetar / BJSM (2023) – rehabilitacja po rekonstrukcji ACL', url: 'https://pubmed.ncbi.nlm.nih.gov/36731908/', scope: 'dotyczy powrotu do funkcji i\u00A0sportu po rekonstrukcji więzadła krzyżowego przedniego' }
  ],
  '/dolegliwosci/rehabilitacja-kregoslupa-wroclaw/': [
    { title: 'NICE NG59 – ból krzyża i\u00A0rwa kulszowa u\u00A0dorosłych', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'ocena i\u00A0postępowanie w nieswoistym bólu dolnego odcinka pleców oraz rwie kulszowej' },
    { title: 'WHO (2023) – przewlekły pierwotny ból krzyża', url: 'https://www.who.int/publications-detail-redirect/9789240081789', scope: 'wytyczne nieoperacyjnego postępowania w\u00A0przewlekłym pierwotnym bólu krzyża' }
  ],
  '/dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw/': [
    { title: 'JOSPT (2025) – tendinopatia stożka rotatorów: badanie i\u00A0rehabilitacja', url: 'https://pubmed.ncbi.nlm.nih.gov/40165544/', scope: 'dotyczy wybranych dolegliwości barku związanych ze stożkiem rotatorów' },
    { title: 'NHS – łokieć tenisisty', url: 'https://www.nhs.uk/conditions/tennis-elbow/', scope: 'omawia objawy, aktywność i\u00A0postępowanie przy bólu bocznej strony łokcia' }
  ],
  '/dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw/': [
    { title: 'JOSPT (2025) – choroba zwyrodnieniowa biodra: wytyczne fizjoterapii', url: 'https://pubmed.ncbi.nlm.nih.gov/41165671/', scope: 'dotyczy bólu, ograniczenia ruchomości i\u00A0postępowania w\u00A0chorobie zwyrodnieniowej biodra' },
    { title: 'JOSPT (2023) – ból biodra bez zmian zwyrodnieniowych', url: 'https://pubmed.ncbi.nlm.nih.gov/37383013/', scope: 'dotyczy wybranych problemów wewnątrzstawowych biodra innych niż choroba zwyrodnieniowa' }
  ],
  '/dolegliwosci/rehabilitacja-glowy-i-karku-wroclaw/': [
    { title: 'JOSPT (2017) – ból szyi: wytyczne praktyki fizjoterapeutycznej', url: 'https://pubmed.ncbi.nlm.nih.gov/28666405/', scope: 'dotyczy oceny i\u00A0rehabilitacji wybranych postaci bólu szyi' },
    { title: 'NICE CG150 – bóle głowy: diagnostyka i\u00A0leczenie', url: 'https://www.nice.org.uk/guidance/cg150/chapter/recommendations', scope: 'dotyczy różnicowania i\u00A0postępowania przy bólach głowy; nie potwierdza ich wyłącznie szyjnego pochodzenia' },
    { title: 'APTA / JNPT (2022) – rehabilitacja w\u00A0obwodowych zaburzeniach przedsionkowych', url: 'https://pubmed.ncbi.nlm.nih.gov/34864777/', scope: 'dotyczy wybranych przyczyn zawrotów głowy i\u00A0zaburzeń równowagi' }
  ],
  '/dolegliwosci/rehabilitacja-reki-wroclaw/': [
    { title: 'JOSPT / APTA (2024) – rehabilitacja po złamaniu dalszego końca kości promieniowej', url: 'https://doi.org/10.2519/jospt.2024.0301', scope: 'dotyczy rehabilitacji nadgarstka po określonym rodzaju złamania' },
    { title: 'AAOS (2024) – postępowanie w\u00A0zespole cieśni nadgarstka', url: 'https://www.aaos.org/quality/quality-programs/carpal-tunnel-syndrome/', scope: 'dotyczy rozpoznawania i\u00A0leczenia zespołu cieśni nadgarstka' }
  ],
  '/dolegliwosci/rehabilitacja-stopy-i-podudzia-wroclaw/': [
    { title: 'JOSPT (2021) – skręcenia więzadeł bocznych stawu skokowego', url: 'https://pubmed.ncbi.nlm.nih.gov/33789434/', scope: 'dotyczy skręcenia stawu skokowego i\u00A0przewlekłej niestabilności' },
    { title: 'JOSPT (2024) – tendinopatia środkowej części ścięgna Achillesa', url: 'https://pubmed.ncbi.nlm.nih.gov/39611662/', scope: 'dotyczy wybranego typu tendinopatii ścięgna Achillesa' },
    { title: 'JOSPT (2023) – ból pięty związany z\u00A0rozcięgnem podeszwowym', url: 'https://www.orthopt.org/uploads/content_files/files/koc_et_al_2023_heel_pain_plantar_fasciitis_revision_2023%281%29.pdf', scope: 'dotyczy bólu pięty i\u00A0rozcięgna podeszwowego' }
  ],
  '/metody/masaz-wroclaw/': [
    { title: 'Cochrane (2015) – masaż w\u00A0bólu dolnej części pleców', url: 'https://www.cochrane.org/evidence/CD001929_karnwdaekpwdhlangswnlang', scope: 'przegląd badań dotyczących masażu przy bólu krzyża; niska lub bardzo niska pewność dowodów, możliwe efekty krótkoterminowe' },
    { title: 'WHO (2023) – postępowanie w\u00A0przewlekłym pierwotnym bólu krzyża', url: 'https://www.who.int/publications-detail-redirect/9789240081789', scope: 'wytyczne dla dorosłych z\u00A0przewlekłym pierwotnym bólem krzyża; masaż jest jedną z\u00A0rozważanych interwencji, nie zaleceniem dla każdego problemu' }
  ],

  // Źródła poszczególnych metod: zakres źródła nie stanowi dowodu skuteczności całej koncepcji.
  '/metody/pdtr-wroclaw/': [
    { title: 'P-DTR – opis koncepcji, materiały organizacji szkoleniowej', url: 'https://p-dtr.org/jose-palomar-md/', scope: 'opis założeń twórców, nie niezależne potwierdzenie skuteczności metody' },
    { title: 'Iftimie i\u00A0wsp. (2025) – porównanie P-DTR z\u00A0kinezyterapią', url: 'https://doi.org/10.12680/balneo.2025.904', scope: 'małe badanie porównawcze 30 osób, bez randomizacji i\u00A0długoterminowej obserwacji; nie dowodzi przewagi metody' },
    { title: 'WHO (2023) – wytyczne dotyczące przewlekłego pierwotnego bólu krzyża', url: 'https://www.who.int/publications-detail-redirect/9789240081789', scope: 'ogólne zalecenia leczenia bólu krzyża, nie specyficzne potwierdzenie P-DTR' }
  ],
  '/metody/neuroseminars-wroclaw/': [
    { title: 'NeuroSeminars – program szkoleń organizatora', url: 'https://neuroseminars.co.uk/', scope: 'opis programu szkoleniowego, nie niezależna ocena skuteczności całego podejścia' },
    { title: 'APTA / JNPT (2022) – rehabilitacja przedsionkowa', url: 'https://pubmed.ncbi.nlm.nih.gov/34864777/', scope: 'wytyczne dla obwodowej hipofunkcji przedsionkowej, nie wszystkich zaburzeń neurologicznych' }
  ],
  '/metody/dns-wroclaw/': [
    { title: 'Prague School – opis koncepcji DNS', url: 'https://www.dnsrehab.com/', scope: 'materiały twórców metody i\u00A0opis zasad jej stosowania' },
    { title: 'Przegląd systematyczny DNS i\u00A0nieswoistego bólu dolnej części pleców (2026)', url: 'https://pubmed.ncbi.nlm.nih.gov/42865518/', scope: 'przegląd badań dotyczących DNS; ograniczenia jakości badań i\u00A0porównywalności protokołów' },
    { title: 'WHO – ćwiczenia przy przewlekłym pierwotnym bólu krzyża', url: 'https://www.ncbi.nlm.nih.gov/books/NBK599213/', scope: 'wytyczne dla zorganizowanych ćwiczeń, nie potwierdzenie wyższości DNS' }
  ],
  '/metody/pnf-wroclaw/': [
    { title: 'Przegląd systematyczny PNF i\u00A0chodu po udarze', url: 'https://pubmed.ncbi.nlm.nih.gov/30582917/', scope: 'zastosowanie PNF w\u00A0wybranych wynikach rehabilitacji chodu po udarze' },
    { title: 'Przegląd PNF w\u00A0przewlekłym bólu krzyża', url: 'https://pubmed.ncbi.nlm.nih.gov/34852989/', scope: 'ocena PNF w\u00A0nieswoistym przewlekłym bólu krzyża; badania obejmują różne protokoły' }
  ],
  '/metody/terapia-manualna-wroclaw/': [
    { title: 'NICE NG59 – postępowanie przy bólu krzyża i\u00A0rwie kulszowej', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'techniki manualne jako element programu z\u00A0ćwiczeniami w\u00A0wybranych dolegliwościach kręgosłupa' },
    { title: 'WHO – przewlekły pierwotny ból krzyża', url: 'https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain', scope: 'wybrane interwencje manualne w\u00A0szerszym postępowaniu; nie wszystkie przyczyny bólu' }
  ],
  '/metody/mtg-wroclaw/': [
    { title: 'Cochrane – masaż w\u00A0bólu dolnej części pleców', url: 'https://www.cochrane.org/evidence/CD001929_karnwdaekpwdhlangswnlang', scope: 'ocena masażu jako grupy interwencji, nie odrębny dowód skuteczności MTG' },
    { title: 'NICE NG59 – terapia manualna i\u00A0ćwiczenia', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'praca manualna i\u00A0z\u00A0tkankami miękkimi jako dodatek do aktywnego programu ćwiczeń' }
  ],
  '/metody/terapia-miesniowo-powieziowa-wroclaw/': [
    { title: 'NICE NG59 – terapia manualna w\u00A0bólu krzyża', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'wybrane techniki manualne jako uzupełnienie ćwiczeń; nie potwierdza postulowanych zmian struktury powięzi' },
    { title: 'WHO – niefarmakologiczne metody przy przewlekłym bólu krzyża', url: 'https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain', scope: 'ogólne wytyczne postępowania w\u00A0przewlekłym pierwotnym bólu krzyża' }
  ],
  '/metody/trening-rehabilitacyjny-wroclaw/': [
    { title: 'WHO – zorganizowane ćwiczenia przy bólu krzyża', url: 'https://www.ncbi.nlm.nih.gov/books/NBK599213/', scope: 'programy ćwiczeń dobrane do możliwości i\u00A0potrzeb pacjenta' },
    { title: 'NICE NG59 – aktywność i\u00A0ćwiczenia przy bólu krzyża', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'utrzymywanie aktywności i\u00A0ćwiczenia terapeutyczne w\u00A0wybranych problemach kręgosłupa' }
  ],

  '/terapie/fizjoterapia-wroclaw/': [
    { title: 'NHS – fizjoterapia: czego można oczekiwać podczas wizyty', url: 'https://www.nhs.uk/tests-and-treatments/physiotherapy/', scope: 'ogólny opis pierwszej konsultacji i\u00A0dostępnych rodzajów postępowania' },
    { title: 'NICE NG59 – ból krzyża i\u00A0rwa kulszowa', url: 'https://www.nice.org.uk/guidance/ng59/chapter/recommendations', scope: 'przykład zaleceń opartych na badaniach dla jednego z\u00A0częstych problemów pacjentów' }
  ],
  '/terapie/kinezyterapia-wroclaw/': [
    { title: 'NICE NG226 – ćwiczenia terapeutyczne w\u00A0chorobie zwyrodnieniowej stawów', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', scope: 'zastosowanie ruchu w\u00A0wybranych schorzeniach narządu ruchu' },
    { title: 'WHO (2023) – przewlekły pierwotny ból krzyża', url: 'https://www.who.int/publications-detail-redirect/9789240081789', scope: 'm.in. ćwiczenia i\u00A0edukacja w\u00A0określonych postaciach bólu krzyża' }
  ],
  '/terapie/rehabilitacja-wroclaw/': [
    { title: 'NICE NG211 – rehabilitacja po urazach', url: 'https://www.nice.org.uk/guidance/ng211/chapter/recommendations', scope: 'planowanie rehabilitacji i\u00A0koordynacja opieki po poważniejszych urazach' },
    { title: 'NICE NG226 – choroba zwyrodnieniowa stawów', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', scope: 'postępowanie przy wybranych przewlekłych dolegliwościach układu ruchu' }
  ],
  '/terapie/trening-medyczny-wroclaw/': [
    { title: 'Aspetar / BJSM (2023) – rehabilitacja po rekonstrukcji ACL', url: 'https://pubmed.ncbi.nlm.nih.gov/36731908/', scope: 'przykład kryteriów progresji i\u00A0powrotu do aktywności po rekonstrukcji ACL' },
    { title: 'NICE NG211 – rehabilitacja po urazach', url: 'https://www.nice.org.uk/guidance/ng211/chapter/recommendations', scope: 'zasady indywidualnego planowania powrotu do funkcji po urazie' }
  ]
};

export function isMedicalArticle(pathname: string): boolean {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return /^\/(?:metody|dolegliwosci|terapie)\/[^/]+\/$/.test(path);
}

export function getClinicalReferences(pathname: string): ClinicalReference[] {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return clinicalReferences[path] ?? [];
}
