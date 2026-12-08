import { conditionRelations } from './conditionRelations';

// Jedno źródło powiązań między dolegliwościami i metodami.
// Linki metod -> dolegliwości są generowane automatycznie z listy poniżej,
// dlatego każda relacja działa w obu kierunkach.
const conditionToMethods: Record<string, string[]> = {
  "dolegliwosci/rehabilitacja-kregoslupa-wroclaw": [
    "metody/dns-wroclaw",
    "metody/terapia-manualna-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw",
    "metody/masaz-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-kolana-wroclaw": [
    "metody/pnf-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw",
    "metody/terapia-manualna-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-glowy-i-karku-wroclaw": [
    "metody/neuroseminars-wroclaw",
    "metody/terapia-manualna-wroclaw",
    "metody/pdtr-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw": [
    "metody/pnf-wroclaw",
    "metody/mtg-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw",
    "metody/terapia-miesniowo-powieziowa-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-reki-wroclaw": [
    "metody/pnf-wroclaw",
    "metody/terapia-manualna-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw": [
    "metody/dns-wroclaw",
    "metody/pnf-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw"
  ],
  "dolegliwosci/rehabilitacja-stopy-i-podudzia-wroclaw": [
    "metody/pnf-wroclaw",
    "metody/mtg-wroclaw",
    "metody/trening-rehabilitacyjny-wroclaw"
  ]
};
const therapyToConditions: Record<string, string[]> = {
  "terapie/fizjoterapia-wroclaw": [
    "dolegliwosci/rehabilitacja-kregoslupa-wroclaw",
    "dolegliwosci/rehabilitacja-kolana-wroclaw"
  ],
  "terapie/kinezyterapia-wroclaw": [
    "dolegliwosci/rehabilitacja-kolana-wroclaw",
    "dolegliwosci/rehabilitacja-kregoslupa-wroclaw"
  ],
  "terapie/rehabilitacja-wroclaw": [
    "dolegliwosci/rehabilitacja-kolana-wroclaw",
    "dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw"
  ],
  "terapie/trening-medyczny-wroclaw": [
    "dolegliwosci/rehabilitacja-kolana-wroclaw",
    "dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw"
  ]
};

const methodToConditions: Record<string, string[]> = {};
for (const [condition, methods] of Object.entries(conditionToMethods)) {
  for (const method of methods) {
    (methodToConditions[method] ??= []).push(condition);
  }
}

const labels: Record<string, string> = {
  "metody/pdtr-wroclaw": "Metoda P-DTR",
  "metody/neuroseminars-wroclaw": "NeuroSeminars – neurologia funkcjonalna",
  "metody/dns-wroclaw": "Metoda DNS",
  "metody/pnf-wroclaw": "Metoda PNF",
  "metody/mtg-wroclaw": "Masaż tkanek głębokich (MTG)",
  "metody/terapia-manualna-wroclaw": "Terapia manualna",
  "metody/terapia-miesniowo-powieziowa-wroclaw": "Terapia mięśniowo-powięziowa",
  "metody/trening-rehabilitacyjny-wroclaw": "Trening rehabilitacyjny",
  "metody/masaz-wroclaw": "Masaż",
  "dolegliwosci/rehabilitacja-kregoslupa-wroclaw": "Rehabilitacja kręgosłupa",
  "dolegliwosci/rehabilitacja-kolana-wroclaw": "Rehabilitacja kolana",
  "dolegliwosci/rehabilitacja-glowy-i-karku-wroclaw": "Rehabilitacja głowy i\u00A0karku",
  "dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw": "Rehabilitacja barku i\u00A0łokcia",
  "dolegliwosci/rehabilitacja-reki-wroclaw": "Rehabilitacja ręki",
  "dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw": "Rehabilitacja biodra i\u00A0miednicy",
  "dolegliwosci/rehabilitacja-stopy-i-podudzia-wroclaw": "Rehabilitacja stopy i\u00A0podudzia"
};
// Niebieskie ikony metod dopasowane do jasnego tła kafelków. Ikon w menu nie zmieniamy.
const methodIcons: Record<string, string> = {
  "metody/pdtr-wroclaw": "/icons/methods-icons/pdtr-blue.svg",
  "metody/neuroseminars-wroclaw": "/icons/methods-icons/neuroseminars-blue.svg",
  "metody/dns-wroclaw": "/icons/methods-icons/dns-blue.svg",
  "metody/pnf-wroclaw": "/icons/methods-icons/pnf-blue.svg",
  "metody/mtg-wroclaw": "/icons/methods-icons/mtg-blue.svg",
  "metody/terapia-manualna-wroclaw": "/icons/methods-icons/tm-blue.svg",
  "metody/terapia-miesniowo-powieziowa-wroclaw": "/icons/methods-icons/myofascial-therapy-blue.svg",
  "metody/trening-rehabilitacyjny-wroclaw": "/icons/methods-icons/training-blue.svg",
  "metody/masaz-wroclaw": "/icons/methods-icons/massage-blue.svg",
};
// Nazwy i podpisy identyczne jak w sekcji „Metody pracy” na stronie głównej.
const homepageMethodCards: Record<string, { name: string; description: string }> = {
  "metody/pdtr-wroclaw": {
    "name": "P-DTR",
    "description": "Odblokuj układ nerwowy"
  },
  "metody/neuroseminars-wroclaw": {
    "name": "NeuroSeminars",
    "description": "Popraw funkcje mózgu"
  },
  "metody/dns-wroclaw": {
    "name": "DNS",
    "description": "Odzyskaj kontrolę ruchu"
  },
  "metody/pnf-wroclaw": {
    "name": "PNF",
    "description": "Toruj prawidłowe wzorce"
  },
  "metody/mtg-wroclaw": {
    "name": "MTG",
    "description": "Uwolnij głębokie napięcia"
  },
  "metody/terapia-manualna-wroclaw": {
    "name": "Terapia Manualna",
    "description": "Przywróć naturalną ruchomość"
  },
  "metody/terapia-miesniowo-powieziowa-wroclaw": {
    "name": "Terapia Mięśniowo-Powięziowa",
    "description": "Odzyskaj harmonię w\u00A0ciele"
  },
  "metody/trening-rehabilitacyjny-wroclaw": {
    "name": "Trening rehabilitacyjny",
    "description": "Zbuduj siłę i\u00A0sprawność"
  },
  "metody/masaz-wroclaw": {
    "name": "Masaż",
    "description": "Rozluźnienie i\u00A0ulga w\u00A0bólu"
  }
};
const conditionIcons: Record<string, string> = {
  "dolegliwosci/rehabilitacja-glowy-i-karku-wroclaw": "/icons/nav-icons/head.svg",
  "dolegliwosci/rehabilitacja-kregoslupa-wroclaw": "/icons/nav-icons/spine.svg",
  "dolegliwosci/rehabilitacja-barku-i-lokcia-wroclaw": "/icons/nav-icons/arm.svg",
  "dolegliwosci/rehabilitacja-reki-wroclaw": "/icons/nav-icons/hand.svg",
  "dolegliwosci/rehabilitacja-biodra-i-miednicy-wroclaw": "/icons/nav-icons/pelvis.svg",
  "dolegliwosci/rehabilitacja-kolana-wroclaw": "/icons/nav-icons/knee.svg",
  "dolegliwosci/rehabilitacja-stopy-i-podudzia-wroclaw": "/icons/nav-icons/foot.svg",
};
// Podstrony pojedynczych schorzeń deklarują swoje metody we własnych danych.
// Dodajemy z nich automatycznie także linki zwrotne (metoda -> schorzenie),
// aby nie prowadzić dwóch niezależnych list i nie gubić nowych tematów.
for (const [slug, article] of Object.entries(conditionRelations)) {
  const condition = `dolegliwosci/${slug}`;
  labels[condition] = article.heading.split(' – ')[0].trim();
  const parentKey = article.parent.url.replace(/^\/+|\/+$/g, '');
  if (conditionIcons[parentKey]) conditionIcons[condition] = conditionIcons[parentKey];
  conditionToMethods[condition] = article.methods
    .map(method => method.url.replace(/^\/+|\/+$/g, ''))
    .filter(method => method.startsWith('metody/'));
  for (const method of article.methods) {
    const key = method.url.replace(/^\/+|\/+$/g, '');
    if (!key.startsWith('metody/')) continue;
    const destinations = (methodToConditions[key] ??= []);
    if (!destinations.includes(condition)) destinations.push(condition);
  }
}

export { conditionToMethods, therapyToConditions, methodToConditions, labels, methodIcons, homepageMethodCards, conditionIcons };
