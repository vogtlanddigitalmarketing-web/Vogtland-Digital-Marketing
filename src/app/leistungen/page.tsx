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
            className="group flex flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-accent-dark hover:bg-accent-dark"
          >
            <h2 className="text-xl font-semibold group-hover:text-white">
              {pkg.title}
            </h2>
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
              <span className="text-sm font-medium text-accent group-hover:text-white">
                Details &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
