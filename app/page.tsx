import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { ProductCards } from "@/components/ProductCards";
import { ProductCockpit } from "@/components/ProductMockups";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatusPill } from "@/components/StatusPill";
import { founder } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <Reveal>
              <div>
                <StatusPill>MVP in development</StatusPill>
                <h1 className="masked-heading mt-5 text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl lg:text-[3.8rem] xl:text-[4.15rem]">
                  Focused storefront software for small sellers.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-mist sm:text-lg sm:leading-8">
                  Dareus One builds simple tools for selling moments where small businesses lose clarity.
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                  Our first product lines are Suku Panda, an ecommerce buying assistant for unsure shoppers, and Pagarkai, a private stall counter for busy food vendors.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CTAButton href="/company" className="w-full sm:w-auto">
                    Company Background
                  </CTAButton>
                </div>
              </div>
            </Reveal>

            <ProductCockpit />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24" aria-labelledby="builds-title">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Product Lines"
              title="Two practical workflows in development."
              copy="A quick scan of the first two product lines."
            />
          </Reveal>
          <ProductCards />
        </div>
      </section>

      <section className="py-16 sm:py-24" aria-labelledby="credibility-title">
        <div className="section-shell">
          <Reveal>
            <div className="grid gap-7 rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit sm:p-8 lg:grid-cols-[0.52fr_1.48fr] lg:items-center">
              <div className="max-w-[260px] overflow-hidden rounded-[8px] border border-white/10 bg-ink-900/60 p-2">
                <Image
                  src={founder.photo}
                  alt="S. V. Harish, founder of Dareus One"
                  width={720}
                  height={720}
                  className="aspect-[4/5] w-full rounded-[6px] object-cover object-center"
                />
              </div>

              <div>
                <StatusPill tone="gold">Founder-led company</StatusPill>
                <h2
                  id="credibility-title"
                  className="mt-6 text-balance text-3xl font-semibold text-bone sm:text-4xl"
                >
                  A founder-led company shaped by selling conversations.
                </h2>
                <p className="mt-5 text-base leading-8 text-mist">
                  S. V. Harish founded Dareus One after working across sales conversations, buyer hesitation, and small-business workflows.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <CTAButton href="/company" variant="secondary" className="w-full sm:w-auto">
                    Read Founder Story
                  </CTAButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 pt-4 sm:pb-24" aria-labelledby="cta-title">
        <div className="section-shell">
          <Reveal>
            <div className="rounded-[8px] border border-white/10 bg-radial-soft p-6 sm:p-9">
              <StatusPill>Customer discovery underway</StatusPill>
              <h2
                id="cta-title"
                className="mt-6 text-balance text-3xl font-semibold text-bone sm:text-4xl"
              >
                See what each product is trying to solve.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-mist">
                The product page explains each workflow separately, with the product direction and realistic examples behind each MVP.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton href="/products" className="w-full sm:w-auto">
                  View Products
                </CTAButton>
                <CTAButton href="/contact" variant="secondary" className="w-full sm:w-auto">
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
