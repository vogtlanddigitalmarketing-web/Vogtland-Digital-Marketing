import type { Metadata } from "next";
import OnboardingForm from "./OnboardingForm";

export const metadata: Metadata = {
  title: "Kunden-Onboarding",
  description:
    "Sende mir die wichtigsten Informationen für dein Google-Business-Profil.",
};

export default function OnboardingPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Kunden-Onboarding
      </h1>
      <p className="mt-4 text-muted">
        Damit ich dein Google-Business-Profil schnell und korrekt einrichten
        kann, brauche ich ein paar Informationen zu deinem Unternehmen. Das
        dauert nur wenige Minuten.
      </p>

      <div className="mt-10">
        <OnboardingForm />
      </div>
    </section>
  );
}
