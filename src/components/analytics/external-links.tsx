"use client";

import { track } from "@lib/track";
import { useEffect } from "react";

export function ExternalLinks() {
  useEffect(() => {
    function trackLink({ target, button }: MouseEvent) {
      if (button === 2 || !(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.protocol.startsWith("http") && link.origin !== location.origin) {
        track("external-link", { url: link.href });
      }
    }

    document.addEventListener("click", trackLink);
    document.addEventListener("auxclick", trackLink);
    return () => {
      document.removeEventListener("click", trackLink);
      document.removeEventListener("auxclick", trackLink);
    };
  }, []);

  return null;
}
