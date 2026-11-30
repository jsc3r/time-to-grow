export const defaultPalette = {
  primary: '#304b3c',
  secondary: '#e8eee3',
  accent: '#a14d28',
  background: '#faf7f0',
  text: '#24362a',
  mutedText: '#526453',
  buttonText: '#ffffff',
  border: '#d3dacf',
  controlBorder: '#778875',
};

type ColorRole = keyof typeof defaultPalette;
type Palette = Record<ColorRole, string>;
type PaletteInput = Partial<Record<ColorRole, string | null>> | null | undefined;

const paletteChecks: ReadonlyArray<readonly [ColorRole, ColorRole, number]> = [
  ['text', 'background', 4.5],
  ['text', 'secondary', 4.5],
  ['mutedText', 'background', 4.5],
  ['mutedText', 'secondary', 4.5],
  ['primary', 'background', 4.5],
  ['primary', 'secondary', 4.5],
  ['buttonText', 'primary', 4.5],
  ['accent', 'background', 3],
  ['accent', 'secondary', 3],
  ['controlBorder', 'background', 3],
  ['controlBorder', 'secondary', 3],
];

function luminance(color: string) {
  const hex = color.slice(1);
  const rgb = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex;
  const channels = [0, 2, 4].map((index) => {
    const channel = parseInt(rgb.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function resolvedPalette(input: PaletteInput): Palette {
  const palette = { ...defaultPalette };
  for (const role of Object.keys(palette) as ColorRole[]) {
    const value = input?.[role]?.trim();
    if (value && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) palette[role] = value;
  }
  return palette;
}

function findContrastIssue(palette: Palette) {
  for (const [first, second, minimum] of paletteChecks) {
    const a = luminance(palette[first]);
    const b = luminance(palette[second]);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < minimum) {
      const label = (role: ColorRole) => role.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
      return `Increase the contrast between ${label(first)} and ${label(second)} to ${minimum}:1 (currently ${ratio.toFixed(2)}:1).`;
    }
  }
}

export const paletteContrastError = (input: PaletteInput) => findContrastIssue(resolvedPalette(input));

export function accessiblePalette(input: PaletteInput): Palette {
  const palette = resolvedPalette(input);
  return findContrastIssue(palette) ? defaultPalette : palette;
}
