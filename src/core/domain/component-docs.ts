/** Text between backticks is shown as code. */
export interface ComponentDocs {
  whenToUse: readonly string[];
  /** `instead` is the component to use in that case, by name. */
  whenNotToUse: readonly { text: string; instead?: string }[];
  /** A complete file that uses the component as the CLI installs it. */
  usage: string;
  /** Leave it empty when the component takes no keyboard input. */
  keyboard: readonly { keys: readonly string[]; action: string }[];
  accessibility: readonly string[];
  motion: readonly string[];
  responsive: readonly string[];
  performance: readonly string[];
  /** Rules for a coding agent that adds the component to a project. */
  forAgents: readonly string[];
  related: readonly string[];
  /** Descriptions of props that have no comment in the source, by prop name. */
  props?: Readonly<Record<string, string>>;
  /** Props that come from the element or library underneath and matter here, by exported type. */
  inherited?: Readonly<Record<string, readonly { name: string; type: string; description: string }[]>>;
}
