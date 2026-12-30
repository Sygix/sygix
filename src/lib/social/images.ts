import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { WorldId } from "@config/worlds";
import { getSharp } from "next/experimental/image-optimizer-transform";
import { worlds } from "./worlds";

const files = {
  code: {
    engraving: () => readFile(join(process.cwd(), "src/assets/images/hero-forge.webp")),
    mark: () => readFile(join(process.cwd(), "src/assets/images/emblem-forge.webp")),
  },
  ia: {
    engraving: () => readFile(join(process.cwd(), "src/assets/images/hero-ia.webp")),
    mark: () => readFile(join(process.cwd(), "src/assets/images/emblem-ia.webp")),
  },
  web3: {
    engraving: () => readFile(join(process.cwd(), "src/assets/images/hero-web3.webp")),
    mark: () => readFile(join(process.cwd(), "src/assets/images/emblem-web3.webp")),
  },
};

async function toPng(source: Buffer, width: number, mirrored = false) {
  const png = await getSharp(null, null)(source).flop(mirrored).resize(width).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export async function cardImages(world: WorldId) {
  const [engraving, mark] = await Promise.all([files[world].engraving(), files[world].mark()]);
  return {
    engraving: await toPng(engraving, 611, worlds[world].mirrored),
    mark: await toPng(mark, 93),
  };
}

export function compressPng(png: ArrayBuffer) {
  return getSharp(null, null)(png).png({ palette: true, effort: 10 }).toBuffer();
}
