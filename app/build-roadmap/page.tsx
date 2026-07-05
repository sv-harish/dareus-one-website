import type { Metadata } from "next";
import { ServerCog } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";

export const metadata: Metadata = {
  title: {
    absolute: "Build Roadmap — Dareus One"
  },
  description:
    "Dareus One's early MVP infrastructure roadmap for Suku Panda and Pagarkai."
};

const sukuNeeds = [
  "website widget deployment",
  "product catalog storage",
  "session event tracking",
  "behavior-trigger logic",
  "verified product knowledge",
  "controlled AI responses",
  "analytics for recommendation and conversion signals"
];

const pagarkaiNeeds = [
  "mobile-first order entry",
  "stall session tracking",
  "payment status marking",
  "offline-friendly workflows",
  "session summaries",
  "basic analytics for vendor usage and retention"
];

const infrastructureFocus = [
  "secure backend APIs",
  "database storage",
  "product/session data handling",
  "authentication",
  "analytics events",
  "AI usage monitoring",
  "logging and error tracking",
  "cost controls",
  "staged deployment environments"
];

const responsiblePriorities = [
  "limited test users",
  "clear data separation",
  "minimal data collection",
  "no unnecessary customer personal data",
  "cost monitoring",
  "safe AI usage",
  "business-approved product facts",
  "practical usage analytics"
];

const phases = [
  {
    title: "Phase 1: Discovery and workflow validation",
    copy:
      "Interview ecommerce store owners and street food vendors. Observe current workflows. Identify repeated pain points. Define the narrowest useful MVP."
  },
  {
    title: "Phase 2: MVP prototype",
    copy:
      "Build the first usable product loop. Test with real users. Measure whether users complete the workflow without founder help."
  },
  {
    title: "Phase 3: Controlled pilot",
    copy:
      "Deploy to a small number of users. Track usage, friction, errors, and retention. Improve the product based on observed behavior."
  }
];

export default function BuildRoadmapPage() {
  return (
    <>
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="section-shell">
          <Reveal>
            <StatusPill>Build Roadmap</StatusPill>
            <h1 className="masked-heading mt-7 max-w-4xl text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
              Build Roadmap
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist">
              Preparing the foundation for early MVP testing.
            </p>
          </Reveal>
        </div>
      </section>

      <RoadmapSection
        eyebrow="What is being built"
        title="Two product lines, one careful validation path."
      >
        <p className="max-w-3xl text-base leading-8 text-mist">
          Dareus One is currently preparing the technical foundation for two early product lines: Suku Panda and Pagarkai.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
          Both products are in discovery and early MVP validation. The current goal is to test real workflows with small businesses, measure usage, and build only around repeated operational pain.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <BuildCard
            title="Suku Panda"
            copy="A behavior-aware ecommerce assistant that helps unsure shoppers make clearer product decisions."
            items={sukuNeeds}
          />
          <BuildCard
            title="Pagarkai"
            copy="A simple private stall counter for street food vendors."
            items={pagarkaiNeeds}
          />
        </div>
      </RoadmapSection>

      <RoadmapSection
        eyebrow="Infrastructure"
        title="Why cloud infrastructure matters."
      >
        <p className="max-w-3xl text-base leading-8 text-mist">
          The products need a reliable cloud foundation for testing, deployment, analytics, and controlled scaling.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
          The near-term infrastructure focus includes:
        </p>
        <PillGrid items={infrastructureFocus} />
      </RoadmapSection>

      <RoadmapSection
        eyebrow="Build approach"
        title="Responsible build approach."
      >
        <p className="max-w-3xl text-base leading-8 text-mist">
          Dareus One is not trying to scale before validation.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
          The first technical priority is to support small, controlled MVP tests with clear boundaries.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
          The build will prioritize:
        </p>
        <PillGrid items={responsiblePriorities} />
      </RoadmapSection>

      <RoadmapSection
        eyebrow="90-day direction"
        title="90-day execution direction."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {phases.map((phase, index) => (
            <Reveal key={phase.title} delay={index * 0.04}>
              <article className="h-full rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-volt/24 bg-volt/[0.08] text-sm font-bold text-volt">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-7 text-bone">{phase.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mist">{phase.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </RoadmapSection>

      <RoadmapSection
        eyebrow="Success"
        title="What success looks like."
        className="pb-16 sm:pb-24"
      >
        <div className="rounded-[8px] border border-white/10 bg-radial-soft p-6 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-volt/24 bg-volt/[0.08] text-volt">
            <ServerCog className="h-6 w-6" />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-8 text-mist">
            Success is not traffic, signups, or demo interest.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
            Success means real users repeatedly use the product in the setting it was built for.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
            For Suku Panda, that means store owners see useful buying-assistance behavior.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
            For Pagarkai, that means vendors can use the counter during real stall sessions without slowing down.
          </p>
        </div>
      </RoadmapSection>
    </>
  );
}

function RoadmapSection({
  eyebrow,
  title,
  children,
  className = "py-12 sm:py-16"
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className} aria-labelledby={`${eyebrow.toLowerCase().replace(/\s+/g, "-")}-title`}>
      <div className="section-shell">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{eyebrow}</p>
          <h2
            id={`${eyebrow.toLowerCase().replace(/\s+/g, "-")}-title`}
            className="mt-4 text-balance text-3xl font-semibold text-bone sm:text-4xl"
          >
            {title}
          </h2>
          <div className="mt-6">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}

function BuildCard({
  title,
  copy,
  items
}: {
  title: string;
  copy: string;
  items: string[];
}) {
  return (
    <article className="h-full rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit sm:p-6">
      <h3 className="text-2xl font-semibold text-bone">{title}</h3>
      <p className="mt-3 text-base leading-7 text-mist">{copy}</p>
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.1em] text-muted">
        The MVP requires
      </p>
      <PillGrid items={items} compact />
    </article>
  );
}

function PillGrid({
  items,
  compact = false
}: {
  items: string[];
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "mt-3" : "mt-5"}`}>
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-sm font-semibold leading-6 text-mist"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
