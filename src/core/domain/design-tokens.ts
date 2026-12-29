/** Source values for the design system. `src/styles/tokens.css` must match (see tests). */
export interface ColorToken {
  readonly light: string;
  readonly dark: string;
}

const core = "oklch(0.55 0.21 260)";

/**
 * Neutral surfaces with one accent. `core` marks what is selected or active, `primary` is the
 * ink used for main actions, and `raised` is a surface that sits on top of a gray one.
 */
export const colorTokens = {
  core: { light: core, dark: core },
  "core-foreground": { light: "oklch(1 0 0)", dark: "oklch(1 0 0)" },
  background: { light: "oklch(0.992 0 0)", dark: "oklch(0.155 0 0)" },
  foreground: { light: "oklch(0.205 0 0)", dark: "oklch(0.96 0 0)" },
  card: { light: "oklch(1 0 0)", dark: "oklch(0.215 0 0)" },
  "card-foreground": { light: "oklch(0.205 0 0)", dark: "oklch(0.96 0 0)" },
  raised: { light: "oklch(1 0 0)", dark: "oklch(0.33 0 0)" },
  primary: { light: "oklch(0.205 0 0)", dark: "oklch(0.96 0 0)" },
  "primary-foreground": { light: "oklch(0.992 0 0)", dark: "oklch(0.205 0 0)" },
  secondary: { light: "oklch(0.952 0 0)", dark: "oklch(0.265 0 0)" },
  "secondary-foreground": { light: "oklch(0.205 0 0)", dark: "oklch(0.96 0 0)" },
  muted: { light: "oklch(0.972 0 0)", dark: "oklch(0.185 0 0)" },
  "muted-foreground": { light: "oklch(0.49 0 0)", dark: "oklch(0.72 0 0)" },
  accent: {
    light: "oklch(from var(--core) 0.965 calc(c * 0.09) h)",
    dark: "oklch(from var(--core) 0.24 calc(c * 0.35) h)",
  },
  "accent-foreground": {
    light: "oklch(from var(--core) 0.47 calc(c * 0.9) h)",
    dark: "oklch(from var(--core) 0.86 calc(c * 0.35) h)",
  },
  destructive: { light: "oklch(0.55 0.21 27)", dark: "oklch(0.72 0.17 24)" },
  "destructive-foreground": { light: "oklch(1 0 0)", dark: "oklch(0.18 0 0)" },
  success: { light: "oklch(0.96 0.035 155)", dark: "oklch(0.29 0.05 158)" },
  "success-foreground": { light: "oklch(0.43 0.11 155)", dark: "oklch(0.86 0.12 155)" },
  warning: { light: "oklch(0.965 0.035 75)", dark: "oklch(0.31 0.05 65)" },
  "warning-foreground": { light: "oklch(0.46 0.1 60)", dark: "oklch(0.88 0.09 75)" },
  border: { light: "oklch(0.925 0 0)", dark: "oklch(0.29 0 0)" },
  input: { light: "oklch(0.655 0 0)", dark: "oklch(0.53 0 0)" },
  ring: { light: "var(--core)", dark: "var(--core)" },
  "chart-base": {
    light: "oklch(from var(--core) 0.88 calc(c * 0.3) h)",
    dark: "oklch(from var(--core) 0.38 calc(c * 0.4) h)",
  },
  "chart-highlight": { light: "var(--core)", dark: "var(--core)" },
} as const satisfies Record<string, ColorToken>;

export type ColorTokenName = keyof typeof colorTokens;

export const colorTokenNames = Object.keys(colorTokens) as ColorTokenName[];

/** Ready-made accents. All carry white text at AA contrast (see tests). */
export const corePresets = [
  { name: "Azure", value: core },
  { name: "Violet", value: "oklch(0.55 0.21 293)" },
  { name: "Emerald", value: "oklch(0.53 0.12 160)" },
  { name: "Rose", value: "oklch(0.56 0.21 10)" },
  { name: "Copper", value: "oklch(0.55 0.14 45)" },
] as const;

/** Base corner in pixels. Every other corner is a multiple of it. */
export const radiusScale = { base: 12, sm: 0.5, md: 0.75, lg: 1, xl: 1.5, "2xl": 2, "3xl": 2.75 } as const;

/** Text sizes and line heights in pixels, and tracking in em. */
export const typeScale = {
  xs: { size: 14, line: 20, tracking: -0.005 },
  sm: { size: 16, line: 24, tracking: -0.005 },
  base: { size: 17, line: 26, tracking: -0.005 },
  lg: { size: 18, line: 28, tracking: -0.005 },
  "2xl": { size: 22, line: 24, tracking: -0.022 },
  "3xl": { size: 32, line: 35, tracking: -0.03 },
  "4xl": { size: 40, line: 44, tracking: -0.03 },
  "7xl": { size: 72, line: 72, tracking: -0.065 },
} as const;

/** Distances in pixels, from inside a control to between sections. */
export const spacingScale = [
  { size: 8, use: "Icon and its label, label and its field" },
  { size: 12, use: "Items in a list, buttons side by side" },
  { size: 24, use: "Inside a card, between cards" },
  { size: 40, use: "Page title and what follows" },
  { size: 80, use: "Between groups on a page" },
  { size: 160, use: "Between sections of the home page" },
] as const;
