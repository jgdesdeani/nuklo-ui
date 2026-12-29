import type { ComponentDocs } from "@/core/domain/component-docs";

export const breadcrumbDocs: ComponentDocs = {
  whenToUse: [
    "Pages two or more levels deep, such as a customer inside a workspace.",
    "So people can go up one level without the back button.",
  ],
  whenNotToUse: [
    { text: "Views on the same level.", instead: "tabs" },
    { text: "The steps of a process.", instead: "stepper" },
  ],
  usage: `import { Breadcrumb } from "@/components/nuklo/breadcrumb";

export function CustomerPath() {
  return (
    <Breadcrumb
      items={[
        { label: "Customers", href: "/customers" },
        { label: "Café Altura", href: "/customers/altura" },
      ]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves between the links." },
    { keys: ["Enter"], action: "Opens the link." },
  ],
  accessibility: [
    "It is a navigation landmark with an ordered list.",
    "The last item is the current page. It is text, not a link, and says so.",
  ],
  motion: ["Links change color on hover. Nothing moves."],
  responsive: ["The path wraps to a second line when it does not fit, and a very long name is cut."],
  performance: ["It renders on the server and sends no JavaScript of its own."],
  forAgents: [
    "Include the current page as the last item.",
    "Pass your router's link in `linkAs`, such as `Link` from `next/link`.",
    "Each `href` must be different.",
  ],
  related: ["tabs", "pagination", "stepper"],
  props: {
    label: "Name of the page.",
    href: "Address of the page.",
  },
};
