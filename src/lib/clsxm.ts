import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "bg-image": [{ bg: ["dots", "glow", "grid", "halo"] }],
      cursor: [{ cursor: ["newtab"] }],
    },
    theme: {
      leading: ["display"],
      shadow: ["glow"],
      spacing: ["section", "gutter"],
    },
  },
});

export const clsxm = (...classes: ClassValue[]): string => twMerge(clsx(...classes));
