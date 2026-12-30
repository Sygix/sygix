"use client";

import { Heading } from "@components/elements";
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

const shades = {
  orange: [
    "bg-orange-100",
    "bg-orange-200",
    "bg-orange-300",
    "bg-orange-400",
    "bg-orange-500",
    "bg-orange-600",
    "bg-orange-700",
    "bg-orange-800",
    "bg-orange-900",
  ],
  violet: [
    "bg-violet-100",
    "bg-violet-200",
    "bg-violet-300",
    "bg-violet-400",
    "bg-violet-500",
    "bg-violet-600",
    "bg-violet-700",
    "bg-violet-800",
    "bg-violet-900",
  ],
  emerald: [
    "bg-emerald-100",
    "bg-emerald-200",
    "bg-emerald-300",
    "bg-emerald-400",
    "bg-emerald-500",
    "bg-emerald-600",
    "bg-emerald-700",
    "bg-emerald-800",
    "bg-emerald-900",
  ],
};

export function Palette() {
  const { id, palette } = useWorldStore((state) => state.world);
  const swatches = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<string[]>([]);

  useEffect(() => {
    if (!swatches.current || document.documentElement.dataset.world !== String(id)) return;
    const samples = swatches.current.querySelectorAll("dt span");
    setValues(Array.from(samples, (sample) => getComputedStyle(sample).backgroundColor));
  }, [id]);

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
        <figcaption className="mb-3 capitalize">{palette}</figcaption>
        <div className="flex">
          {shades[palette].map((shade, index) => (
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
