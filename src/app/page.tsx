import Image from "next/image";
import Link from "next/link";
import CalBookButton from "@/components/CalBookButton";
import { servicePackages } from "@/lib/content/packages";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Local SEO für dein Unternehmen
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Mehr Kunden aus deiner Region – über Google gefunden werden, statt
            gesucht werden.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">
            Ich helfe lokalen Unternehmen, bei Google Maps und in der lokalen
            Suche ganz oben zu stehen: mit optimiertem Google-Business-Profil,
            gezielter Local-SEO-Betreuung und mehr positiven Bewertungen.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <CalBookButton className="btn btn-primary">
              Kostenlose Analyse buchen
            </CalBookButton>
            <Link href="/kontakt" className="btn btn-secondary">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>

      {/* Leistungspakete */}
      <section className="border-t border-border bg-zinc-50/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Meine Leistungspakete
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Vom einmaligen Profil-Setup bis zur laufenden Betreuung – wähle
            das Paket, das zu deinem Unternehmen passt.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicePackages.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`/leistungen/${pkg.slug}`}
                className={`group relative flex flex-col rounded-xl border bg-white p-6 transition-colors hover:border-accent-dark hover:bg-accent-dark ${
                  pkg.beliebt ? "border-accent" : "border-border"
                }`}
              >
                {pkg.beliebt && (
                  <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white group-hover:bg-white group-hover:text-accent-dark">
                    Beliebteste Wahl
                  </span>
                )}
                <h3 className="text-lg font-semibold group-hover:text-white">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent group-hover:text-white">
                  {pkg.tagline}
                </p>
                <p className="mt-2 flex-1 text-sm text-muted group-hover:text-white/90">
                  {pkg.kurzbeschreibung}
                </p>
                <p className="mt-4 text-base font-semibold text-accent group-hover:text-white">
                  {pkg.preis}
                  {pkg.preisHinweis && (
                    <span className="ml-1 text-sm font-normal text-muted group-hover:text-white/80">
                      {pkg.preisHinweis}
                    </span>
                  )}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/leistungen" className="text-sm font-medium text-accent hover:underline">
              Alle Leistungen im Detail ansehen &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Vertrauen / Referenz */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-xl border border-border bg-accent-soft p-8 sm:p-12">
          <Image
            src="/VDM_Logo_01.svg"
            alt=""
            width={293}
            height={333}
            className="h-12 w-auto"
          />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Erfahrung mit echten Ergebnissen
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            Für einen Friseursalon habe ich eine komplette Website inklusive
            Online-Terminbuchung umgesetzt – heute die zentrale Anlaufstelle
            für Neukunden vor Ort. Ähnlich strukturiert und pragmatisch gehe
            ich auch dein Local-SEO-Projekt an.
          </p>
          <Link
            href="/ueber-mich"
            className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
          >
            Mehr über mich & das Referenzprojekt &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
