import type { Metadata } from "next";
import Link from "next/link";
import { servicePackages } from "@/lib/content/packages";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Local-SEO-Leistungspakete: Google-Business-Profil-Optimierung, laufende Betreuung und Reputationsmanagement.",
};

export default function LeistungenPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Leistungen
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        Vier klar abgegrenzte Pakete – von der einmaligen Profil-Einrichtung
        bis zur laufenden Betreuung deiner lokalen Sichtbarkeit.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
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
            <h2 className="text-xl font-semibold group-hover:text-white">
              {pkg.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-accent group-hover:text-white">
              {pkg.tagline}
            </p>
            <p className="mt-2 flex-1 text-sm text-muted group-hover:text-white/90">
              {pkg.kurzbeschreibung}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-base font-semibold text-accent group-hover:text-white">
                {pkg.preis}
                {pkg.preisHinweis && (
                  <span className="ml-1 text-sm font-normal text-muted group-hover:text-white/80">
                    {pkg.preisHinweis}
                  </span>
                )}
              </p>
              <span className="rounded-full border border-accent px-3 py-1 text-sm font-medium text-accent transition-colors group-hover:border-white group-hover:text-white">
                Details &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
