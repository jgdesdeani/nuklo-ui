import type { ComponentDocs } from "@/core/domain/component-docs";

export const searchBarDocs: ComponentDocs = {
  whenToUse: [
    "A search that runs when people press Enter or the button.",
    "The top of a list or a help page.",
  ],
  whenNotToUse: [
    { text: "Results that change with every key. Use the field on its own.", instead: "input" },
    { text: "Jumping to any page of the app.", instead: "command-palette" },
  ],
  usage: `"use client";

import { SearchBar } from "@/components/nuklo/search-bar";

export function ProjectSearch({ search }: { search: (query: string) => void }) {
  return <SearchBar label="Search projects" placeholder="Search projects" onSearch={search} />;
}`,
  keyboard: [
    { keys: ["Enter"], action: "Searches from the field." },
    { keys: ["Tab"], action: "Moves from the field to the button." },
    { keys: ["Esc"], action: "Clears the field in browsers that support it." },
  ],
  accessibility: [
    "It is a search landmark, so screen reader users can jump to it.",
    "`label` names the field. A placeholder alone is not enough.",
  ],
  motion: ["The button changes to a spinner while loading and keeps its width."],
  responsive: ["It fills its container. On phones the keyboard shows a search key."],
  performance: ["The text lives in the field, so typing does not render anything again."],
  forAgents: [
    "`onSearch` gets the text without spaces at the ends. It can be empty: show everything then.",
    "While `loading` is on, new searches are ignored.",
  ],
  related: ["input", "command-palette", "combobox"],
  props: {
    buttonLabel: "Text of the button.",
    defaultQuery: "Text in the field at first.",
    loading: "Shows a spinner and ignores new searches.",
    onSearch: "Runs with the text when the form is sent.",
    placeholder: "Example of what to search for.",
  },
};
