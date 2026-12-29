"use client";

import { type World, worlds } from "@config/worlds";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

type WorldState = {
  world: World;
  setWorld: (world: World) => void;
};

const noStorage: StateStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };

function browserStorage() {
  try {
    return window.localStorage ?? noStorage;
  } catch {
    return noStorage;
  }
}

export const useWorldStore = create<WorldState>()(
  persist(
    (set) => ({
      world: worlds[0],
      setWorld: (world) => set({ world }),
    }),
    {
      name: "sygix-world",
      storage: createJSONStorage(browserStorage),
      partialize: ({ world }) => ({ world: world.id }),
      merge: (saved, state) => {
        const savedId = (saved as { world?: unknown } | undefined)?.world;
        const world = worlds.find(({ id }) => id === savedId) ?? state.world;
        return { ...state, world };
      },
      skipHydration: true,
    },
  ),
);
