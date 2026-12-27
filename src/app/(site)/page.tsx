"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import forgeMark from "./art/embleme-forge.webp";
import iaMark from "./art/embleme-ia.webp";
import web3Mark from "./art/embleme-web3.webp";
import forge from "./art/hero-forge.webp";
import ia from "./art/hero-ia.webp";
import web3 from "./art/hero-web3.webp";
import { ThemeSamples } from "./theme-samples";

const worlds = [
  {
    name: "Code",
    mark: forgeMark,
    image: forge,
    role: "Sygix · Développeur full-stack",
    title: ["Artisan", "du code."],
    intro:
      "Je développe des sites et des applications sur mesure. Le code que je livre, je veux avoir plaisir à le rouvrir dans six mois.",
  },
  {
    name: "IA",
    mark: iaMark,
    image: ia,
    role: "Intelligence artificielle",
    title: ["L’art du", "dialogue."],
    intro:
      "Je conçois mes applications avec des agents IA. Ils proposent des architectures, codent et se relisent. Je décide de ce qu’on garde.",
  },
  {
    name: "Web3",
    mark: web3Mark,
    image: web3,
    role: "Web décentralisé",
    title: ["Un Web libre", "entre nos mains."],
    intro:
      "Si mon serveur s’éteint demain, j’aimerais que tu puisses encore lire ces mots. Et même héberger ce site à ton tour.",
  },
];

function applyWorld(index: number) {
  document.documentElement.dataset.world = String(index);
}

export default function Home() {
  const [active, setActive] = useState(0);
  const world = worlds[active];

  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem("sygix-world"));
      if (worlds[saved]) {
        applyWorld(saved);
        setActive(saved);
      }
    } catch {
      // Session storage is optional in private browsing.
    }
  }, []);

  function changeWorld(index: number) {
    applyWorld(index);
    setActive(index);
    try {
      sessionStorage.setItem("sygix-world", String(index));
    } catch {
      // The selected world remains active on this page.
    }
  }

  return (
    <main id="haut">
      <div className="cover px-gutter">
        <div className="mx-auto flex min-h-svh max-w-shell flex-col">
          <header className="rule flex min-h-nav items-center justify-between border-b border-line">
            <a
              href="#haut"
              className="flex items-center gap-[0.22em] font-display text-brand font-bold"
            >
              <Image src={world.mark} unoptimized alt="" className="h-auto w-[1.9em]" />
              Sygix
            </a>
            <nav aria-label="Thème" className="flex gap-column compact:gap-4 mobile:text-sm">
              <a href="#palette">
                <span>I</span> Palette
              </a>
              <a href="#typographie">
                <span>II</span> Typographie
              </a>
              <a href="#mesures" className="mobile:hidden">
                <span>III</span> Mesures
              </a>
            </nav>
          </header>
          <div className="stage relative flex flex-1 items-center">
            <div className="engraving size-illustration shrink-0" aria-hidden="true">
              <Image src={world.image} alt="" unoptimized loading="eager" className="size-full" />
            </div>
            <div className="copy relative mobile:text-center">
              <div aria-live="polite" aria-atomic="true">
                <p className="flex items-center gap-3 text-label font-bold text-accent uppercase mobile:justify-center mobile:gap-2">
                  <span className="symbol sun size-6 mobile:size-4" aria-hidden="true" />
                  {world.role}
                </p>
                <h1 className="font-display text-hero">
                  {world.title[0]} <em className="tracking-italic text-accent">{world.title[1]}</em>
                </h1>
                <p className="max-w-[23em] text-intro text-pretty text-muted mobile:mx-auto mobile:max-w-[27em] mobile:text-balance">
                  {world.intro}
                </p>
              </div>
              <div className="actions flex items-center mobile:justify-center compact:text-sm">
                <a
                  className="cta flex min-h-cta items-center gap-2.5 bg-accent px-6 font-bold text-on-accent compact:px-4"
                  href="#palette"
                >
                  <span className="symbol tiles size-5" aria-hidden="true" />
                  Voir la palette
                </a>
                <a
                  className="flex min-h-target items-center gap-2.5 hover:text-accent"
                  href="https://github.com/Sygix"
                >
                  <span className="symbol github size-5" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
          <div className="rule switcher border-t border-line">
            <fieldset
              aria-label="Univers"
              className="mx-auto flex h-full max-w-[670px] justify-between"
            >
              {worlds.map(({ name }, index) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={active === index}
                  onClick={() => changeWorld(index)}
                  className="relative flex min-h-target items-center justify-center gap-2.5 text-muted hover:text-accent aria-pressed:text-accent desktop:flex-1 desktop:text-lg mobile:text-sm"
                >
                  <span className="symbol size-7 mobile:size-5" aria-hidden="true" />
                  {name}
                </button>
              ))}
            </fieldset>
          </div>
        </div>
      </div>
      <ThemeSamples world={active} />
    </main>
  );
}
