import { useEffect, useState } from "react";

const colors = [
  ["Fond", "background"],
  ["Texte", "foreground"],
  ["Secondaire", "muted"],
  ["Accent", "accent"],
  ["Filet", "line"],
];

const measures = [
  ["Titre du héros", "h1", "text-hero"],
  ["Titre de section", "#palette h2", "text-section"],
  ["Corps du texte", "#typographie p", "text-body"],
  ["Libellé", ".copy p", "text-label"],
];

function Heading({ numeral, title }: { numeral: string; title: string }) {
  return (
    <h2 className="mb-9 flex items-center gap-4 font-display text-section">
      <span className="grid size-medallion place-items-center rounded-full border border-accent/40 text-roman tracking-normal text-accent">
        {numeral}
      </span>
      {title}
    </h2>
  );
}

export function ThemeSamples({ world }: { world: number }) {
  const [values, setValues] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.world !== String(world)) return;
    const css = getComputedStyle(root);
    setValues(colors.map(([, key]) => css.getPropertyValue(`--color-${key}`).trim().toUpperCase()));

    function measure() {
      setSizes(
        measures.map(([, selector]) => {
          const element = document.querySelector(selector);
          return element ? getComputedStyle(element).fontSize : "";
        }),
      );
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [world]);

  return (
    <div className="px-gutter">
      <div className="mx-auto max-w-content">
        <section id="palette" className="py-section">
          <Heading numeral="I" title="Palette" />
          <dl className="grid grid-cols-5 gap-4 mobile:grid-cols-2">
            {colors.map(([name, key], index) => (
              <div key={key}>
                <dt>
                  <span
                    className="mb-3 block h-24 border border-line"
                    style={{ background: `var(--color-${key})` }}
                  />
                  {name}
                </dt>
                <dd className="select-all font-mono text-sm text-muted">{values[index]}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex" aria-label="Gamme de gravure" role="img">
            {Array.from({ length: 9 }, (_, i) => `--color-tone-${i}`).map((tone) => (
              <span className="h-14 flex-1" key={tone} style={{ background: `var(${tone})` }} />
            ))}
          </div>
        </section>
        <section id="typographie" className="border-t border-line py-section">
          <Heading numeral="II" title="Typographie" />
          <div className="mb-5 font-display text-showcase leading-none tracking-tight">
            Cormorant <em className="text-accent">Garamond</em>
          </div>
          <p className="max-w-reading text-body text-muted">
            DM Sans accompagne la lecture et la navigation. Les titres en Cormorant Garamond
            associent le romain et l’italique. DM Mono distingue les valeurs techniques.
          </p>
          <div className="mt-6 font-mono text-accent">DM Mono / 0123456789</div>
        </section>
        <section id="mesures" className="border-t border-line py-section">
          <Heading numeral="III" title="Mesures" />
          <table className="w-full text-left mobile:text-sm">
            <caption className="mb-6 text-left text-muted">Tailles sur cet écran</caption>
            <tbody>
              {measures.map(([title, , utility], i) => (
                <tr key={utility} className="border-t border-line">
                  <th scope="row" className="py-4 font-normal">
                    {title}
                  </th>
                  <td className="font-mono text-muted">{utility}</td>
                  <td className="text-right font-mono text-accent">{sizes[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a className="mt-8 inline-block hover:text-accent" href="#haut">
            Haut de page ↑
          </a>
        </section>
      </div>
    </div>
  );
}
