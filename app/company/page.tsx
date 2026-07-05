import type { Metadata } from "next";
import Image from "next/image";
import {
  BriefcaseBusiness,
  GraduationCap,
  Linkedin,
  MapPin,
  UserRound
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatusPill } from "@/components/StatusPill";
import { companyFacts, founder, roadmap, stageStatus } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Company — Dareus One"
  },
  description:
    "Dareus One is a founder-led company building focused MVP workflows for Suku Panda and Pagarkai."
};

export default function CompanyPage() {
  return (
    <>
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="section-shell">
          <Reveal>
            <StatusPill>Founder-led company</StatusPill>
            <h1 className="masked-heading mt-7 max-w-5xl text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
              Practical storefront tools for small sellers.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist">
              Dareus One is building focused product lines for moments where small businesses lose clarity: shoppers who need help choosing and vendors who need control during a rush.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{stageStatus}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="about-title">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <SectionHeading
                eyebrow="About Dareus One"
                title="A small company with a narrow problem focus."
                copy="Dareus One is focused on practical software for small sellers, starting with two narrow workflows: buying decisions and counter operations."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-3 sm:grid-cols-2">
                {companyFacts.map((fact) => (
                  <div
                    key={fact}
                    className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4 text-sm font-semibold leading-6 text-mist"
                  >
                    {fact}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="stage-title">
        <div className="section-shell">
          <Reveal>
            <div className="grid gap-6 rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <StatusPill>Current stage</StatusPill>
                <h2 id="stage-title" className="mt-6 text-3xl font-semibold text-bone sm:text-4xl">
                  MVP workflows are being shaped into testable products.
                </h2>
                <p className="mt-4 text-base leading-8 text-mist">
                  The company is moving carefully from product-direction work into deployable first versions that can be tested with real ecommerce and food-vendor workflows.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-sm font-bold uppercase tracking-[0.1em] text-muted">
                    Suku Panda
                  </p>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    Ecommerce buying decisions and shopper hesitation.
                  </p>
                </div>
                <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-sm font-bold uppercase tracking-[0.1em] text-muted">
                    Pagarkai
                  </p>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    Counter operations, payment status, pending items, and stall summaries.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="next-title">
        <div className="section-shell">
          <Reveal>
            <div className="rounded-[8px] border border-white/10 bg-radial-soft p-6 sm:p-9">
              <StatusPill tone="gold">What comes next</StatusPill>
              <h2 id="next-title" className="mt-6 text-3xl font-semibold text-bone sm:text-4xl">
                What We&apos;re Building Next
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-mist">
                Dareus One is moving from static product flows to deployable pilot versions that can support real accounts, stored session/product data, and usage signals from actual tests. Cloud credits would help us run early MVP environments and improve the products before broader release.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="roadmap-title">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Roadmap"
              title="A stage-based path, without invented milestones."
              copy="The plan is to move carefully from working MVP flows to small real-world tests and product iteration."
            />
          </Reveal>

          <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {roadmap.map((item, index) => (
              <Reveal key={item.stage} delay={index * 0.04} className="h-full">
                <div className="flex h-full min-h-[210px] min-w-0 flex-col overflow-visible rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit transition duration-300 hover:border-volt/24 hover:shadow-glow">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-volt/24 bg-volt/[0.08] text-sm font-bold text-volt">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-6 text-bone">{item.stage}</h3>
                  <p className="mt-3 text-sm leading-6 text-mist">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="founder" className="scroll-mt-28 py-12 sm:py-20" aria-labelledby="founder-title">
        <div className="section-shell">
          <Reveal>
            <div className="grid gap-7 rounded-[8px] border border-white/10 bg-ink-850/86 p-5 shadow-cockpit sm:p-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-[8px] border border-white/10 bg-ink-900/60 p-2 shadow-cockpit">
                  <Image
                    src={founder.photo}
                    alt="S. V. Harish, founder of Dareus One"
                    width={720}
                    height={720}
                    className="aspect-[4/5] w-full rounded-[6px] object-cover object-center"
                    priority
                  />
                </div>
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3 text-sm font-bold text-bone transition hover:border-volt/35 hover:bg-volt/[0.08] hover:text-volt"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn Profile
                </a>
              </div>

              <div>
                <StatusPill tone="gold">Founder</StatusPill>
                <h2 id="founder-title" className="mt-6 text-3xl font-semibold text-bone sm:text-4xl">
                  {founder.name}
                </h2>
                <p className="mt-3 text-base font-semibold text-volt">{founder.role}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <InfoCard icon={<UserRound className="h-5 w-5" />} label="Founder" value={founder.name} />
                  <InfoCard icon={<MapPin className="h-5 w-5" />} label="Location" value={founder.location} />
                  <InfoCard icon={<GraduationCap className="h-5 w-5" />} label="Education" value={founder.education} />
                </div>

                <div className="mt-5 rounded-[8px] border border-white/10 bg-white/[0.045] p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-muted">
                    <BriefcaseBusiness className="h-5 w-5 text-signal" />
                    Founder context
                  </div>
                  <p className="mt-5 text-base leading-8 text-mist">{founder.experience}</p>
                  <p className="mt-5 text-base leading-8 text-mist">{founder.focus}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 pb-16 pt-8 sm:pb-24" aria-labelledby="contact-title">
        <div className="section-shell">
          <Reveal>
            <div className="rounded-[8px] border border-white/10 bg-ink-850/88 p-6 shadow-cockpit sm:p-8">
              <StatusPill>Contact</StatusPill>
              <h2 id="contact-title" className="mt-6 text-3xl font-semibold text-bone sm:text-4xl">
                Contact Dareus One
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
                For product conversations, early reviews, or company questions, use the company email or LinkedIn profile.
              </p>
              <div className="mt-7">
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

function InfoCard({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4 transition duration-300 hover:border-volt/24 hover:bg-volt/[0.04]">
      <span className="text-volt">{icon}</span>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.1em] text-muted">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-bone">{value}</p>
    </div>
  );
}
