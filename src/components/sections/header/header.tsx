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
    <header className="relative flex min-h-16 items-center justify-between border-b border-line md:min-h-20 xl:min-h-24 2xl:min-h-28">
      <UnstyledLink
        href="#top"
        className="flex items-center gap-2 font-display text-3xl leading-none font-bold tracking-tighter lg:text-4xl 2xl:text-5xl"
      >
        <Image src={world.mark} unoptimized alt="" className="h-auto w-14 lg:w-16 2xl:w-20" />
        Sygix
      </UnstyledLink>
      <nav aria-label="Thème" className="flex gap-4 max-md:text-sm lg:gap-10 xl:gap-14 2xl:gap-16">
        {links.map(({ numeral, label, href }) => (
          <UnstyledLink
            key={href}
            href={href}
            className="flex min-h-11 items-center gap-2.5 hover:text-primary max-md:last:hidden"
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
