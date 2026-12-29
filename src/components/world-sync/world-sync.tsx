"use client";

import { useWorldStore } from "@stores/world";
import { useLayoutEffect } from "react";

export function WorldSync() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const unsubscribe = useWorldStore.subscribe(({ world }) => {
      root.dataset.world = world;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", getComputedStyle(root).backgroundColor);
    });
    useWorldStore.persist.rehydrate();
    return unsubscribe;
  }, []);

  return null;
}
