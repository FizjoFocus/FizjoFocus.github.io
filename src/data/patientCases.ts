/**
 * Rzeczywiste, zanonimizowane historie pacjentów – bez danych identyfikacyjnych.
 *
 * UWAGA:
 * - NIE wpisuj tutaj danych medycznych pacjenta przed uzyskaniem świadomej,
 *   udokumentowanej zgody na konkretną publikację i oceną ryzyka identyfikacji.
 * - Nie przechowuj dokumentów zgód ani danych kontaktowych w repozytorium.
 * - Opinie z Google/ZnanyLekarz nie stanowią zgody na opis przebiegu leczenia.
 * - Wartość `publish` zmieniaj dopiero po autoryzacji gotowej treści.
 *
 * Pusta lista to działanie zamierzone: dopóki nie ma zaakceptowanych przypadków,
 * nie powstają ich adresy URL ani indeksacja.
 */
export type PatientCase = {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;   // YYYY-MM-DD – faktyczny dzień opublikowania
  dateModified: string;
  startingPoint: string;   // powód konsultacji; bez nadmiernie charakterystycznych szczegółów
  assessment: string[];    // WYŁĄCZNIE to, co rzeczywiście zaobserwowano / zbadano
  treatment: string[];     // co rzeczywiście zastosowano i zalecono
  course: string;          // liczba wizyt, odstęp, reakcja na terapię (jeżeli udokumentowane)
  result: string;          // opis zmiany, np. relacja pacjenta; bez obiecywania efektu
  limitations: string;     // ograniczenia oceny, brak kontroli, równoległe leczenie itp.
  consentConfirmed: boolean; // podpisana odrębna zgoda jest przechowywana POZA repo
  clinicallyVerified: boolean; // sprawdzone przez prowadzącego na podstawie dokumentacji
  publish: boolean;
};

// Dodawaj TYLKO faktyczne, zaakceptowane opisy. Nie publikuj przypadków fikcyjnych.
export const patientCases: PatientCase[] = [];

const dateValid = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const listValid = (value: string[]) => Array.isArray(value) && value.length > 0 && value.every(s => typeof s === 'string' && s.trim().length >= 10);

export function getPublishedPatientCases(): PatientCase[] {
  return patientCases
    .filter(c => c.publish === true && c.consentConfirmed === true && c.clinicallyVerified === true)
    .filter(c => c.slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug))
    .filter(c => [c.title,c.excerpt,c.startingPoint,c.course,c.result,c.limitations].every(s => typeof s === 'string' && s.trim().length >= 25))
    .filter(c => listValid(c.assessment) && listValid(c.treatment))
    .filter(c => dateValid(c.datePublished) && dateValid(c.dateModified))
    .sort((a,b) => b.datePublished.localeCompare(a.datePublished));
}

export function getPublishedPatientCase(slug: string): PatientCase | undefined {
  return getPublishedPatientCases().find(c => c.slug === slug);
}
