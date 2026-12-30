function glyphWidth(character: string) {
  if (/[ijl.,:;!'’|\s]/.test(character)) return 0.25;
  if (/[frstI1?-]/.test(character)) return 0.36;
  if (/[A-ZÀ-ÞmwŒœ&]/.test(character)) return 0.7;
  return 0.44;
}

function countLines(text: string, width: number) {
  let lines = 1;
  let used = 0;
  for (const word of text.split(" ")) {
    const wordWidth = Array.from(word).reduce((sum, character) => sum + glyphWidth(character), 0);
    if (wordWidth > width) return Number.POSITIVE_INFINITY;
    if (used + wordWidth > width) {
      lines += 1;
      used = 0;
    }
    used += wordWidth + glyphWidth(" ");
  }
  return lines;
}

type Box = { width: number; height: number; lineHeight: number };

export function fitText(blocks: string[], sizes: [number, ...number[]], box: Box) {
  const fits = (size: number) => {
    const lines = blocks.reduce((sum, text) => sum + countLines(text, box.width / size), 0);
    return lines * size * box.lineHeight <= box.height;
  };
  return sizes.find(fits) ?? Math.min(...sizes);
}
