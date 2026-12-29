import { Heading, Text } from "@components/elements";

export function Typography() {
  return (
    <section id="typography" className="border-t border-line py-section">
      <Heading numeral="II" title="Typographie" />
      <div className="mb-5 font-display text-4xl leading-none tracking-tight lg:text-5xl xl:text-6xl 2xl:text-7xl">
        Cormorant <em className="text-primary">Garamond</em>
      </div>
      <Text as="p" variant="secondary" className="max-w-reading leading-relaxed">
        DM Sans accompagne la lecture et la navigation. Les titres en Cormorant Garamond associent
        le romain et l’italique. DM Mono distingue les valeurs techniques.
      </Text>
      <div className="mt-6 font-mono text-primary">DM Mono / 0123456789</div>
    </section>
  );
}
