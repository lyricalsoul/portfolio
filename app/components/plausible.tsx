"use client";

import { useEffect } from "react";

export function Plausible() {
  useEffect(() => {
    import("@plausible-analytics/tracker").then(({ init }) => {
      init({
        domain: "lyricalsoul.io",
        endpoint: "https://plausible.lyricalsoul.io/api/event",
      });
    });
  }, []);

  return null;
}
