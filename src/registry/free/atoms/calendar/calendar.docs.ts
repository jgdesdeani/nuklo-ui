import type { ComponentDocs } from "@/core/domain/component-docs";

export const calendarDocs: ComponentDocs = {
  whenToUse: [
    "A date people pick by looking at the week, such as a delivery or a meeting.",
    "A calendar that stays visible on the page.",
  ],
  whenNotToUse: [
    { text: "A form with little room.", instead: "date-picker" },
    { text: "A date people know by heart, such as a birthday. Typing it is faster.", instead: "input" },
    { text: "A range of dates. It selects one day." },
  ],
  usage: `"use client";

import { useState } from "react";
import { Calendar } from "@/components/nuklo/calendar";

export function DeliveryDay() {
  const [day, setDay] = useState("2027-01-14");
  return <Calendar defaultMonth="2027-01" value={day} onValueChange={setDay} />;
}`,
  keyboard: [
    { keys: ["Tab"], action: "Moves from the month arrows to one day of the month." },
    { keys: ["←", "→"], action: "Goes to the previous or next day." },
    { keys: ["↑", "↓"], action: "Goes to the same day of the previous or next week. The month changes when needed." },
    { keys: ["Enter", "Space"], action: "Selects the day." },
  ],
  accessibility: [
    "Each day is read as a full date, such as “Thursday, January 14, 2027”.",
    "The new month is announced when it changes.",
    "Only one day is in the tab order, so people do not press Tab thirty times.",
  ],
  motion: ["Nothing moves. The month always has six weeks, so the height does not change."],
  responsive: ["The size is fixed and fits a 320 px screen."],
  performance: ["Names of days and months come from the browser's `Intl`, so there is no date library."],
  forAgents: [
    "Dates are text in the form `YYYY-MM-DD`, with no time zone. Do not pass a `Date`.",
    "`defaultMonth` is required, as `YYYY-MM`. This keeps the server and the browser in agreement.",
    "There is no way to disable days yet. Check the date when it is chosen.",
  ],
  related: ["date-picker", "form-field"],
};
