import type { Metadata } from "next";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Basic privacy policy for the Dareus One website."
};

const sections = [
  {
    title: "Overview",
    copy: "This website introduces Dareus One and its product lines. The products are in MVP development, so this policy will be updated as product pilots and services evolve."
  },
  {
    title: "Information We May Collect",
    copy: "If you contact Dareus One, we may receive your name, email address, company context, LinkedIn profile, and any message you choose to send. Future product tests may collect basic account, product, session, or usage information needed to operate the test."
  },
  {
    title: "How We Use Information",
    copy: "We use information to respond to messages, understand product interest, improve MVP workflows, and run limited product tests. We do not claim broad customer analytics, advertising, or third-party selling of personal information on this website."
  },
  {
    title: "Sharing",
    copy: "Dareus One may use trusted service providers for hosting, email, analytics, or product infrastructure as the company develops. Information is shared only when needed to operate the website, communicate, or support product testing."
  },
  {
    title: "Retention",
    copy: "Contact messages and early product-test information may be retained while they are useful for communication, product development, or basic company records. You can request deletion where applicable."
  },
  {
    title: "Contact",
    copy: `For privacy questions, contact ${contact.email}.`
  }
];

export default function PrivacyPage() {
  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Last updated: July 2026
          </p>
          <h1 className="masked-heading mt-5 text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            A simple policy for an early-stage company website and product MVP work.
          </p>
        </div>

        <div className="mt-10 grid gap-4">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[8px] border border-white/10 bg-ink-850/88 p-5 shadow-cockpit sm:p-6"
            >
              <h2 className="text-xl font-semibold text-bone">{section.title}</h2>
              <p className="mt-3 text-base leading-8 text-mist">{section.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
