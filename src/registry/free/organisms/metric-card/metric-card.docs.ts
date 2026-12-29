import type { ComponentDocs } from "@/core/domain/component-docs";

export const metricCardDocs: ComponentDocs = {
  whenToUse: [
    "One number people check often, such as revenue, churn or active users, with its trend.",
    "The top row of a dashboard, where the change matters as much as the value.",
  ],
  whenNotToUse: [
    { text: "The number has a limit, such as seats or storage.", instead: "usage-meter" },
    { text: "People need the exact value of every row.", instead: "data-table" },
    { text: "You compare several series in one chart. This card draws one." },
  ],
  usage: `"use client";

import { MetricCard, type MetricPoint } from "@/components/nuklo/metric-card";

const revenue: MetricPoint[] = [
  { label: "Jan", value: 18200 },
  { label: "Feb", value: 21400 },
  { label: "Mar", value: 24900 },
];

export function RevenueCard() {
  return (
    <MetricCard
      title="Revenue"
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      ranges={[{ id: "quarter", label: "3 months", points: revenue }]}
    />
  );
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves to the period switch, then to the chart." },
    { keys: ["←", "→"], action: "Reads the previous or next point. ↓ and ↑ do the same." },
    { keys: ["Home", "End"], action: "Jumps to the first or last point." },
  ],
  accessibility: [
    "The chart is a slider, so a screen reader says the date and the value of each point.",
    "The change has a sign as well as a color.",
    "The card is a section named by its title.",
  ],
  motion: [
    "The marker of the period switch slides to the new choice.",
    "The curve does not animate, so the number and the line always agree.",
  ],
  responsive: [
    "The card fills its container and the chart stretches with it.",
    "On touch screens, dragging across the chart reads the values.",
  ],
  performance: [
    "The curve is one SVG path with no chart library.",
    "Send the points you want to show. Group thousands of records by day or month on the server.",
  ],
  forAgents: [
    "Pass at least two points in each range. With fewer, the card renders nothing.",
    "Values cannot be negative.",
    "Do not pass a percentage: the card works it out from the first and last points.",
    "Set `lowerIsBetter` for churn, costs or response times.",
  ],
  related: ["usage-meter", "activity-grid", "data-table"],
  props: {
    title: "Name of the metric.",
    ranges: "Periods to choose from. With one, the switch is hidden.",
    label: "Short name of the date.",
    "MetricRange.label": "Text in the period switch.",
    value: "Value on that date.",
  },
};
