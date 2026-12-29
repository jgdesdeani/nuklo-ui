import type { ComponentDocs } from "@/core/domain/component-docs";

export const stepperDocs: ComponentDocs = {
  whenToUse: [
    "Setup or checkout with three to six steps in a fixed order.",
    "So people see how much is left.",
  ],
  whenNotToUse: [
    { text: "One task with a known amount.", instead: "progress" },
    { text: "Sections people can visit in any order.", instead: "tabs" },
  ],
  usage: `import { Stepper } from "@/components/nuklo/stepper";

export function SetupSteps({ current }: { current: number }) {
  return (
    <Stepper
      current={current}
      steps={[
        { title: "Create your workspace" },
        { title: "Invite your team", description: "Add at least one person" },
        { title: "Connect your data" },
      ]}
    />
  );
}`,
  keyboard: [],
  accessibility: [
    "It is an ordered list, and the current step is marked for screen readers.",
    "Finished steps say “Done” as well as showing a check.",
  ],
  motion: ["The line between two steps fills in 0.3 seconds when a step is done."],
  responsive: ["Steps are vertical, so they fit any width."],
  performance: ["It renders on the server and sends no JavaScript of its own."],
  forAgents: [
    "`current` is an index that starts at 0. Pass `steps.length` when all are done.",
    "It only shows the progress. Add your own buttons to move.",
    "Each `title` must be different: it is also the React key.",
    "Move the focus to the title of the new step when it changes.",
  ],
  related: ["progress", "tabs", "breadcrumb"],
  props: {
    steps: "Steps in order.",
    title: "Name of the step.",
    doneLabel: "Word added for screen readers to finished steps.",
  },
};
