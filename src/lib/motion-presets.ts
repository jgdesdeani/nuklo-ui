import type { Transition } from "motion/react";

/** Shared transitions. Pair them with `useReducedMotion` through `pickTransition`. */
export const motionPresets = {
  quick: { duration: 0.16, ease: [0.2, 0, 0, 1] },
  reveal: { duration: 0.32, ease: [0.2, 0, 0, 1] },
  settle: { type: "spring", stiffness: 520, damping: 38 },
} as const satisfies Record<string, Transition>;

const instant: Transition = { duration: 0 };

export function pickTransition(
  preset: keyof typeof motionPresets,
  reducedMotion: boolean | null,
): Transition {
  return reducedMotion ? instant : motionPresets[preset];
}
