"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  MessageSquareText,
  MousePointerClick,
  Sparkles
} from "lucide-react";
import { ConceptLabel, MockupShell } from "@/components/MockupPrimitives";
import { products } from "@/content/site";
import { cn } from "@/lib/utils";

const suku = products[0];
const pagarkai = products[1];

const loopTransition = {
  duration: 12,
  repeat: Infinity,
  ease: [0.22, 1, 0.36, 1]
} as const;

type MockupProps = {
  compact?: boolean;
  className?: string;
  animated?: boolean;
};

export function SukuPandaMockup({
  compact = false,
  className,
  animated = false
}: MockupProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useHasMounted();
  const shouldAnimate = hasMounted && animated && prefersReducedMotion === false;

  return (
    <MockupShell className={cn("overflow-hidden", className)} showLabel={!compact}>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex h-14 w-48 items-center justify-start">
          <Image
            src={suku.logo}
            alt="Suku Panda logo"
            width={260}
            height={92}
            className="max-h-14 w-full object-contain object-left drop-shadow-[0_10px_18px_rgba(18,33,61,0.08)]"
          />
        </div>
        <div className="rounded-full border border-volt/20 bg-volt/[0.08] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-volt">
          Buying doubt
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[8px] border border-white/10 bg-ink-900/72 p-3">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-muted">
            <MousePointerClick className="h-4 w-4 text-volt" />
            Shopper path
          </div>
          <div className="grid gap-2">
            {["Everyday Backpack", "Travel Backpack", "Everyday Backpack"].map((label, index) => (
              <motion.div
                key={`${label}-${index}`}
                animate={
                  shouldAnimate
                    ? getSukuPathAnimation(index)
                    : undefined
                }
                transition={loopTransition}
                className={cn(
                  "flex items-center justify-between rounded-[8px] border px-3 py-2 text-sm",
                  index === 2
                    ? "border-volt/28 bg-volt/[0.08] text-bone"
                    : "border-white/10 bg-white/[0.04] text-mist"
                )}
              >
                <span>{label}</span>
                <ChevronRight className="h-4 w-4 text-muted" />
              </motion.div>
            ))}
          </div>
          <motion.div
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 1, 0],
                    y: [6, 6, 0, 0, 0, 4]
                  }
                : undefined
            }
            transition={{ ...loopTransition, times: [0, 0.31, 0.38, 0.86, 0.94, 1] }}
            className="mt-3 inline-flex rounded-full border border-volt/28 bg-volt/[0.1] px-2.5 py-1 text-xs font-bold text-volt"
          >
            Comparison detected
          </motion.div>
        </div>

        <div className="rounded-[8px] border border-white/10 bg-ink-950/62 p-3">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-muted">
            <MessageSquareText className="h-4 w-4 text-signal" />
            Assistant prompt
          </div>
          <motion.div
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 1, 0],
                    y: [10, 10, 0, 0, 0, 5]
                  }
                : undefined
            }
            transition={{ ...loopTransition, times: [0, 0.38, 0.48, 0.86, 0.94, 1] }}
            className="rounded-[8px] border border-white/12 bg-white/[0.06] p-3 text-sm leading-6 text-bone"
          >
            Want help choosing based on what matters most?
          </motion.div>

          <div className="mt-3 flex flex-wrap gap-2">
            {suku.chips.map((chip) => {
              const active = chip === "Daily comfort";
              return (
                <motion.span
                  key={chip}
                  animate={
                    shouldAnimate && active
                      ? {
                          scale: [1, 1, 1.04, 1.04, 1],
                          backgroundColor: [
                            "rgba(255,255,255,0.055)",
                            "rgba(255,255,255,0.055)",
                            "rgba(32,183,213,0.13)",
                            "rgba(32,183,213,0.13)",
                            "rgba(255,255,255,0.055)"
                          ],
                          borderColor: [
                            "rgba(18,33,61,0.1)",
                            "rgba(18,33,61,0.1)",
                            "rgba(32,183,213,0.38)",
                            "rgba(32,183,213,0.38)",
                            "rgba(18,33,61,0.1)"
                          ]
                        }
                      : undefined
                  }
                  transition={{ ...loopTransition, times: [0, 0.48, 0.58, 0.86, 1] }}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-semibold",
                    active
                      ? "border-volt/35 bg-volt/[0.12] text-volt"
                      : "border-white/10 bg-white/[0.055] text-mist"
                  )}
                >
                  {chip}
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>

      <motion.div
        animate={
          shouldAnimate
            ? {
                y: [0, 0, -2, -2, 0],
                scale: [1, 1, 1.01, 1.01, 1]
              }
            : undefined
        }
        transition={{ ...loopTransition, times: [0, 0.58, 0.68, 0.92, 1] }}
        className={cn(
          "mt-3 rounded-[8px] border border-volt/22 bg-gradient-to-br from-volt/[0.12] to-white/[0.045] p-4",
          compact && "p-3"
        )}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-volt">
          <Sparkles className="h-4 w-4" />
          Recommendation example
        </div>
        <p className="mt-2 text-base font-semibold text-bone">Recommended: Everyday Backpack</p>
        <p className="mt-1 text-sm text-mist">Best fit for daily laptop carry and comfort.</p>
      </motion.div>

      {!compact ? (
        <div className="mt-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-3">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Store owner signal
          </p>
          <p className="mt-2 text-sm text-mist">{suku.insight[0]}</p>
          <p className="mt-1 text-sm text-volt">{suku.insight[1]}</p>
        </div>
      ) : null}
    </MockupShell>
  );
}

