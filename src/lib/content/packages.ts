export type ServicePackage = {
  slug: string;
  title: string;
  kurzbeschreibung: string;
  beschreibung: string[];
  leistungsumfang: string[];
  preis: string;
  preisHinweis?: string;
  calEventSlug?: string; // optional: eigener Cal.com Termin-Typ für dieses Paket
};

// Platzhalter-Inhalte – hier später eigene Titel, Texte und Preise eintragen.
export const servicePackages: ServicePackage[] = [
  {
    slug: "google-business-starter",
    title: "Google Business Starter",
    kurzbeschreibung:
      "Einrichtung und Optimierung deines Google-Unternehmensprofils – die Basis für lokale Sichtbarkeit.",
    beschreibung: [
      "Der schnellste Weg, um bei Google Maps und der lokalen Suche überhaupt gefunden zu werden.",
      "Ich richte dein Google-Unternehmensprofil vollständig und korrekt ein oder optimiere ein bestehendes Profil nach aktuellen Best Practices.",
    ],
    leistungsumfang: [
      "Einrichtung bzw. vollständige Überarbeitung des Google-Unternehmensprofils",
      "Korrekte Kategorien, Öffnungszeiten und Kontaktdaten (NAP-Konsistenz)",
      "Erstbestückung mit Fotos und Leistungsangaben",
      "Kurzanleitung zur eigenständigen Pflege",
    ],
    preis: "ab 490 €",
    preisHinweis: "einmalig",
  },
  {
    slug: "local-seo-basis",
    title: "Local SEO Basis",
    kurzbeschreibung:
      "Laufende monatliche Betreuung deiner lokalen Auffindbarkeit bei Google.",
    beschreibung: [
      "Für Betriebe, die dauerhaft in ihrer Region sichtbar sein wollen, ohne sich selbst um SEO kümmern zu müssen.",
      "Ich übernehme die monatliche Pflege und Optimierung, damit dein Profil und deine Website bei lokalen Suchanfragen oben stehen.",
    ],
    leistungsumfang: [
      "Monatliche Google-Business-Profil-Pflege (Beiträge, Fotos, Aktualisierungen)",
      "Lokale Keyword-Recherche für deine Branche und Region",
      "Laufendes Monitoring von Rankings und Sichtbarkeit",
      "Monatlicher Kurzbericht",
    ],
    preis: "199 €",
    preisHinweis: "pro Monat",
  },
  {
    slug: "local-seo-wachstum",
    title: "Local SEO Wachstum",
    kurzbeschreibung:
      "Umfangreiches Paket mit Content-Erstellung und lokalem Linkaufbau für spürbares Wachstum.",
    beschreibung: [
      "Das richtige Paket, wenn du aktiv neue Kunden über die lokale Google-Suche gewinnen willst.",
      "Neben der laufenden Pflege erstelle ich gezielt Inhalte und baue lokale Verlinkungen auf, um deine Sichtbarkeit spürbar zu steigern.",
    ],
    leistungsumfang: [
      "Alle Leistungen aus 'Local SEO Basis'",
      "Erstellung lokaler Landingpages bzw. Content-Updates auf deiner Website",
      "Aufbau lokaler Verzeichniseinträge und Backlinks",
      "Quartalsweise Strategie-Anpassung",
    ],
    preis: "399 €",
    preisHinweis: "pro Monat",
  },
  {
    slug: "bewertungsmanagement",
    title: "Bewertungs- & Reputationsmanagement",
    kurzbeschreibung:
      "Mehr positive Bewertungen gewinnen und professionell auf Feedback reagieren.",
    beschreibung: [
      "Bewertungen sind einer der wichtigsten Rankingfaktoren für lokale Suchergebnisse – und für das Vertrauen neuer Kunden.",
      "Ich helfe dir dabei, systematisch mehr Bewertungen zu sammeln und souverän auf Rückmeldungen zu reagieren.",
    ],
    leistungsumfang: [
      "Aufbau eines einfachen Prozesses zur Bewertungsanfrage",
      "Vorlagen für Antworten auf positive und kritische Bewertungen",
      "Monatliches Monitoring neuer Bewertungen",
      "Reaktion auf neue Bewertungen innerhalb von 48 Stunden",
    ],
    preis: "149 €",
    preisHinweis: "pro Monat",
  },
];

export function getPackageBySlug(slug: string) {
  return servicePackages.find((pkg) => pkg.slug === slug);
}
