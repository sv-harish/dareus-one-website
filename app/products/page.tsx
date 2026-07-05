import type { Metadata } from "next";
import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { PagarkaiMockup, SukuPandaMockup } from "@/components/ProductMockups";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";
import { conceptLabel, products } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Products — Dareus One"
  },
  description:
    "Explore Suku Panda and Pagarkai, two focused MVP product lines for ecommerce stores and food vendors."
};

export default function ProductsPage() {
  const suku = products[0];
  const pagarkai = products[1];

  return (
    <>
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="section-shell">
          <Reveal>
            <StatusPill>Product Lines</StatusPill>
            <h1 className="masked-heading mt-7 max-w-4xl text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
              Separate products for different storefront problems.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist">
              This page goes deeper into the two current workflows: Suku Panda for buyer hesitation and Pagarkai for busy counter operations.
            </p>
          </Reveal>
        </div>
      </section>

      <ProductSection
        id={suku.id}
        product={suku}
        mockup={<SukuPandaMockup />}
        infoCards={[
          {
            title: "Designed to avoid",
            items: suku.avoids
          },
          {
            title: "Core workflow",
            items: suku.flow
          }
        ]}
      />

      <ProductSection
        id={pagarkai.id}
        product={pagarkai}
        mockup={<PagarkaiMockup />}
        infoCards={[
          {
            title: "Designed to avoid",
            items: pagarkai.avoids
          },
          {
            title: "Core loop",
            items: ["Open stall", "Add order", "Mark done", "Mark paid", "Close stall", "See summary"]
          }
        ]}
        reverse
      />

      <section className="py-16 sm:py-24" aria-labelledby="focused-title">
        <div className="section-shell">
          <Reveal>
            <div className="rounded-[8px] border border-white/10 bg-radial-soft p-6 sm:p-9">
              <h2 id="focused-title" className="text-3xl font-semibold text-bone sm:text-4xl">
                Built narrowly, tested against real behavior.
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-mist">
                The next step is to turn these workflows into deployable pilot versions, test them with real operators, and simplify based on observed use.
              </p>
              <div className="mt-8">
                <CTAButton href="/contact" className="w-full sm:w-auto">
                  Contact Dareus One
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ProductSection({
  id,
  product,
  mockup,
  infoCards,
  reverse = false
}: {
  id: string;
  product: (typeof products)[number];
  mockup: React.ReactNode;
  infoCards: Array<{ title: string; items: readonly string[] }>;
  reverse?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-14 sm:py-20" aria-labelledby={`${id}-title`}>
      <div className="section-shell">
        <div
          className={`grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <div className="flex h-28 w-full max-w-[390px] items-center justify-start">
              <Image
                src={product.logo}
                alt={`${product.name} logo`}
                width={430}
                height={150}
                priority={id === "suku-panda"}
                className="max-h-28 w-full object-contain object-left drop-shadow-[0_16px_30px_rgba(18,33,61,0.1)]"
              />
            </div>
            <StatusPill className="mt-7">{conceptLabel}</StatusPill>
            <h2
              id={`${id}-title`}
              className="mt-5 text-balance text-3xl font-semibold leading-tight text-bone sm:text-5xl"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-volt">{product.slogan}</p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-mist">
              {product.description}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {infoCards.map((card) => (
                <InfoStatCard key={card.title} title={card.title} items={card.items} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>{mockup}</Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoStatCard({
  title,
  items
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="h-full rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit transition duration-300 hover:border-volt/24 hover:shadow-glow">
      <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-muted">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-sm font-semibold leading-6 text-mist"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
