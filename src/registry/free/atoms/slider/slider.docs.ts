import type { ComponentDocs } from "@/core/domain/component-docs";

export const sliderDocs: ComponentDocs = {
  whenToUse: [
    "A value where the feeling matters more than the exact number: a volume, a limit, a price filter.",
    "When the result changes on the page while people drag.",
  ],
  whenNotToUse: [
    { text: "An exact number.", instead: "input" },
    { text: "A range with two ends. It has one handle." },
  ],
  usage: `"use client";

import { useState } from "react";
import { Slider } from "@/components/nuklo/slider";

export function PriceFilter() {
  const [price, setPrice] = useState(140);

  return (
    <div>
      <label htmlFor="price">Highest price: \${price}</label>
      <Slider id="price" min={20} max={240} step={10} value={price} onValueChange={setPrice} />
    </div>
  );
}`,
  keyboard: [
    { keys: ["←", "→"], action: "Changes the value by one step. ↓ and ↑ do the same." },
    { keys: ["Page Up", "Page Down"], action: "Changes it by a larger step." },
    { keys: ["Home", "End"], action: "Goes to the lowest or highest value." },
  ],
  accessibility: [
    "It is a native range input, so every screen reader knows it.",
    "For a unit, pass `aria-valuetext`, such as “140 dollars”.",
  ],
  motion: ["The track follows the handle with no delay."],
  responsive: ["It fills its container, and it works with a finger."],
  performance: ["It runs on every movement. Wait until people stop before asking the server."],
  forAgents: [
    "`onValueChange` gives a number. `onChange` gives the event.",
    "Always show the value beside it.",
    "If you pass `value`, update it in `onValueChange`.",
  ],
  related: ["input", "progress"],
  props: {
    min: "Lowest value.",
    max: "Highest value.",
    onValueChange: "Runs with the number on every movement.",
  },
  inherited: {
    SliderProps: [
      { name: "step", type: "number", description: "Distance between values. The browser uses 1." },
    ],
  },
};
