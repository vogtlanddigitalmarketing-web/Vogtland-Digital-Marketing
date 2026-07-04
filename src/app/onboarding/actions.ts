"use server";

import { createServiceRoleClient } from "@/lib/supabase/server";
import { isBlank, isValidEmail } from "@/lib/validation";
import { WEEKDAYS, type OpeningHours } from "@/lib/content/weekdays";

export type OnboardingFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const MAX_LOGO_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function buildOpeningHours(formData: FormData): OpeningHours {
  const oeffnungszeiten = {} as OpeningHours;

  for (const day of WEEKDAYS) {
    const geschlossen = formData.get(`geschlossen_${day}`) === "on";
    if (geschlossen) {
      oeffnungszeiten[day] = { geschlossen: true };
    } else {
      const von = String(formData.get(`von_${day}`) ?? "").trim();
      const bis = String(formData.get(`bis_${day}`) ?? "").trim();
      oeffnungszeiten[day] = { geschlossen: false, von, bis };
    }
  }

  return oeffnungszeiten;
}

export async function submitOnboarding(
  _prevState: OnboardingFormState,
  formData: FormData
): Promise<OnboardingFormState> {
  const firmenname = formData.get("firmenname");
  const branche = formData.get("branche");
  const strasse = formData.get("strasse");
  const plz = formData.get("plz");
  const ort = formData.get("ort");
  const telefon = formData.get("telefon");
  const website = formData.get("website");
  const email = formData.get("email");
  const kurzbeschreibung = formData.get("kurzbeschreibung");
  const leistungen = formData.get("leistungen");
  const googleProfilVorhanden = formData.get("google_profil_vorhanden") === "ja";
  const googleProfilLink = formData.get("google_profil_link");
  const logo = formData.get("logo");

  const requiredFields = [
    firmenname,
    branche,
    strasse,
    plz,
    ort,
    telefon,
    email,
    kurzbeschreibung,
    leistungen,
  ];

  if (requiredFields.some(isBlank)) {
    return {
      status: "error",
      message: "Bitte fülle alle Pflichtfelder (*) aus.",
    };
  }

  if (typeof email !== "string" || !isValidEmail(email)) {
    return {
      status: "error",
      message: "Bitte gib eine gültige E-Mail-Adresse an.",
    };
  }

  if (googleProfilVorhanden && isBlank(googleProfilLink)) {
    return {
      status: "error",
      message:
        "Bitte gib den Link zu deinem bestehenden Google-Business-Profil an.",
    };
  }

  const supabase = createServiceRoleClient();

  let logoPfad: string | null = null;

  if (logo instanceof File && logo.size > 0) {
    if (logo.size > MAX_LOGO_SIZE_BYTES) {
      return {
        status: "error",
        message: "Das Logo/Foto darf maximal 5 MB groß sein.",
      };
    }
    if (!logo.type.startsWith("image/")) {
      return {
        status: "error",
        message: "Bitte lade eine Bilddatei (JPG, PNG, ...) hoch.",
      };
    }

    const fileExt = logo.name.split(".").pop() ?? "jpg";
    const path = `${crypto.randomUUID()}.${fileExt}`;
    const buffer = Buffer.from(await logo.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("onboarding-uploads")
      .upload(path, buffer, { contentType: logo.type });

    if (uploadError) {
      console.error("Fehler beim Logo-Upload:", uploadError);
      return {
        status: "error",
        message: "Das Logo konnte nicht hochgeladen werden. Bitte versuche es erneut.",
      };
    }

    logoPfad = path;
  }

  const { error } = await supabase.from("client_onboarding").insert({
    firmenname: String(firmenname).trim(),
    branche: String(branche).trim(),
    strasse: String(strasse).trim(),
    plz: String(plz).trim(),
    ort: String(ort).trim(),
    telefon: String(telefon).trim(),
    website: typeof website === "string" && website.trim() ? website.trim() : null,
    email: (email as string).trim(),
    oeffnungszeiten: buildOpeningHours(formData),
    kurzbeschreibung: String(kurzbeschreibung).trim(),
    leistungen: String(leistungen).trim(),
    logo_pfad: logoPfad,
    google_profil_vorhanden: googleProfilVorhanden,
    google_profil_link:
      googleProfilVorhanden && typeof googleProfilLink === "string"
        ? googleProfilLink.trim()
        : null,
  });

  if (error) {
    console.error("Fehler beim Speichern des Onboardings:", error);
    return {
      status: "error",
      message: "Deine Angaben konnten nicht gespeichert werden. Bitte versuche es später erneut.",
    };
  }

  return {
    status: "success",
    message:
      "Danke! Deine Angaben wurden übermittelt. Ich melde mich, sobald dein Google-Business-Profil eingerichtet ist.",
  };
}
