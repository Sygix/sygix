"use client";

import { useEffect, useState } from "react";
import { Cover } from "./cover";
import { worlds } from "./hero";
import { ThemeSamples } from "./theme-samples";

function applyWorld(index: number) {
  document.documentElement.dataset.world = String(index);
}

export function ThemePreview() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem("sygix-world"));
      if (worlds[saved]) {
        applyWorld(saved);
        setActive(saved);
      }
    } catch {}
  }, []);

  function changeWorld(index: number) {
    applyWorld(index);
    setActive(index);
    try {
      sessionStorage.setItem("sygix-world", String(index));
    } catch {}
  }

  return (
    <main id="haut">
      <Cover active={active} onChange={changeWorld} />
      <ThemeSamples world={active} />
    </main>
  );
}
