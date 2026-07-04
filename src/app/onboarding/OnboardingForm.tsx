"use client";

import { useActionState, useState } from "react";
import { submitOnboarding, type OnboardingFormState } from "./actions";
import { WEEKDAYS } from "@/lib/content/weekdays";

const initialState: OnboardingFormState = { status: "idle" };

const DEFAULT_CLOSED_DAYS = new Set(["Samstag", "Sonntag"]);

const inputClass =
  "mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:bg-zinc-100 disabled:text-muted";

export default function OnboardingForm() {
  const [state, formAction, isPending] = useActionState(
    submitOnboarding,
    initialState
  );
  const [closedDays, setClosedDays] = useState<Set<string>>(
    new Set(DEFAULT_CLOSED_DAYS)
  );
  const [hasGoogleProfile, setHasGoogleProfile] = useState<"ja" | "nein">(
    "nein"
  );

  function toggleClosed(day: string) {
    setClosedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) {
        next.delete(day);
      } else {
        next.add(day);
      }
      return next;
    });
  }

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-border bg-accent-soft p-6 text-foreground">
        <p className="font-medium">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-10" noValidate>
      {/* Unternehmensdaten */}
      <fieldset className="space-y-5">
        <legend className="text-lg font-semibold">Unternehmensdaten</legend>

        <div>
          <label htmlFor="firmenname" className="block text-sm font-medium">
            Firmenname *
          </label>
          <input id="firmenname" name="firmenname" type="text" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="branche" className="block text-sm font-medium">
            Branche / Kategorie *
          </label>
          <input
            id="branche"
            name="branche"
            type="text"
            placeholder="z.B. Friseursalon, Restaurant, Handwerksbetrieb"
            required
            className={inputClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="strasse" className="block text-sm font-medium">
              Straße & Hausnummer *
            </label>
            <input id="strasse" name="strasse" type="text" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="plz" className="block text-sm font-medium">
              PLZ *
            </label>
            <input id="plz" name="plz" type="text" required className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="ort" className="block text-sm font-medium">
            Ort *
          </label>
          <input id="ort" name="ort" type="text" required className={inputClass} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="telefon" className="block text-sm font-medium">
              Telefonnummer *
            </label>
            <input id="telefon" name="telefon" type="tel" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              E-Mail *
            </label>
            <input id="email" name="email" type="email" required className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="website" className="block text-sm font-medium">
            Website
          </label>
          <input
            id="website"
            name="website"
            type="text"
            placeholder="https://..."
            className={inputClass}
          />
        </div>
      </fieldset>

      {/* Öffnungszeiten */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">Öffnungszeiten</legend>
        <div className="space-y-3">
          {WEEKDAYS.map((day) => {
            const closed = closedDays.has(day);
            return (
              <div
                key={day}
                className="flex flex-col gap-3 rounded-md border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="w-28 shrink-0 text-sm font-medium">{day}</span>

                <label className="flex items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    name={`geschlossen_${day}`}
                    checked={closed}
                    onChange={() => toggleClosed(day)}
                  />
                  Geschlossen
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    name={`von_${day}`}
                    defaultValue="09:00"
                    disabled={closed}
                    className={`${inputClass} mt-0 w-32`}
                  />
                  <span className="text-muted">bis</span>
                  <input
                    type="time"
                    name={`bis_${day}`}
                    defaultValue="18:00"
                    disabled={closed}
                    className={`${inputClass} mt-0 w-32`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* Beschreibung */}
      <fieldset className="space-y-5">
        <legend className="text-lg font-semibold">Über dein Unternehmen</legend>

        <div>
          <label htmlFor="kurzbeschreibung" className="block text-sm font-medium">
            Kurzbeschreibung *
          </label>
          <textarea
            id="kurzbeschreibung"
            name="kurzbeschreibung"
            rows={4}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="leistungen" className="block text-sm font-medium">
            Wichtigste Leistungen / Produkte *
          </label>
          <textarea id="leistungen" name="leistungen" rows={4} required className={inputClass} />
        </div>

        <div>
          <label htmlFor="logo" className="block text-sm font-medium">
            Logo oder Foto (optional)
          </label>
          <input
            id="logo"
            name="logo"
            type="file"
            accept="image/*"
            className="mt-1 block w-full text-sm"
          />
          <p className="mt-1 text-xs text-muted">JPG oder PNG, max. 5 MB.</p>
        </div>
      </fieldset>

      {/* Google-Business-Profil */}
      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold">Google-Business-Profil</legend>
        <p className="text-sm text-muted">
          Existiert bereits ein Google-Unternehmensprofil für dein Unternehmen?
        </p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="google_profil_vorhanden"
              value="ja"
              checked={hasGoogleProfile === "ja"}
              onChange={() => setHasGoogleProfile("ja")}
            />
            Ja
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="google_profil_vorhanden"
              value="nein"
              checked={hasGoogleProfile === "nein"}
              onChange={() => setHasGoogleProfile("nein")}
            />
            Nein
          </label>
        </div>

        {hasGoogleProfile === "ja" && (
          <div>
            <label htmlFor="google_profil_link" className="block text-sm font-medium">
              Link zum bestehenden Profil *
            </label>
            <input
              id="google_profil_link"
              name="google_profil_link"
              type="text"
              placeholder="https://g.page/..."
              className={inputClass}
            />
          </div>
        )}
      </fieldset>

      {state.status === "error" && (
        <p className="text-sm text-red-600">{state.message}</p>
      )}

      <button type="submit" disabled={isPending} className="btn btn-primary w-full sm:w-auto">
        {isPending ? "Wird gesendet..." : "Angaben übermitteln"}
      </button>
    </form>
  );
}
