import { ButtonLink, Icon } from "@components/elements";

export function HeroActions() {
  return (
    <div className="mt-5 flex items-center justify-center gap-[clamp(1.25rem,2.5vw,2.75rem)] max-lg:text-sm md:mt-[clamp(1.625rem,4.2svh,3.375rem)] md:justify-start">
      <ButtonLink href="#palette">
        <Icon name="tiles" className="size-5" />
        Voir la palette
      </ButtonLink>
      <ButtonLink variant="secondary" href="https://github.com/Sygix">
        <Icon name="github" className="size-5" />
        GitHub
      </ButtonLink>
    </div>
  );
}
