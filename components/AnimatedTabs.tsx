"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Tab = {
  label: string;
  title: string;
  copy: string;
};

export function AnimatedTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-3">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product workflow tabs">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={cn(
              "relative rounded-full px-3 py-2 text-sm font-bold transition",
              active === index ? "text-bone" : "text-muted hover:text-bone"
            )}
          >
            {active === index ? (
              <motion.span
                layoutId="active-tab-pill"
                className="absolute inset-0 rounded-full bg-volt"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="mt-4 rounded-[8px] border border-white/10 bg-ink-900/72 p-4"
      >
        <p className="text-lg font-semibold text-bone">{tabs[active].title}</p>
        <p className="mt-2 text-sm leading-6 text-mist">{tabs[active].copy}</p>
      </motion.div>
    </div>
  );
}
