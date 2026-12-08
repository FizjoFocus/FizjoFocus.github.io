// Wspólne, potwierdzone dane – jedno źródło dla JSON-LD i sekcji kontaktu.
// Nie dodawaj automatycznie openingHoursSpecification: 7:00–21:00 to okno
// umawiania wizyt, a nie potwierdzone dni i godziny otwarcia gabinetu.
export const siteUrl = 'https://www.fizjofocus.com';
export const businessId = `${siteUrl}/#gabinet`;
export const personId = `${siteUrl}/#pawel-kozyra`;
export const businessName = 'Fizjo\u00A0Focus Fizjoterapia – Paweł Kozyra';
export const businessPhone = '+48661228200';
export const businessPhoneDisplay = '+48 661 228 200';
export const businessPhoneLocal = businessPhoneDisplay.replace(/^\+48 /, '');
export const businessEmail = 'fizjo.focus@gmail.com';
export const businessAddress = {
  streetAddress: 'ul. Zygmunta Wróblewskiego 25 (Dom Studencki T-22)',
  addressLocality: 'Wrocław',
  postalCode: '51-627',
  addressCountry: 'PL',
} as const;
export const businessAddressDisplay = 'Dom Studencki T-22, ul. Zygmunta Wróblewskiego 25, 51-627 Wrocław';
// CENNIK – zmień kwoty tutaj (w złotych, bez dopisywania jednostki).
export const officeVisitPrice = 200;
export const travelPrice = 50;
export const homeVisitPrice = officeVisitPrice + travelPrice;
// Kolejny domownik płaci tyle samo co za wizytę w gabinecie.
export const householdVisitPrice = officeVisitPrice;
export const visitsByAppointment = '7:00–21:00, terminy po wcześniejszym umówieniu';
