import type { Metadata } from "next";
import { CheckCircle2, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatusPill } from "@/components/StatusPill";
import { contact } from "@/content/site";

const reachOutReasons = [
  "Ecommerce store owners interested in Suku Panda",
  "Street food vendors open to short discovery interviews",
  "Early partners, mentors, or startup program reviewers",
  "General company or product questions"
];

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dareus One for product conversations, vendor interviews, early pilot interest, and startup program verification."
};

export default function ContactPage() {
  return (
    <>
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div className="section-shell">
          <Reveal>
            <StatusPill>Contact</StatusPill>
            <h1 className="masked-heading mt-7 max-w-4xl text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
              Contact Dareus One.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-mist">
              For product conversations, vendor interviews, early pilot interest, or startup program verification, reach out through the company email or LinkedIn.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 pt-4 sm:pb-24">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="rounded-[8px] border border-white/10 bg-ink-850/88 p-6 shadow-cockpit sm:p-8">
                <SectionHeading
                  eyebrow="Company Contact"
                  title="A simple way to reach the founder-led team."
                  copy="A short message with your business type, product interest, or context is enough."
                />
                <div className="mt-7 grid gap-3">
                  <a
                    href={contact.mailto}
                    className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.045] p-4 text-sm font-bold text-bone transition hover:border-volt/30 hover:bg-volt/[0.06]"
                  >
                    <Mail className="h-5 w-5 text-volt" />
                    Contact: {contact.email}
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.045] p-4 text-sm font-bold text-bone transition hover:border-volt/30 hover:bg-volt/[0.06]"
                  >
                    <Linkedin className="h-5 w-5 text-volt" />
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[8px] border border-white/10 bg-ink-850/88 p-6 shadow-cockpit sm:p-8">
                <h2 className="text-2xl font-semibold text-bone">Who should reach out</h2>
                <div className="mt-5 grid gap-3">
                  {reachOutReasons.map((reason) => (
                    <div
                      key={reason}
                      className="flex items-start gap-3 rounded-[8px] border border-white/10 bg-white/[0.045] p-4 text-sm font-semibold leading-6 text-mist"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
