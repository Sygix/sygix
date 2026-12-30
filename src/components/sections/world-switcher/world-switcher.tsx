"use client";

import { Button, Icon, RuleEnds, WorldOnly } from "@components/elements";
import { type WorldId, worlds } from "@config/worlds";
import { clsxm } from "@lib/clsxm";
import { track } from "@lib/track";
import { useWorldStore } from "@stores/world";
import { ActiveMarker } from "./active-marker";

const activeColors: Record<WorldId, string> = {
  code: "code:text-primary",
  ia: "ia:text-primary",
  web3: "web3:text-primary",
};

export function WorldSwitcher() {
  const world = useWorldStore((state) => state.world);
  const setWorld = useWorldStore((state) => state.setWorld);

  function select(id: WorldId) {
    if (id === world) return;
    setWorld(id);
    track("world-select", { world: id });
  }

  return (
    <div className="relative border-t border-line pb-[env(safe-area-inset-bottom)] max-md:px-2">
      <RuleEnds edge="top" />
      <fieldset
        aria-label="Univers"
        className="mx-auto flex h-20 max-w-2xl justify-between md:h-24 xl:h-28 2xl:h-32"
      >
        {worlds.map(({ id, name, icon }) => (
          <Button
            variant="secondary"
            key={id}
            aria-pressed={world === id}
            onClick={() => select(id)}
            className={clsxm(
              "relative text-sm text-secondary md:flex-1 md:text-lg",
              activeColors[id],
            )}
          >
            <WorldOnly world={id}>
              <ActiveMarker />
            </WorldOnly>
            <Icon name={icon} className="size-5 md:size-7" />
            {name}
          </Button>
        ))}
      </fieldset>
    </div>
  );
}
