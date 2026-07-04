"use server";

import { createServiceRoleClient } from "@/lib/supabase/server";
import { isBlank, isValidEmail } from "@/lib/validation";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name");
  const email = formData.get("email");
  const unternehmen = formData.get("unternehmen");
  const nachricht = formData.get("nachricht");

  if (isBlank(name) || isBlank(email) || isBlank(nachricht)) {
    return {
      status: "error",
      message: "Bitte fülle Name, E-Mail und Nachricht aus.",
    };
  }

  if (typeof email !== "string" || !isValidEmail(email)) {
    return {
      status: "error",
      message: "Bitte gib eine gültige E-Mail-Adresse an.",
    };
  }

  const supabase = createServiceRoleClient();

  const { error } = await supabase.from("contact_submissions").insert({
    name: (name as string).trim(),
    email: email.trim(),
    unternehmen: typeof unternehmen === "string" ? unternehmen.trim() || null : null,
    nachricht: (nachricht as string).trim(),
  });

  if (error) {
    console.error("Fehler beim Speichern der Kontaktanfrage:", error);
    return {
      status: "error",
      message:
        "Deine Nachricht konnte nicht gespeichert werden. Bitte versuche es später erneut.",
    };
  }

  return {
    status: "success",
    message: "Danke für deine Nachricht! Ich melde mich so schnell wie möglich bei dir.",
  };
}