export function PagarkaiMockup({
  compact = false,
  className,
  animated = false
}: MockupProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useHasMounted();
  const shouldAnimate = hasMounted && animated && prefersReducedMotion === false;

  return (
    <MockupShell className={cn("overflow-hidden", className)} showLabel={!compact}>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex h-14 w-48 items-center justify-start">
          <Image
            src={pagarkai.logo}
            alt="Pagarkai logo"
            width={260}
            height={78}
            className="max-h-14 w-full object-contain object-left drop-shadow-[0_10px_18px_rgba(18,33,61,0.08)]"
          />
        </div>
        <div className="rounded-full border border-signal/24 bg-signal/[0.08] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-signal">
          Stall session
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {pagarkai.items.map((item) => {
          const animatedItem = item === "Tea" || item === "Vada";
          return (
            <motion.div
              key={item}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              animate={
                shouldAnimate && animatedItem
                  ? {
                      scale: [1, 1, 1.03, 1.03, 1],
                      backgroundColor: [
                        "rgba(255,255,255,0.055)",
                        "rgba(255,255,255,0.055)",
                        "rgba(32,183,213,0.1)",
                        "rgba(32,183,213,0.1)",
                        "rgba(255,255,255,0.055)"
                      ],
                      borderColor: [
                        "rgba(18,33,61,0.1)",
                        "rgba(18,33,61,0.1)",
                        "rgba(32,183,213,0.28)",
                        "rgba(32,183,213,0.28)",
                        "rgba(18,33,61,0.1)"
                      ]
                    }
                  : undefined
              }
              transition={{
                ...loopTransition,
                times: item === "Tea" ? [0, 0.08, 0.16, 0.28, 0.38] : [0, 0.14, 0.22, 0.32, 0.44]
              }}
              className="flex min-h-14 items-center rounded-[8px] border border-white/10 bg-white/[0.055] px-3 text-left text-sm font-bold text-bone transition hover:border-volt/24 hover:bg-volt/[0.07]"
            >
              {item}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        animate={
          shouldAnimate
            ? {
                opacity: [0, 0, 1, 1, 1, 0],
                x: [16, 16, 0, 0, 0, 8]
              }
            : undefined
        }
        transition={{ ...loopTransition, times: [0, 0.2, 0.3, 0.86, 0.94, 1] }}
        className="mt-3 rounded-[8px] border border-white/12 bg-ink-900/78 p-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
              Rush order
            </p>
            <p className="mt-1 text-sm font-semibold text-bone">2 Tea + 1 Vada</p>
            <p className="mt-1 text-sm text-mist">Total &#8377;40</p>
          </div>
          <Clock3 className="h-5 w-5 text-signal" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <motion.span
            aria-hidden={!shouldAnimate}
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 0, 0],
                    scale: [0.98, 0.98, 1, 1, 0.98, 0.98]
                  }
                : { opacity: 0, scale: 0.98 }
            }
            style={shouldAnimate ? undefined : { display: "none" }}
            transition={{ ...loopTransition, times: [0, 0.28, 0.34, 0.48, 0.54, 1] }}
            className="rounded-full border border-signal/28 bg-signal/[0.08] px-2.5 py-1 text-xs font-semibold text-signal"
          >
            Pending
          </motion.span>
          <motion.span
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 1, 0],
                    scale: [0.98, 0.98, 1, 1, 1, 0.98]
                  }
                : undefined
            }
            transition={{ ...loopTransition, times: [0, 0.5, 0.58, 0.86, 0.94, 1] }}
            className="rounded-full border border-volt/28 bg-volt/[0.08] px-2.5 py-1 text-xs font-semibold text-volt"
          >
            Done
          </motion.span>
          <motion.span
            aria-hidden={!shouldAnimate}
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 0, 0],
                    scale: [0.98, 0.98, 1, 1, 0.98, 0.98]
                  }
                : { opacity: 0, scale: 0.98 }
            }
            style={shouldAnimate ? undefined : { display: "none" }}
            transition={{ ...loopTransition, times: [0, 0.34, 0.42, 0.58, 0.64, 1] }}
            className="rounded-full border border-white/12 bg-white/[0.055] px-2.5 py-1 text-xs font-semibold text-mist"
          >
            Unpaid
          </motion.span>
          <motion.span
            animate={
              shouldAnimate
                ? {
                    opacity: [0, 0, 1, 1, 1, 0],
                    scale: [0.98, 0.98, 1, 1, 1, 0.98]
                  }
                : undefined
            }
            transition={{ ...loopTransition, times: [0, 0.58, 0.66, 0.86, 0.94, 1] }}
            className="rounded-full border border-cyanmark/28 bg-cyanmark/[0.08] px-2.5 py-1 text-xs font-semibold text-cyanmark"
          >
            UPI
          </motion.span>
        </div>
      </motion.div>

      {!compact ? (
        <StallSummary shouldAnimate={shouldAnimate} />
      ) : (
        <StallSummary shouldAnimate={shouldAnimate} compact />
      )}
    </MockupShell>
  );
}

