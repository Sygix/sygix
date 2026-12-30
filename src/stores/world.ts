import { type WorldId, worldStorageKey, worlds } from "@config/worlds";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

type WorldState = {
  world: WorldId;
  setWorld: (world: WorldId) => void;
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
      world: "code",
      setWorld: (world) => set({ world }),
    }),
    {
      name: worldStorageKey,
      storage: createJSONStorage(browserStorage),
      partialize: ({ world }) => ({ world }),
      merge: (saved, state) => {
        const savedId = (saved as { world?: unknown } | undefined)?.world;
        const world = worlds.find(({ id }) => id === savedId)?.id ?? state.world;
        return { ...state, world };
      },
      skipHydration: true,
    },
  ),
);
