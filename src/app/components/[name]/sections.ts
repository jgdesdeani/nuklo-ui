/** Sections of a component page, in order. */
export const sections = [
  { id: "preview", label: "Preview" },
  { id: "when-to-use", label: "When to use" },
  { id: "when-not-to-use", label: "When not to use" },
  { id: "installation", label: "Installation" },
  { id: "usage", label: "Usage" },
  { id: "api-reference", label: "API reference" },
  { id: "keyboard", label: "Keyboard" },
  { id: "accessibility", label: "Accessibility" },
  { id: "motion", label: "Motion" },
  { id: "responsive", label: "Responsive behavior" },
  { id: "performance", label: "Performance" },
  { id: "ai", label: "Notes for AI" },
  { id: "related", label: "Related" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
