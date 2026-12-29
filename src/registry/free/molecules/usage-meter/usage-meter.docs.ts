import type { ComponentDocs } from "@/core/domain/component-docs";

export const usageMeterDocs: ComponentDocs = {
  whenToUse: [
    "Limits of a plan: seats, storage, messages or API calls.",
    "A billing or settings page, so nobody is surprised by a limit.",
  ],
  whenNotToUse: [
    { text: "A task that is running, such as an import.", instead: "progress" },
    { text: "A number without a limit.", instead: "metric-card" },
  ],
  usage: `import { UsageMeter } from "@/components/nuklo/usage-meter";

export function PlanUsage() {
  return (
    <div className="grid gap-6">
      <UsageMeter label="Seats" used={6} limit={10} />
      <UsageMeter label="Storage" used={86} limit={100} format={(value) => \`\${value} GB\`} note="Resets on January 1" />
    </div>
  );
}`,
  keyboard: [],
  accessibility: [
    "The bar is named by its label and reads both numbers, such as “86 GB of 100 GB”.",
    "The warning is written in a badge, not only shown with color.",
  ],
  motion: ["The bar grows or shrinks in half a second when the value changes."],
  responsive: [
    "It fills its container. When the label, badge and numbers do not fit in one line, the numbers move below.",
  ],
  performance: ["It renders on the server and sends no JavaScript of its own."],
  forAgents: [
    "Do not pass a `limit` of 0 for unlimited plans: it shows as full. Leave the meter out instead.",
    "`warnAt` is a share from 0 to 1, not a percentage.",
    "`format` is a function, so set it where the component is rendered on the same side: server or client.",
  ],
  related: ["progress", "progress-ring", "plan-picker"],
  props: {
    label: "What is being measured.",
    used: "Amount used so far.",
    limit: "Amount included.",
    warningLabel: "Badge text near the limit.",
    fullLabel: "Badge text at the limit.",
  },
};
