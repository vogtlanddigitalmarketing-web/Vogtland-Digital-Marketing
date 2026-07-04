import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CalBookButton from "@/components/CalBookButton";
import CalInlineEmbed from "@/components/CalInlineEmbed";
import { getPackageBySlug, servicePackages } from "@/lib/content/packages";
import { calLinkFor } from "@/lib/calcom";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicePackages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};
  return {
    title: pkg.title,
    description: pkg.kurzbeschreibung,
  };
}

export default async function LeistungDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const calLink = calLinkFor(pkg.calEventSlug);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <Link href="/leistungen" className="text-sm font-medium text-accent hover:underline">
        &larr; Alle Leistungen
      </Link>

      <div className="mt-6 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {pkg.beliebt && (
            <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              Beliebteste Wahl
            </span>
          )}
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {pkg.title}
          </h1>
          <p className="mt-2 text-base font-medium text-accent">
            {pkg.tagline}
          </p>
          <p className="mt-4 text-lg text-muted">{pkg.kurzbeschreibung}</p>

          {pkg.beschreibung.length > 0 && (
            <div className="mt-8 space-y-4 text-foreground/90">
              {pkg.beschreibung.map((absatz, i) => (
                <p key={i}>{absatz}</p>
              ))}
            </div>
          )}

          <h2 className="mt-10 text-lg font-semibold">Leistungsumfang</h2>
          <ul className="mt-4 space-y-2">
            {pkg.leistungsumfang.map((punkt) => (
              <li key={punkt} className="flex gap-3 text-foreground/90">
                <span className="mt-1 text-accent">&#10003;</span>
                <span>{punkt}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-zinc-50/50 p-6">
          <p className="text-2xl font-semibold text-accent">
            {pkg.preis}
            {pkg.preisHinweis && (
              <span className="ml-1 text-base font-normal text-muted">
                {pkg.preisHinweis}
              </span>
            )}
          </p>
          <CalBookButton calLink={calLink} className="btn btn-primary mt-6 w-full">
            Jetzt buchen
          </CalBookButton>
          <p className="mt-3 text-center text-xs text-muted">
            Unverbindliches Erstgespräch über Cal.com
          </p>
        </aside>
      </div>

      <div className="mt-16 rounded-xl border border-border p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Termin direkt hier buchen</h2>
        <CalInlineEmbed calLink={calLink} />
      </div>
    </section>
  );
}
