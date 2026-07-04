// Zentrale Cal.com-Konfiguration. NEXT_PUBLIC_ Variablen sind bewusst öffentlich,
// da sie nur den Booking-Link zusammensetzen (keine Geheimnisse).
export const CALCOM_USERNAME =
  process.env.NEXT_PUBLIC_CALCOM_USERNAME ?? "dein-cal-username";

export const CALCOM_DEFAULT_EVENT_SLUG =
  process.env.NEXT_PUBLIC_CALCOM_DEFAULT_EVENT_SLUG ?? "kostenlose-analyse";

export const CALCOM_DEFAULT_LINK = `${CALCOM_USERNAME}/${CALCOM_DEFAULT_EVENT_SLUG}`;

export function calLinkFor(eventSlug?: string) {
  return `${CALCOM_USERNAME}/${eventSlug ?? CALCOM_DEFAULT_EVENT_SLUG}`;
}
