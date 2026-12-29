import type { ComponentDocs } from "@/core/domain/component-docs";

export const activityGridDocs: ComponentDocs = {
  whenToUse: [
    "Daily activity over weeks, where the rhythm matters more than each number.",
    "Commits, logins or messages in a profile or a customer page.",
  ],
  whenNotToUse: [
    { text: "People need to read the exact trend.", instead: "metric-card" },
    { text: "You have fewer than three weeks. The pattern does not show yet." },
  ],
  usage: `"use client";

import { ActivityGrid, type ActivityDay } from "@/components/nuklo/activity-grid";

const days: ActivityDay[] = Array.from({ length: 84 }, (_, day) => ({ label: \`Day \${day + 1}\`, count: (day * 7) % 12 }));

export function Commits() {
  return <ActivityGrid title="Commits" unit="commits" days={days} />;
}`,
  keyboard: [],
  accessibility: [
    "Screen readers get one summary with the total, the number of days and the busiest day.",
    "Single days are read with a pointer only. If they matter, add a table with the same data.",
  ],
  motion: ["Nothing moves. The ring around a day appears at once."],
  responsive: [
    "The grid is as wide as its weeks. Send fewer weeks on small screens, or let the container scroll.",
  ],
  performance: ["It renders one element per day. A year is 364 elements, which is a sensible limit."],
  forAgents: [
    "Pass whole weeks, oldest first, so the length is a multiple of seven.",
    "Give each day a unique `label`: it is also the React key.",
    "Include days with zero. Do not skip them.",
  ],
  related: ["metric-card", "data-table"],
  props: {
    title: "Name shown above the grid.",
    label: "Date as you want it read, such as “Mon, Jan 4”.",
    count: "How many happened that day.",
  },
};
