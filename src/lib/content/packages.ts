export type ServicePackage = {
  slug: string;
  title: string;
  tagline: string;
  kurzbeschreibung: string;
  beschreibung: string[];
  leistungsumfang: string[];
  preis: string;
  preisHinweis?: string;
  beliebt?: boolean;
  calEventSlug?: string; // optional: eigener Cal.com Termin-Typ für dieses Paket
};

export const servicePackages: ServicePackage[] = [
  {
    slug: "sichtbarkeits-check",
    title: "Kostenloser Sichtbarkeits-Check",
    tagline: "Wo steht dein Betrieb bei Google?",
    kurzbeschreibung:
      "In 20 Minuten zeige ich dir live, was aktuell auf deinem Google-Profil fehlt – und warum Kunden dich sonst nicht finden. Unverbindlich, kostenlos, ohne Verkaufsdruck.",
    beschreibung: [
      "Wir schauen uns gemeinsam per Bildschirmfreigabe an, wie dein Unternehmen aktuell bei Google Maps und in der lokalen Suche erscheint – und vergleichen das mit dem, was andere Betriebe in deiner Umgebung zeigen.",
      "Am Ende weißt du genau, an welchen Stellschrauben sich am meisten drehen lässt. Ob es danach weitergeht, entscheidest ganz du.",
    ],
    leistungsumfang: [
      "20-minütiges Live-Gespräch",
      "Analyse deines aktuellen Google-Profils",
      "Unverbindlich und ohne Verkaufsdruck",
    ],
    preis: "Kostenlos",
  },
  {
    slug: "setup-paket",
    title: "Setup-Paket",
    tagline: "Dein Google-Profil, endlich vollständig",
    kurzbeschreibung:
      "Ich richte dein Google-Business-Profil professionell ein: Kategorien, Fotos, Öffnungszeiten, Beschreibung mit lokalen Suchbegriffen – plus Konsistenz-Check in wichtigen Verzeichnissen. Am Ende bekommst du einen kurzen Bericht mit Vorher/Nachher.",
    beschreibung: [
      "Viele Google-Profile sind unvollständig, veraltet oder wurden nie richtig eingerichtet – das kostet täglich Sichtbarkeit und potenzielle Kunden. Ich übernehme die komplette Einrichtung für dich, sauber und nach aktuellen Google-Vorgaben.",
      "Du musst dich um nichts kümmern: Über das Onboarding-Formular frage ich einmal alle nötigen Infos ab, den Rest erledige ich. Am Ende bekommst du ein fertiges, professionelles Profil und einen Bericht, der zeigt, was sich verändert hat.",
    ],
    leistungsumfang: [
      "Vollständige Einrichtung des Google-Business-Profils",
      "Kategorien, Fotos, Öffnungszeiten, Beschreibung mit lokalen Suchbegriffen",
      "Konsistenz-Check in wichtigen Verzeichnissen",
      "Abschlussbericht mit Vorher/Nachher-Vergleich",
    ],
    preis: "249 €",
    preisHinweis: "einmalig · fertig in 5–7 Werktagen",
  },
  {
    slug: "pflege-paket",
    title: "Pflege-Paket",
    tagline: "Dranbleiben, ohne selbst dranzudenken",
    kurzbeschreibung:
      "Laufende Betreuung deines Google-Profils: regelmäßige Beiträge, schnelle Antworten auf Bewertungen, monatliches Reporting. Du konzentrierst dich auf dein Geschäft, ich halte dein Profil aktiv.",
    beschreibung: [
      "Ein einmal eingerichtetes Profil verliert ohne Pflege mit der Zeit an Sichtbarkeit – Google bevorzugt aktive, gepflegte Einträge. Mit dem Pflege-Paket bleibt dein Profil dauerhaft aktuell, ohne dass du selbst daran denken musst.",
      "Ich übernehme laufende Beiträge, reagiere zeitnah auf neue Bewertungen und schicke dir jeden Monat eine kurze, verständliche Übersicht darüber, wie sich dein Profil entwickelt.",
    ],
    leistungsumfang: [
      "Regelmäßige Beiträge auf deinem Google-Profil",
      "Schnelle Antworten auf Bewertungen",
      "Monatliches Reporting",
    ],
    preis: "119 €",
    preisHinweis: "pro Monat · Mindestlaufzeit 3 Monate",
  },
  {
    slug: "kombi-paket",
    title: "Kombi-Paket",
    tagline: "Rundum-Sorglos-Start",
    kurzbeschreibung:
      "Die Komplettlösung: professionelles Setup plus 3 Monate laufende Betreuung – zum besten Preis. Der einfachste Weg, ab Tag 1 bei Google sichtbar zu sein und es auch zu bleiben.",
    beschreibung: [
      "Das Kombi-Paket verbindet das Setup-Paket mit drei Monaten Pflege-Paket zu einem Rundum-Sorglos-Start – du sparst gegenüber der Einzelbuchung und musst dich um nichts einzeln kümmern.",
      "Nach den drei Monaten entscheidest du in Ruhe, ob und wie es mit der laufenden Betreuung weitergehen soll.",
    ],
    leistungsumfang: [
      "Komplettes Setup deines Google-Business-Profils",
      "3 Monate laufende Betreuung inklusive",
      "Bestpreis gegenüber Einzelbuchung",
    ],
    preis: "549 €",
    preisHinweis: "statt 606 € · Setup + 3 Monate Pflege",
    beliebt: true,
  },
];

export function getPackageBySlug(slug: string) {
  return servicePackages.find((pkg) => pkg.slug === slug);
}
