"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { pickTransition } from "@/lib/motion-presets";
import { Button } from "@/registry/free/atoms/button";

const samples = [
  { preset: "quick", title: "Quick", use: "Labels and icons that swap" },
  { preset: "reveal", title: "Reveal", use: "Panels that open and charts that draw" },
  { preset: "settle", title: "Settle", use: "Markers that move to a new choice" },
] as const;

export function MotionSamples() {
  const reducedMotion = useReducedMotion();
  const [moved, setMoved] = useState(false);

  return (
    <div>
      <div className="grid gap-6">
        {samples.map((sample) => (
          <div key={sample.preset} className="grid items-center gap-x-8 gap-y-3 sm:grid-cols-3">
            <div>
              <h3 className="font-medium">{sample.title}</h3>
              <p className="text-sm text-muted-foreground">{sample.use}</p>
            </div>
            <div className={`flex rounded-full bg-secondary p-1 sm:col-span-2 ${moved ? "justify-end" : "justify-start"}`}>
              <motion.span
                layout
                transition={pickTransition(sample.preset, reducedMotion)}
                className="size-8 rounded-full bg-core shadow-sm"
              />
            </div>
          </div>
        ))}
      </div>
      <Button className="mt-8" onClick={() => setMoved((value) => !value)}>Play all three</Button>
    </div>
  );
}
