import type { ComponentDocs } from "@/core/domain/component-docs";

export const badgeDocs: ComponentDocs = {
  whenToUse: [
    "The state of something in one or two words: Active, Trial, Past due.",
    "A short count or label beside a title.",
  ],
  whenNotToUse: [
    { text: "A message that needs a sentence or a button.", instead: "alert" },
    { text: "Something people can press.", instead: "button" },
  ],
  usage: `import { Badge } from "@/components/nuklo/badge";

export function SubscriptionStatus({ pastDue }: { pastDue: boolean }) {
  return <Badge variant={pastDue ? "warning" : "success"}>{pastDue ? "Past due" : "Active"}</Badge>;
}`,
  keyboard: [],
  accessibility: [
    "The meaning is in the text. Color only supports it.",
    "All five variants meet WCAG AA contrast in light and dark mode.",
  ],
  motion: ["Nothing moves."],
  responsive: ["It stays on one line, so keep the text short."],
  performance: ["It renders on the server and sends no JavaScript."],
  forAgents: [
    "Use the same variant for the same state everywhere.",
    "For links that look like a badge, use the exported `badgeVariants` on your link.",
  ],
  related: ["alert", "avatar", "data-table"],
};
