"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const shouldAnimate = hasMounted && prefersReducedMotion === false;

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <motion.div
      className={cn(className)}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        shouldAnimate ? { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] } : undefined
      }
    >
      {children}
    </motion.div>
  );
}
