import { useEffect, useRef, useState } from "react";

const colors = [
  ["Fond", "text-background"],
  ["Texte", "text-foreground"],
  ["Secondaire", "text-muted"],
  ["Accent", "text-accent"],
  ["Filet", "text-line"],
];

const palettes = ["orange", "violet", "emerald"];
const shades = [
  ["bg-orange-100", "bg-violet-100", "bg-emerald-100"],
  ["bg-orange-200", "bg-violet-200", "bg-emerald-200"],
  ["bg-orange-300", "bg-violet-300", "bg-emerald-300"],
  ["bg-orange-400", "bg-violet-400", "bg-emerald-400"],
  ["bg-orange-500", "bg-violet-500", "bg-emerald-500"],
  ["bg-orange-600", "bg-violet-600", "bg-emerald-600"],
  ["bg-orange-700", "bg-violet-700", "bg-emerald-700"],
  ["bg-orange-800", "bg-violet-800", "bg-emerald-800"],
  ["bg-orange-900", "bg-violet-900", "bg-emerald-900"],
];
const measures = [
  ["Titre du héros", "h1"],
  ["Titre de section", "#palette h2"],
  ["Corps du texte", "#typographie p"],
  ["Libellé", "#role"],
];

function Heading({ numeral, title }: { numeral: string; title: string }) {
  return (
    <h2 className="mb-9 flex items-center gap-4 font-display text-5xl leading-[1.07] tracking-tight xl:text-6xl 2xl:text-7xl 3xl:text-[5.25rem]">
      <span className="grid size-[2.25em] place-items-center rounded-full border border-accent/40 text-base tracking-normal text-accent md:text-lg lg:text-xl 2xl:text-2xl">
        {numeral}
      </span>
      {title}
    </h2>
  );
}

function Palette({ world }: { world: number }) {
  const swatches = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<string[]>([]);
  const palette = palettes[world];

  useEffect(() => {
    if (!swatches.current || document.documentElement.dataset.world !== String(world)) return;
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
              <span
                className={`mb-3 block h-24 border border-line bg-[oklab(from_currentColor_l_a_b)] ${color}`}
              />
              {name}
            </dt>
            <dd className="select-all font-mono text-xs leading-relaxed text-muted">
              {values[index]}
            </dd>
          </div>
        ))}
      </dl>
      <figure className="mt-10 font-mono text-sm">
        <figcaption className="mb-3 capitalize">{palette}</figcaption>
        <div className="flex">
          {shades.map((shade, index) => (
            <div key={shade[world]} className="flex-1 text-center text-xs text-muted md:text-sm">
              <span className={`mb-2 block h-14 ${shade[world]}`} />
              {(index + 1) * 100}
            </div>
          ))}
        </div>
      </figure>
    </section>
  );
}

function Measurements() {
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
    <section id="mesures" className="border-t border-line py-section">
      <Heading numeral="III" title="Mesures" />
      <table className="w-full text-left max-md:text-sm">
        <caption className="mb-6 text-left text-muted">Tailles sur cet écran</caption>
        <tbody>
          {measures.map(([title], i) => (
            <tr key={title} className="border-t border-line">
              <th scope="row" className="py-4 font-normal">
                {title}
              </th>
              <td className="text-right font-mono text-accent">
                {sizes[i] ? `${sizes[i]}rem` : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <a className="mt-8 inline-block hover:text-accent" href="#haut">
        Haut de page ↑
      </a>
    </section>
  );
}

export function ThemeSamples({ world }: { world: number }) {
  return (
    <div className="px-gutter">
      <div className="mx-auto max-w-content">
        <Palette world={world} />
        <section id="typographie" className="border-t border-line py-section">
          <Heading numeral="II" title="Typographie" />
          <div className="mb-5 font-display text-4xl leading-none tracking-tight lg:text-5xl xl:text-6xl 2xl:text-7xl">
            Cormorant <em className="text-accent">Garamond</em>
          </div>
          <p className="max-w-reading leading-relaxed text-muted">
            DM Sans accompagne la lecture et la navigation. Les titres en Cormorant Garamond
            associent le romain et l’italique. DM Mono distingue les valeurs techniques.
          </p>
          <div className="mt-6 font-mono text-accent">DM Mono / 0123456789</div>
        </section>
        <Measurements />
      </div>
    </div>
  );
}
