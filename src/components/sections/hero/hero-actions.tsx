import { ButtonLink, Icon } from "@components/elements";

export function HeroActions() {
  return (
    <div className="mt-5 flex items-center justify-center gap-5 max-lg:text-sm md:mt-8 md:justify-start lg:gap-8 xl:mt-10">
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
