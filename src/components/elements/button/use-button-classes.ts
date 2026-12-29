"use client";

import type { World } from "@config/worlds";
import { clsxm } from "@lib/clsxm";
import { useWorldStore } from "@stores/world";

const shapes = {
  Code: "[clip-path:polygon(0_0,calc(100%_-_0.5625rem)_0,100%_0.5625rem,100%_100%,0.5625rem_100%,0_calc(100%_-_0.5625rem))]",
  IA: "rounded-full",
  Web3: "rounded-none",
} satisfies Record<World["name"], string>;

const variants = {
  primary: `min-h-12 bg-primary px-4 font-bold text-on-primary
    hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background
    lg:min-h-14 lg:px-6`,
  secondary: "min-h-target hover:text-primary",
};

export type ButtonVariant = keyof typeof variants;

export function useButtonClasses(variant: ButtonVariant = "primary", className?: string) {
  const world = useWorldStore((state) => state.world.name);
  return clsxm(
    "flex items-center justify-center gap-2.5",
    variants[variant],
    variant === "primary" && shapes[world],
    className,
  );
}
