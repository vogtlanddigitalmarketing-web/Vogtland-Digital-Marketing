"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CALCOM_DEFAULT_LINK } from "@/lib/calcom";

type CalBookButtonProps = {
  calLink?: string;
  children: React.ReactNode;
  className?: string;
};

// Öffnet die Cal.com-Buchung als Popup-Embed (kein Seitenwechsel nötig).
export default function CalBookButton({
  calLink = CALCOM_DEFAULT_LINK,
  children,
  className,
}: CalBookButtonProps) {
  useEffect(() => {
    (async function initCal() {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#548f73" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <button type="button" data-cal-link={calLink} className={className}>
      {children}
    </button>
  );
}
