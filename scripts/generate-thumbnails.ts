import { writeFile } from "node:fs/promises";
import { getSharp } from "next/experimental/image-optimizer-transform";

const directory = "src/assets/images";
const sharp = getSharp(null, null);

for (const name of ["hero-forge", "hero-ia", "hero-web3"]) {
  const thumbnail = await sharp(`${directory}/${name}.webp`)
    .resize(32)
    .webp({ quality: 60, alphaQuality: 60, effort: 6 })
    .toBuffer();
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">',
    '<filter id="b" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.5"/></filter>',
    '<image width="100" height="100" filter="url(#b)" ',
    `href="data:image/webp;base64,${thumbnail.toString("base64")}"/></svg>\n`,
  ].join("");
  await writeFile(`${directory}/${name}-blur.svg`, svg);
}
