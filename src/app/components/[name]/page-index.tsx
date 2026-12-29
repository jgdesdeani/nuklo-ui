"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { sections, type SectionId } from "./sections";

/** Links to each section. The one being read is highlighted. */
export function PageIndex({ className }: { className?: string }) {
  const [current, setCurrent] = useState<SectionId>("preview");

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= 140;
      });
      // The last sections cannot reach the top, so the link people pressed decides between them.
      const target = sections.find(({ id }) => `#${id}` === window.location.hash);
      const targetTop = target && document.getElementById(target.id)?.getBoundingClientRect().top;
      const targetInView = targetTop !== undefined && targetTop >= 0 && targetTop < window.innerHeight;
      const section = atEnd ? (targetInView ? target : sections.at(-1)) : passed.at(-1);
      setCurrent(section?.id ?? "preview");
    }
    function schedule() {
      if (frame === 0) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <nav aria-label="On this page" className={cn("text-sm", className)}>
      <p className="mb-3 text-xs text-muted-foreground">On this page</p>
      <ul className="grid gap-2">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={section.id === current ? "location" : undefined}
              className={cn(
                "rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                section.id === current ? "font-medium text-foreground" : "text-muted-foreground",
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
