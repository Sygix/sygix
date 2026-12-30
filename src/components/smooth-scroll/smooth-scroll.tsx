"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    function update() {
      lenis?.destroy();
      lenis = reducedMotion.matches
        ? undefined
        : new Lenis({
            autoRaf: true,
            anchors: true,
            allowNestedScroll: true,
            smoothKeyboard: true,
            stopInertiaOnNavigate: true,
          });
    }

    function stopOnTraverse({ navigationType }: NavigateEvent) {
      if (navigationType === "traverse") lenis?.reset();
    }

    update();
    reducedMotion.addEventListener("change", update);
    window.navigation?.addEventListener("navigate", stopOnTraverse);
    return () => {
      reducedMotion.removeEventListener("change", update);
      window.navigation?.removeEventListener("navigate", stopOnTraverse);
      lenis?.destroy();
    };
  }, []);

  return null;
}
