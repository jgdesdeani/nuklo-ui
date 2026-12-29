import type { ActivityDay } from "@/registry/free/atoms/activity-grid";
import type { MetricPoint, MetricRange } from "@/registry/free/organisms/metric-card";

const toPoints = (entries: [string, number][]): MetricPoint[] =>
  entries.map(([label, value]) => ({ label, value }));

/** Sample figures. Both ranges end on the same day, so they end on the same value. */
export const revenueRanges: readonly [MetricRange, ...MetricRange[]] = [
  {
    id: "year",
    label: "12 months",
    points: toPoints([
      ["Jan", 18200], ["Feb", 21400], ["Mar", 20100], ["Apr", 24800], ["May", 29300], ["Jun", 27600],
      ["Jul", 31900], ["Aug", 36200], ["Sep", 34800], ["Oct", 39700], ["Nov", 44100], ["Dec", 48600],
    ]),
  },
  {
    id: "week",
    label: "7 days",
    points: toPoints([
      ["Mon", 45200], ["Tue", 46100], ["Wed", 45700], ["Thu", 46900], ["Fri", 47300], ["Sat", 48200], ["Sun", 48600],
    ]),
  },
];

/** Sixteen weeks of invented commit counts that end on Sunday 27 December 2026. */
const counts =
  "0240310 1352400 2413610 0325200 3541720 1264310 2435800 0342510 4653720 2546310 3724610 1435200 5674830 3465710 4783620 2564310";
const firstDay = Date.UTC(2026, 8, 7);
const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export const commitDays: ActivityDay[] = [...counts.replaceAll(" ", "")].map((count, index) => ({
  label: dayFormat.format(firstDay + index * 86_400_000),
  count: Number(count),
}));
