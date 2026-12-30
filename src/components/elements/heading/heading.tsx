export function Heading({ numeral, title }: { numeral: string; title: string }) {
  return (
    <h2 className="mb-9 flex items-center gap-4 font-display text-5xl tracking-tight xl:text-6xl 2xl:text-7xl">
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/40 text-base tracking-normal text-primary md:size-10 md:text-lg lg:size-12 lg:text-xl 2xl:size-14 2xl:text-2xl">
        {numeral}
      </span>
      {title}
    </h2>
  );
}
