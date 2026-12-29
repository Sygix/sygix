"use client";

import { useEffect, useState } from "react";
import { Cover } from "./components/cover";
import { worlds } from "./components/hero";
import { ThemeSamples } from "./components/theme-samples";

function applyWorld(index: number) {
  document.documentElement.dataset.world = String(index);
}

export default function Home() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem("sygix-world"));
      if (worlds[saved]) {
        applyWorld(saved);
        setActive(saved);
      }
    } catch {
      // Le stockage de session peut être bloqué en navigation privée.
    }
  }, []);

  function changeWorld(index: number) {
    applyWorld(index);
    setActive(index);
    try {
      sessionStorage.setItem("sygix-world", String(index));
    } catch {
      // L’univers choisi reste actif sur cette page.
    }
  }

  return (
    <main id="haut">
      <Cover active={active} onChange={changeWorld} />
      <ThemeSamples world={active} />
    </main>
  );
}
