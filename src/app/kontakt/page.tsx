import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktiere mich für eine unverbindliche Local-SEO-Beratung.",
};

export default function KontaktPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Kontakt
      </h1>
      <p className="mt-4 text-muted">
        Schreib mir kurz dein Anliegen – ich melde mich in der Regel innerhalb
        eines Werktages bei dir.
      </p>

      <div className="mt-10">
        <ContactForm />
      </div>
    </section>
  );
}
