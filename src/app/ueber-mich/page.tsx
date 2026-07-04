import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CalBookButton from "@/components/CalBookButton";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Local-SEO-Experte mit Fokus auf pragmatische, messbare Ergebnisse für lokale Unternehmen.",
};

export default function UeberMichPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Image
        src="/VDM_Logo_01.svg"
        alt=""
        width={293}
        height={333}
        className="h-14 w-auto"
      />
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Über mich
      </h1>

      <div className="mt-8 space-y-4 text-foreground/90">
        <p>
          Ich unterstütze lokale Unternehmen dabei, bei Google gefunden zu
          werden – ohne unnötigen Fachjargon und ohne Agentur-Overhead. Mein
          Fokus liegt auf den Stellschrauben, die für lokale Sichtbarkeit
          wirklich zählen: ein sauber gepflegtes Google-Business-Profil,
          relevante lokale Inhalte und ein guter Ruf durch Bewertungen.
        </p>
        <p>
          Statt langer Reportings bekommst du von mir klare, umsetzbare
          Schritte – und wenn gewünscht, übernehme ich die laufende Betreuung
          komplett für dich.
        </p>
      </div>

      <div className="mt-12 rounded-xl border border-border bg-zinc-50/50 p-8">
        <h2 className="text-xl font-semibold">Referenzprojekt: Friseursalon</h2>
        <p className="mt-4 text-foreground/90">
          Für einen Friseursalon habe ich die komplette Website neu aufgebaut
          und ein Online-Buchungssystem integriert, über das Kund:innen direkt
          Termine reservieren können. Seit dem Relaunch läuft ein Großteil der
          Terminvereinbarungen automatisiert über die Website – für den Salon
          eine spürbare Entlastung am Empfang und für neue Kund:innen ein
          niedrigschwelliger erster Kontakt.
        </p>
        <p className="mt-4 text-foreground/90">
          Diese Website nutzt übrigens dieselbe Buchungslogik: Du kannst direkt
          unten einen unverbindlichen Termin mit mir vereinbaren.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <CalBookButton className="btn btn-primary">
          Kostenlose Analyse buchen
        </CalBookButton>
        <Link href="/kontakt" className="btn btn-secondary">
          Kontakt aufnehmen
        </Link>
      </div>
    </section>
  );
}
