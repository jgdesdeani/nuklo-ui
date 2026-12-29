import type { ComponentDocs } from "@/core/domain/component-docs";

export const datePickerDocs: ComponentDocs = {
  whenToUse: ["A due date or a start date inside a form.", "When the day of the week helps to choose."],
  whenNotToUse: [
    { text: "The calendar should always be visible.", instead: "calendar" },
    { text: "Birthdays and other dates far away.", instead: "input" },
  ],
  usage: `"use client";

import { useState } from "react";
import { DatePicker } from "@/components/nuklo/date-picker";

export function DueDate() {
  const [day, setDay] = useState<string>();

  return (
    <div className="grid gap-2">
      <label htmlFor="due">Due date</label>
      <DatePicker id="due" value={day} onValueChange={setDay} />
    </div>
  );
}`,
  keyboard: [
    { keys: ["Enter", "Space"], action: "Opens the calendar, and then selects a day." },
    { keys: ["←", "→", "↑", "↓"], action: "Moves between days and weeks." },
    { keys: ["Esc"], action: "Closes the calendar and returns the focus." },
  ],
  accessibility: [
    "Each day is read as a full date.",
    "Label the button with a `label` that points to its `id`.",
  ],
  motion: ["The panel fades and grows in 0.15 seconds, and closes when a day is chosen."],
  responsive: ["The field fills its container. The calendar opens to the side with more room."],
  performance: ["The calendar is only in the page while it is open."],
  forAgents: [
    "Dates are text in the form `YYYY-MM-DD`. Do not pass a `Date`.",
    "Set `locale` and `weekStartsOn` together: they do not depend on each other.",
    "The value is not sent with a form. Add a hidden input with the value if you need it.",
  ],
  related: ["calendar", "form-field", "popover"],
  props: {
    calendarLabel: "Accessible name of the panel.",
  },
};
