"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "@/content/site";

export function ProductCards() {
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = prefersReducedMotion === false;

  return (
    <motion.article
      whileHover={shouldAnimate ? { y: -4 } : undefined}
      transition={{ duration: 0.24 }}
      className="group rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit transition hover:border-volt/24 hover:bg-ink-900/80 hover:shadow-glow"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex h-20 items-center justify-start">
            <Image
              src={product.logo}
              alt={`${product.name} logo`}
              width={300}
              height={110}
              className="max-h-20 w-full max-w-[260px] object-contain object-left drop-shadow-[0_14px_26px_rgba(18,33,61,0.08)]"
            />
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-bone">{product.name}</h3>
          <p className="mt-1 text-base font-semibold text-volt">{product.slogan}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-mist">{product.teaser}</p>
        </div>
        <a
          href={`/products#${product.id}`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/12 px-4 text-sm font-bold text-bone transition hover:border-volt/35 hover:bg-volt/[0.08] hover:text-volt"
        >
          View product
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.article>
  );
}
