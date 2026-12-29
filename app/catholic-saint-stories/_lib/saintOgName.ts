const NAME_SIZES = [52, 48, 46, 42, 40, 36] as const;
const LETTER_SPACING_EM = -0.02;
const PHRASE_BREAKS = [" of the ", " of ", " del ", " de "] as const;

type FontMetrics = {
  unitsPerEm: number;
  glyphIndex: (codePoint: number) => number;
  advance: (glyphId: number) => number;
};

function u16(view: DataView, offset: number) {
  return view.getUint16(offset);
}

function i16(view: DataView, offset: number) {
  return view.getInt16(offset);
}

function u32(view: DataView, offset: number) {
  return view.getUint32(offset);
}

function tableOffset(view: DataView, tag: string) {
  const count = u16(view, 4);
  for (let i = 0; i < count; i += 1) {
    const entry = 12 + i * 16;
    const name = String.fromCharCode(
      view.getUint8(entry),
      view.getUint8(entry + 1),
      view.getUint8(entry + 2),
      view.getUint8(entry + 3),
    );
    if (name === tag) return u32(view, entry + 8);
  }
  throw new Error(`DM Sans font is missing the ${tag} table`);
}

function readCmapFormat4(view: DataView, offset: number) {
  const segCount = u16(view, offset + 6) / 2;
  const endCodes = offset + 14;
  const startCodes = endCodes + segCount * 2 + 2;
  const idDeltas = startCodes + segCount * 2;
  const idRangeOffsets = idDeltas + segCount * 2;
  return (codePoint: number) => {
    if (codePoint > 0xffff) return 0;
    for (let i = 0; i < segCount; i += 1) {
      const end = u16(view, endCodes + i * 2);
      if (codePoint > end) continue;
      const start = u16(view, startCodes + i * 2);
      if (codePoint < start) return 0;
      const delta = i16(view, idDeltas + i * 2);
      const rangeOffset = u16(view, idRangeOffsets + i * 2);
      if (rangeOffset === 0) return (codePoint + delta) & 0xffff;
      const glyphOffset = idRangeOffsets + i * 2 + rangeOffset + (codePoint - start) * 2;
      const glyph = u16(view, glyphOffset);
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff;
    }
    return 0;
  };
}

function loadMetrics(font: Buffer): FontMetrics {
  const view = new DataView(font.buffer, font.byteOffset, font.byteLength);
  const head = tableOffset(view, "head");
  const hhea = tableOffset(view, "hhea");
  const hmtx = tableOffset(view, "hmtx");
  const cmap = tableOffset(view, "cmap");
  const unitsPerEm = u16(view, head + 18);
  const metricCount = u16(view, hhea + 34);
  const cmapCount = u16(view, cmap + 2);
  let format4 = 0;
  for (let i = 0; i < cmapCount; i += 1) {
    const record = cmap + 4 + i * 8;
    const platform = u16(view, record);
    const encoding = u16(view, record + 2);
    const offset = cmap + u32(view, record + 4);
    if ((platform === 3 && (encoding === 1 || encoding === 0)) || platform === 0) {
      if (u16(view, offset) === 4) format4 = offset;
    }
  }
  if (!format4) throw new Error("DM Sans font is missing a Unicode cmap");
  const glyphIndex = readCmapFormat4(view, format4);
  return {
    unitsPerEm,
    glyphIndex,
    advance(glyphId: number) {
      const index = Math.min(glyphId, metricCount - 1);
      return u16(view, hmtx + index * 4);
    },
  };
}

let cached: FontMetrics | null = null;

function metricsFor(font: Buffer) {
  if (!cached) cached = loadMetrics(font);
  return cached;
}

export function measureSaintName(font: Buffer, text: string, fontSize: number) {
  const metrics = metricsFor(font);
  let width = 0;
  const chars = Array.from(text);
  for (const char of chars) {
    const glyph = metrics.glyphIndex(char.codePointAt(0) ?? 0);
    width += (metrics.advance(glyph) / metrics.unitsPerEm) * fontSize;
  }
  if (chars.length > 1) width += LETTER_SPACING_EM * fontSize * (chars.length - 1);
  return width;
}

function words(text: string) {
  return text.trim().split(/\s+/).filter(Boolean);
}

function phraseBreak(name: string) {
  const lower = name.toLowerCase();
  for (const marker of PHRASE_BREAKS) {
    const index = lower.indexOf(marker);
    if (index <= 0) continue;
    const first = name.slice(0, index).trim();
    const second = name.slice(index).trim();
    if (words(first).length >= 2 && words(second).length >= 2) return [first, second] as const;
  }
  return null;
}

function balancedBreak(name: string) {
  const parts = words(name);
  if (parts.length < 4) return null;
  let best: readonly [string, string] | null = null;
  let bestDelta = Number.POSITIVE_INFINITY;
  for (let i = 2; i <= parts.length - 2; i += 1) {
    const first = parts.slice(0, i).join(" ");
    const second = parts.slice(i).join(" ");
    const delta = Math.abs(first.length - second.length);
    if (delta < bestDelta) {
      best = [first, second];
      bestDelta = delta;
    }
  }
  return best;
}

function linesFit(font: Buffer, lines: readonly string[], fontSize: number, maxWidth: number) {
  return lines.every((line) => measureSaintName(font, line, fontSize) <= maxWidth);
}

export function saintNameLayout(font: Buffer, name: string, maxWidth: number) {
  const largest = NAME_SIZES[0];
  if (measureSaintName(font, name, largest) <= maxWidth) {
    return { fontSize: largest, lines: [name] };
  }

  const phrase = phraseBreak(name);
  if (phrase) {
    for (const fontSize of NAME_SIZES) {
      if (linesFit(font, phrase, fontSize, maxWidth)) {
        return { fontSize, lines: [...phrase] };
      }
    }
  }

  const balanced = balancedBreak(name);
  if (balanced) {
    for (const fontSize of NAME_SIZES) {
      if (linesFit(font, balanced, fontSize, maxWidth)) {
        return { fontSize, lines: [...balanced] };
      }
    }
  }

  for (const fontSize of NAME_SIZES) {
    if (measureSaintName(font, name, fontSize) <= maxWidth) {
      return { fontSize, lines: [name] };
    }
  }

  const fontSize = NAME_SIZES[NAME_SIZES.length - 1];
  return { fontSize, lines: [name] };
}
