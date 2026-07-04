"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CALCOM_DEFAULT_LINK } from "@/lib/calcom";

type CalInlineEmbedProps = {
  calLink?: string;
};

// Bettet den vollen Cal.com-Buchungskalender direkt in die Seite ein.
export default function CalInlineEmbed({
  calLink = CALCOM_DEFAULT_LINK,
}: CalInlineEmbedProps) {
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
    <Cal
      calLink={calLink}
      style={{ width: "100%", height: "100%", minHeight: "600px" }}
      config={{ layout: "month_view" }}
    />
  );
}
