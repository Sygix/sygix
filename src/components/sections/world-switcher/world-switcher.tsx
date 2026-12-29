import { Button, Icon, RuleEnds } from "@components/elements";
import { worlds } from "@config/worlds";
import { useWorldStore } from "@stores/world";
import { ActiveMarker } from "./active-marker";

export function WorldSwitcher() {
  const world = useWorldStore((state) => state.world);
  const setWorld = useWorldStore((state) => state.setWorld);

  return (
    <div className="relative h-[calc(4.75rem_+_env(safe-area-inset-bottom))] border-t border-line px-[3%] pb-[env(safe-area-inset-bottom)] md:h-[clamp(5.9375rem,12.7svh,9.0625rem)] md:px-0">
      <RuleEnds edge="top" />
      <fieldset
        aria-label="Univers"
        className="mx-auto flex h-full max-w-[41.875rem] justify-between"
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
