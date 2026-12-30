import type { WorldId } from "@config/worlds";

type Events = {
  "external-link": { url: string };
  "world-select": { world: WorldId };
};

declare global {
  interface Window {
    umami?: { track: (name: string, data: Record<string, string>) => void };
  }
}

export function track<Name extends keyof Events>(name: Name, data: Events[Name]) {
  window.umami?.track(name, data);
}
