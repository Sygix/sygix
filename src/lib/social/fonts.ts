import type { ImageResponse } from "next/og";

type Font = NonNullable<
  NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"]
>[number];

const families = ["Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400", "DM+Sans:wght@400;700"];
const stylesheet = `https://fonts.googleapis.com/css2?family=${families.join("&family=")}`;
const face =
  /font-family: '(.+?)';\s+font-style: (normal|italic);\s+font-weight: (\d+);\s+src: url\((.+?)\) format\('truetype'\)/g;

async function download(url: string) {
  const response = await fetch(url, { cache: "force-cache", signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

async function loadFonts(): Promise<Font[]> {
  const css = await (await download(stylesheet)).text();
  const faces = [...css.matchAll(face)];
  if (faces.length !== 6) throw new Error(`${faces.length} fichiers TTF sur 6 dans ${stylesheet}`);
  return Promise.all(
    faces.map(async ([, name, style, weight, url]) => ({
      name,
      style: style as Font["style"],
      weight: Number(weight) as Font["weight"],
      data: await (await download(url)).arrayBuffer(),
    })),
  );
}

let fonts: Promise<Font[]> | undefined;

export function cardFonts() {
  fonts ??= loadFonts().catch((cause) => {
    fonts = undefined;
    throw new Error("Polices des cartes de partage indisponibles sur Google Fonts", { cause });
  });
  return fonts;
}
