import type { ComponentDocs } from "@/core/domain/component-docs";

export const tabsDocs: ComponentDocs = {
  whenToUse: [
    "Parts of one thing: the profile, security and notifications of an account.",
    "When people need one part at a time.",
  ],
  whenNotToUse: [
    { text: "The options only filter or change what is below.", instead: "segmented-control" },
    { text: "People need to compare the parts. Put them on the same page." },
    { text: "Each part needs its own address. Use links." },
  ],
  usage: `"use client";

import { Tabs } from "@/components/nuklo/tabs";

export function AccountTabs() {
  return (
    <Tabs
      label="Account settings"
      items={[
        { value: "profile", label: "Profile", content: <p>Your name and photo.</p> },
        { value: "security", label: "Security", content: <p>Your password and devices.</p> },
      ]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the selected tab, then into its content." },
    { keys: ["←", "→"], action: "Opens the tab beside it." },
    { keys: ["Home", "End"], action: "Opens the first or last tab." },
  ],
  accessibility: ["Radix connects each tab with its panel.", "`label` names the row of tabs."],
  motion: [
    "The line under the tab slides to the new one with a short spring. The content changes at once.",
  ],
  responsive: ["The row scrolls sideways when the tabs do not fit."],
  performance: [
    "Only the open panel is in the page. What people typed in a panel is lost when it closes, unless you keep it above.",
  ],
  forAgents: [
    "The first tab opens if you leave out `defaultValue`.",
    "Keep form values outside the panels.",
    "Use one or two words for each `label`.",
  ],
  related: ["segmented-control", "accordion", "breadcrumb"],
  props: {
    items: "Tabs and their content.",
    content: "What the tab shows.",
    "TabItem.value": "Unique value of the tab.",
    "TabItem.label": "Text of the tab.",
  },
  inherited: {
    TabsProps: [
      { name: "value", type: "string", description: "Open tab, when you control it." },
      { name: "defaultValue", type: "string", description: "Tab open at first." },
      { name: "onValueChange", type: "(value: string) => void", description: "Runs with the new tab." },
    ],
  },
};
