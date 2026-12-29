import Image from "next/image";
import forgeMark from "../assets/images/embleme-forge.webp";
import iaMark from "../assets/images/embleme-ia.webp";
import web3Mark from "../assets/images/embleme-web3.webp";
import forge from "../assets/images/hero-forge.webp";
import ia from "../assets/images/hero-ia.webp";
import web3 from "../assets/images/hero-web3.webp";
import { Icon } from "./site-icon";

export const worlds = [
  {
    name: "Code",
    icon: "anvil",
    mark: forgeMark,
    image: forge,
    role: "Sygix · Développeur full-stack",
    title: ["Artisan", "du code."],
    intro:
      "Je développe des sites et des applications sur mesure. Le code que je livre, je veux avoir plaisir à le rouvrir dans six mois.",
  },
  {
    name: "IA",
    icon: "eye",
    mark: iaMark,
    image: ia,
    role: "Intelligence artificielle",
    title: ["L’art du", "dialogue."],
    intro:
      "Je conçois mes applications avec des agents IA. Ils proposent des architectures, codent et se relisent. Je décide de ce qu’on garde.",
  },
  {
    name: "Web3",
    icon: "cube",
    mark: web3Mark,
    image: web3,
    role: "Web décentralisé",
    title: ["Un Web libre", "entre nos mains."],
    intro:
      "Si mon serveur s’éteint demain, j’aimerais que tu puisses encore lire ces mots. Et même héberger ce site à ton tour.",
  },
] as const;

export type World = (typeof worlds)[number];

function Engraving({ world }: { world: World }) {
  const placement = world.name === "IA" ? "-scale-x-100 md:left-[24%]" : "md:left-3/4";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative my-auto shrink-0 ${placement}
        size-[min(82vw,clamp(31svh,120svh_-_40rem,37svh),29.0625rem)]
        md:absolute md:top-1/2 md:my-0 md:size-[50vw] md:-translate-x-1/2 md:-translate-y-[49%]
        lg:size-[min(50vw,75svh,55.9375rem)]`}
    >
      <span className="absolute inset-[4%] -z-10 rounded-full border border-primary/19" />
      <span className="absolute inset-[2%] -z-10 rounded-full border border-dashed border-primary/19" />
      <Image
        src={world.image}
        alt=""
        unoptimized
        loading="eager"
        className="size-full mask-[linear-gradient(transparent,black_2%_90%,transparent),linear-gradient(to_right,transparent,black_5%_95%,transparent)] mask-intersect"
      />
    </div>
  );
}

function Title({ world }: { world: World }) {
  const isWeb3 = world.name === "Web3";
  const typography = isWeb3
    ? `text-5xl leading-[0.94] xs:text-6xl sm:text-7xl md:text-6xl md:leading-[0.95]
       lg:text-7xl xl:text-8xl 2xl:text-[7rem] 3xl:text-[7.5rem]`
    : `text-[3.5rem] leading-[1.06] xs:text-6xl sm:text-7xl md:text-8xl md:leading-[0.83]
       lg:text-[7rem] xl:text-9xl 2xl:text-[10rem] 3xl:text-[11rem] 4xl:text-[12rem]`;

  return (
    <h1
      className={`mt-[0.14em] mb-[0.19em] font-display tracking-[-0.046em]
        md:mt-[0.21em] md:mb-[0.24em] md:-ml-[0.04em] ${typography}`}
    >
      {world.title[0]}{" "}
      <em className={`tracking-[-0.038em] text-primary ${isWeb3 ? "block" : "md:block"}`}>
        {world.title[1]}
      </em>
    </h1>
  );
}

const buttonShapes = {
  Code: "[clip-path:polygon(0_0,calc(100%_-_0.5625rem)_0,100%_0.5625rem,100%_100%,0.5625rem_100%,0_calc(100%_-_0.5625rem))]",
  IA: "rounded-full",
  Web3: "",
};

function Actions({ world }: { world: World }) {
  return (
    <div className="mt-5 flex items-center justify-center gap-[clamp(1.25rem,2.5vw,2.75rem)] max-lg:text-sm md:mt-[clamp(1.625rem,4.2svh,3.375rem)] md:justify-start">
      <a
        className={`flex min-h-12 items-center gap-2.5 bg-primary px-4 font-bold text-on-primary
          hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background
          lg:min-h-14 lg:px-6 ${buttonShapes[world.name]}`}
        href="#palette"
      >
        <Icon name="tiles" className="size-5" />
        Voir la palette
      </a>
      <a
        className="flex min-h-target items-center gap-2.5 hover:text-primary"
        href="https://github.com/Sygix"
      >
        <Icon name="github" className="size-5" />
        GitHub
      </a>
    </div>
  );
}

export function Hero({ world }: { world: World }) {
  const placement = world.name === "IA" ? "md:ml-auto md:w-[45%]" : "md:w-[49%]";

  return (
    <div className="relative flex flex-1 flex-col items-center pb-6 md:flex-row md:py-[clamp(2.375rem,6svh,5.375rem)]">
      <Engraving world={world} />
      <div className={`relative text-center md:text-left ${placement}`}>
        <div aria-live="polite" aria-atomic="true">
          <p
            id="role"
            className="flex items-center justify-center gap-2 text-xs leading-[1.4] font-bold tracking-[0.105em] text-primary uppercase md:justify-start md:gap-3 md:tracking-[0.13em]"
          >
            <Icon name="sun" className="size-4 md:size-6" />
            {world.role}
          </p>
          <Title world={world} />
          <p
            id="intro"
            className="mx-auto max-w-[27em] leading-[1.43] tracking-[-0.012em] text-balance text-secondary md:mx-0 md:max-w-[23em] md:leading-[1.55] md:text-pretty"
          >
            {world.intro}
          </p>
        </div>
        <Actions world={world} />
      </div>
    </div>
  );
}
