export const FONTS = {
  archivo: { name: "Archivo Black", css: "var(--font-archivo)", track: "-0.035em" },
} as const;

export type FontKey = keyof typeof FONTS;
