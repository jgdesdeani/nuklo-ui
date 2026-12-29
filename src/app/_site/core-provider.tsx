"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { corePresets, radiusScale } from "@/core/domain/design-tokens";

interface CoreSettings {
  color: string;
  radius: number;
  setColor: (color: string) => void;
  setRadius: (radius: number) => void;
}

const CoreContext = createContext<CoreSettings | null>(null);

/** Holds the color and corner the visitor picked, and applies them to the whole site. */
export function CoreProvider({ children }: { children: ReactNode }) {
  const [color, setColorState] = useState<string>(corePresets[0].value);
  const [radius, setRadiusState] = useState<number>(radiusScale.base);

  function setColor(next: string) {
    setColorState(next);
    document.documentElement.style.setProperty("--core", next);
  }

  function setRadius(next: number) {
    setRadiusState(next);
    document.documentElement.style.setProperty("--radius", `${next / 16}rem`);
  }

  return <CoreContext value={{ color, radius, setColor, setRadius }}>{children}</CoreContext>;
}

export function useCore(): CoreSettings {
  const settings = useContext(CoreContext);
  if (!settings) throw new Error("useCore must be used inside CoreProvider");
  return settings;
}
