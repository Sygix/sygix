import { RuleEnds, UnstyledLink } from "@components/elements";
import { useWorldStore } from "@stores/world";
import Image from "next/image";

const links = [
  { numeral: "I", label: "Palette", href: "#palette" },
  { numeral: "II", label: "Typographie", href: "#typography" },
  { numeral: "III", label: "Mesures", href: "#measurements" },
];

export function Header() {
  const world = useWorldStore((state) => state.world);

  return (
    <header className="relative flex min-h-17.5 items-center justify-between border-b border-line md:min-h-[clamp(5.25rem,7vw,7.25rem)]">
      <UnstyledLink
        href="#top"
        className="flex items-center gap-[0.22em] font-display text-[1.75rem] leading-none font-bold tracking-tighter md:text-[2rem] lg:text-4xl 2xl:text-[2.5rem]"
      >
        <Image src={world.mark} unoptimized alt="" className="h-auto w-[1.9em]" />
        Sygix
      </UnstyledLink>
      <nav aria-label="Thème" className="flex gap-4 max-md:text-sm lg:gap-[min(4vw,4.375rem)]">
        {links.map(({ numeral, label, href }) => (
          <UnstyledLink
            key={href}
            href={href}
            className="flex min-h-target items-center gap-[0.6rem] hover:text-primary max-md:last:hidden"
          >
            <span className="hidden font-display text-primary md:inline">{numeral}</span>
            {label}
          </UnstyledLink>
        ))}
      </nav>
      <RuleEnds edge="bottom" />
    </header>
  );
}
