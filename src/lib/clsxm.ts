import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      container: ["shell", "content", "reading"],
      shadow: ["glow"],
      spacing: ["target", "section", "gutter"],
    },
  },
});

export const clsxm = (...classes: ClassValue[]): string => twMerge(clsx(...classes));
