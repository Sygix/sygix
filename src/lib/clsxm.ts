import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      leading: ["display"],
      shadow: ["glow"],
      spacing: ["section", "gutter"],
    },
  },
});

export const clsxm = (...classes: ClassValue[]): string => twMerge(clsx(...classes));
