"use client";

import { EachWorld, Heading } from "@components/elements";
import { clsxm } from "@lib/clsxm";
import { useWorldStore } from "@stores/world";
import { useEffect, useRef, useState } from "react";

const colors = [
  ["Fond", "bg-background"],
  ["Texte", "bg-foreground"],
  ["Secondaire", "bg-secondary"],
  ["Primaire", "bg-primary"],
  ["Filet", "bg-line"],
];

const shades = [
  "code:bg-orange-100 ia:bg-violet-100 web3:bg-emerald-100",
  "code:bg-orange-200 ia:bg-violet-200 web3:bg-emerald-200",
  "code:bg-orange-300 ia:bg-violet-300 web3:bg-emerald-300",
  "code:bg-orange-400 ia:bg-violet-400 web3:bg-emerald-400",
  "code:bg-orange-500 ia:bg-violet-500 web3:bg-emerald-500",
  "code:bg-orange-600 ia:bg-violet-600 web3:bg-emerald-600",
  "code:bg-orange-700 ia:bg-violet-700 web3:bg-emerald-700",
  "code:bg-orange-800 ia:bg-violet-800 web3:bg-emerald-800",
  "code:bg-orange-900 ia:bg-violet-900 web3:bg-emerald-900",
];

export function Palette() {
  const world = useWorldStore((state) => state.world);
  const swatches = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<string[]>([]);

  useEffect(() => {
    if (!swatches.current || document.documentElement.dataset.world !== world) return;
    const samples = swatches.current.querySelectorAll("dt span");
    setValues(Array.from(samples, (sample) => getComputedStyle(sample).backgroundColor));
  }, [world]);

  return (
    <section id="palette" className="py-section">
      <Heading numeral="I" title="Palette" />
      <dl ref={swatches} className="grid grid-cols-2 gap-4 xs:grid-cols-3 lg:grid-cols-5">
        {colors.map(([name, color], index) => (
          <div key={name}>
            <dt>
              <span className={clsxm("mb-3 block h-24 border border-line", color)} />
              {name}
            </dt>
            <dd className="select-all font-mono text-xs leading-relaxed text-secondary">
              {values[index]}
            </dd>
          </div>
        ))}
      </dl>
      <figure className="mt-10 font-mono text-sm">
        <figcaption className="mb-3">
          <EachWorld>{({ palette }) => palette}</EachWorld>
        </figcaption>
        <div className="flex">
          {shades.map((shade, index) => (
            <div key={shade} className="flex-1 text-center text-xs text-secondary md:text-sm">
              <span className={clsxm("mb-2 block h-14", shade)} />
              {(index + 1) * 100}
            </div>
          ))}
        </div>
      </figure>
    </section>
  );
}
