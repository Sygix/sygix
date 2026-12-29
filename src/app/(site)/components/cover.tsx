import Image from "next/image";
import { Hero, type World, worlds } from "./hero";
import { Icon } from "./site-icon";

type CoverProps = {
  active: number;
  onChange: (index: number) => void;
};

function Backdrop({ world }: { world: World }) {
  const light =
    world.name === "IA"
      ? "bg-[radial-gradient(ellipse_at_22%_55%,var(--color-white),transparent_55%),linear-gradient(120deg,transparent_35%,var(--color-primary)_360%)]"
      : "bg-radial-[ellipse_at_80%_60%] from-primary/8 to-transparent to-58%";

  const texture =
    world.name === "Web3"
      ? `text-primary/12 bg-size-[3.5rem_3.5rem]
         bg-[linear-gradient(to_right,currentColor_0.0625rem,transparent_0.0625rem),linear-gradient(to_bottom,currentColor_0.0625rem,transparent_0.0625rem)]
         mask-[radial-gradient(ellipse_at_85%_50%,black,transparent_75%)]`
      : `text-primary/15 bg-size-[0.4375rem_0.4375rem]
         bg-[radial-gradient(currentColor_0.0375rem,transparent_0.0625rem)]
         mask-[linear-gradient(120deg,black,transparent_20%_65%,black)]`;

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${light}`}>
      <div className={`size-full ${texture}`} />
    </div>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 9 9" className="size-2.25 fill-current" aria-hidden="true">
      <path d="M4 0h1v4h4v1H5v4H4V5H0V4h4z" />
    </svg>
  );
}

function RuleEnds({ edge }: { edge: "top" | "bottom" }) {
  const position = edge === "top" ? "top-0" : "top-full";

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 flex -translate-y-1/2 justify-between opacity-55 ${position}`}
    >
      <Cross />
      <Cross />
    </div>
  );
}

const links = [
  { numeral: "I", label: "Palette", href: "#palette" },
  { numeral: "II", label: "Typographie", href: "#typographie" },
  { numeral: "III", label: "Mesures", href: "#mesures" },
];

function Header({ world }: { world: World }) {
  return (
    <header className="relative flex min-h-17.5 items-center justify-between border-b border-line md:min-h-[clamp(5.25rem,7vw,7.25rem)]">
      <a
        href="#haut"
        className="flex items-center gap-[0.22em] font-display text-[1.75rem] leading-none font-bold tracking-tighter md:text-[2rem] lg:text-4xl 2xl:text-[2.5rem]"
      >
        <Image src={world.mark} unoptimized alt="" className="h-auto w-[1.9em]" />
        Sygix
      </a>
      <nav aria-label="Thème" className="flex gap-4 max-md:text-sm lg:gap-[min(4vw,4.375rem)]">
        {links.map(({ numeral, label, href }) => (
          <a
            key={href}
            href={href}
            className="flex min-h-target items-center gap-[0.6rem] hover:text-primary max-md:last:hidden"
          >
            <span className="hidden font-display text-primary md:inline">{numeral}</span>
            {label}
          </a>
        ))}
      </nav>
      <RuleEnds edge="bottom" />
    </header>
  );
}

function ActiveMarker() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.25 flex h-0.5 w-4/5 items-center justify-center bg-current shadow-[0_0_0.9375rem] shadow-primary/45"
    >
      <span className="size-2 rotate-45 bg-current shadow-[0_0_0.9375rem] shadow-primary/45" />
    </span>
  );
}

function WorldSwitcher({ active, onChange }: CoverProps) {
  return (
    <div className="relative h-[calc(4.75rem_+_env(safe-area-inset-bottom))] border-t border-line px-[3%] pb-[env(safe-area-inset-bottom)] md:h-[clamp(5.9375rem,12.7svh,9.0625rem)] md:px-0">
      <RuleEnds edge="top" />
      <fieldset
        aria-label="Univers"
        className="mx-auto flex h-full max-w-[41.875rem] justify-between"
      >
        {worlds.map(({ name, icon }, index) => (
          <button
            type="button"
            key={name}
            aria-pressed={active === index}
            onClick={() => onChange(index)}
            className="relative flex min-h-target items-center justify-center gap-2.5 text-sm text-secondary hover:text-primary aria-pressed:text-primary md:flex-1 md:text-lg"
          >
            {active === index && <ActiveMarker />}
            <Icon name={icon} className="size-5 md:size-7" />
            {name}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

export function Cover({ active, onChange }: CoverProps) {
  const world = worlds[active];

  return (
    <div className="relative isolate overflow-clip px-gutter">
      <Backdrop world={world} />
      <div className="mx-auto flex min-h-svh max-w-shell flex-col">
        <Header world={world} />
        <Hero world={world} />
        <WorldSwitcher active={active} onChange={onChange} />
      </div>
    </div>
  );
}
