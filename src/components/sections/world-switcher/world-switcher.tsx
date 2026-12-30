import { Button, Icon, RuleEnds } from "@components/elements";
import { worlds } from "@config/worlds";
import { useWorldStore } from "@stores/world";
import { ActiveMarker } from "./active-marker";

export function WorldSwitcher() {
  const world = useWorldStore((state) => state.world);
  const setWorld = useWorldStore((state) => state.setWorld);

  return (
    <div className="relative border-t border-line pb-[env(safe-area-inset-bottom)] max-md:px-2">
      <RuleEnds edge="top" />
      <fieldset
        aria-label="Univers"
        className="mx-auto flex h-20 max-w-2xl justify-between md:h-24 xl:h-28 2xl:h-32"
      >
        {worlds.map((option) => {
          const active = world.id === option.id;

          return (
            <Button
              variant="secondary"
              key={option.id}
              aria-pressed={active}
              onClick={() => setWorld(option)}
              className="relative text-sm text-secondary aria-pressed:text-primary md:flex-1 md:text-lg"
            >
              {active && <ActiveMarker />}
              <Icon name={option.icon} className="size-5 md:size-7" />
              {option.name}
            </Button>
          );
        })}
      </fieldset>
    </div>
  );
}
