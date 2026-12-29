export function Heading({ numeral, title }: { numeral: string; title: string }) {
  return (
    <h2 className="mb-9 flex items-center gap-4 font-display text-5xl leading-[1.07] tracking-tight xl:text-6xl 2xl:text-7xl 3xl:text-[5.25rem]">
      <span className="grid size-[2.25em] place-items-center rounded-full border border-primary/40 text-base tracking-normal text-primary md:text-lg lg:text-xl 2xl:text-2xl">
        {numeral}
      </span>
      {title}
    </h2>
  );
}