function StallSummary({
  compact = false,
  shouldAnimate
}: {
  compact?: boolean;
  shouldAnimate: boolean;
}) {
  return (
    <motion.div
      animate={
        shouldAnimate
          ? {
              opacity: [0, 0, 1, 1, 0],
              y: [12, 12, 0, 0, 6]
            }
          : undefined
      }
      transition={{ ...loopTransition, times: [0, 0.62, 0.72, 0.92, 1] }}
      className="mt-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-3"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-muted">
        <Check className="h-4 w-4 text-volt" />
        Today&apos;s Stall Summary
      </div>
      <div className={cn("mt-3 grid grid-cols-2 gap-2 text-sm", compact && "text-xs")}>
        {["Total ₹40", "Cash total", "UPI total", "Still pending", "What sold most"].map(
          (label) => (
            <span
              key={label}
              className="rounded-[8px] border border-white/10 bg-ink-900/72 px-3 py-2 text-mist"
            >
              {label}
            </span>
          )
        )}
      </div>
    </motion.div>
  );
}

export function ProductCockpit() {
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useHasMounted();
  const shouldAnimate = hasMounted && prefersReducedMotion === false;

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 24, rotateX: 4 } : false}
      animate={shouldAnimate ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
      transition={shouldAnimate ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] } : undefined}
      className="relative mx-auto w-full max-w-[600px] lg:max-w-none"
    >
      <div className="relative rounded-[8px] border border-white/12 bg-ink-850/92 p-3 shadow-cockpit backdrop-blur-xl">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-white/8 bg-ink-900/75 px-3 py-2">
          <div className="flex items-center gap-2">
            <CircleDot className="h-4 w-4 text-volt status-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
              Workflow previews
            </span>
          </div>
          <ConceptLabel />
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
          <SukuPandaMockup animated compact className="min-h-[430px]" />
          <div className="grid gap-3">
            <PagarkaiMockup animated compact className="min-h-[300px]" />
            <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Current build focus
              </p>
              <p className="mt-2 text-sm leading-6 text-mist">
                MVP workflows are being shaped around repeated buying and counter-operation pains.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function getSukuPathAnimation(index: number) {
  if (index === 0) {
    return {
      opacity: [1, 1, 0.7, 0.7, 0.7, 1],
      scale: [1.01, 1.01, 1, 1, 1, 1],
      backgroundColor: [
        "rgba(32,183,213,0.1)",
        "rgba(32,183,213,0.1)",
        "rgba(255,255,255,0.04)",
        "rgba(255,255,255,0.04)",
        "rgba(255,255,255,0.04)",
        "rgba(32,183,213,0.1)"
      ],
      borderColor: [
        "rgba(32,183,213,0.28)",
        "rgba(32,183,213,0.28)",
        "rgba(18,33,61,0.1)",
        "rgba(18,33,61,0.1)",
        "rgba(18,33,61,0.1)",
        "rgba(32,183,213,0.28)"
      ]
    };
  }

  if (index === 1) {
    return {
      opacity: [0.7, 0.7, 1, 1, 0.7, 0.7],
      scale: [1, 1, 1.01, 1.01, 1, 1],
      backgroundColor: [
        "rgba(255,255,255,0.04)",
        "rgba(255,255,255,0.04)",
        "rgba(32,183,213,0.1)",
        "rgba(32,183,213,0.1)",
        "rgba(255,255,255,0.04)",
        "rgba(255,255,255,0.04)"
      ],
      borderColor: [
        "rgba(18,33,61,0.1)",
        "rgba(18,33,61,0.1)",
        "rgba(32,183,213,0.28)",
        "rgba(32,183,213,0.28)",
        "rgba(18,33,61,0.1)",
        "rgba(18,33,61,0.1)"
      ]
    };
  }

  return {
    opacity: [0.7, 0.7, 0.7, 1, 1, 1, 0.7],
    scale: [1, 1, 1, 1.01, 1.01, 1.01, 1],
    backgroundColor: [
      "rgba(255,255,255,0.04)",
      "rgba(255,255,255,0.04)",
      "rgba(255,255,255,0.04)",
      "rgba(32,183,213,0.1)",
      "rgba(32,183,213,0.1)",
      "rgba(32,183,213,0.1)",
      "rgba(255,255,255,0.04)"
    ],
    borderColor: [
      "rgba(18,33,61,0.1)",
      "rgba(18,33,61,0.1)",
      "rgba(18,33,61,0.1)",
      "rgba(32,183,213,0.28)",
      "rgba(32,183,213,0.28)",
      "rgba(32,183,213,0.28)",
      "rgba(18,33,61,0.1)"
    ]
  };
}

function useHasMounted() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return hasMounted;
}
