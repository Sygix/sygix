"use client";

import { Heading, UnderlinedText, UnstyledLink } from "@components/elements";
import { useEffect, useState } from "react";

const measures = [
  ["Titre du héros", "h1"],
  ["Titre de section", "#palette h2"],
  ["Corps du texte", "#typography p"],
  ["Libellé", "#role"],
];

export function Measurements() {
  const [sizes, setSizes] = useState<number[]>([]);

  useEffect(() => {
    const elements = measures.map(([, selector]) => document.querySelector(selector));
    function measure() {
      const base = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      setSizes(
        elements.map((el) => (el ? Number.parseFloat(getComputedStyle(el).fontSize) / base : 0)),
      );
    }

    const observer = new ResizeObserver(measure);
    for (const element of elements) {
      if (element) observer.observe(element);
    }
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <section id="measurements" className="border-t border-line py-section">
      <Heading numeral="III" title="Mesures" />
      <table className="w-full text-left max-md:text-sm">
        <caption className="mb-6 text-left text-secondary">Tailles sur cet écran</caption>
        <tbody>
          {measures.map(([title], i) => (
            <tr key={title} className="border-t border-line">
              <th scope="row" className="py-4 font-normal">
                {title}
              </th>
              <td className="text-right font-mono text-primary">
                {sizes[i] ? `${sizes[i]}rem` : "…"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <UnstyledLink className="mt-8 inline-block" href="#top">
        <UnderlinedText underline="hover" className="hover:text-primary">
          Haut de page ↑
        </UnderlinedText>
      </UnstyledLink>
    </section>
  );
}
