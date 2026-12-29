"use client";

import { useWorldStore } from "@stores/world";
import { useLayoutEffect } from "react";

export function WorldSync() {
  useLayoutEffect(() => {
    const unsubscribe = useWorldStore.subscribe(({ world }) => {
      document.documentElement.dataset.world = world;
    });
    useWorldStore.persist.rehydrate();
    return unsubscribe;
  }, []);

  return null;
}
