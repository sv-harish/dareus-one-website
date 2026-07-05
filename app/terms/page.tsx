import type { Metadata } from "next";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Basic website terms for Dareus One."
};

const sections = [
  {
    title: "Website Use",
    copy: "This website is provided to share information about Dareus One, Suku Panda, and Pagarkai. The content is for general informational and product-evaluation purposes."
  },
  {
    title: "Product Stage",
    copy: "Suku Panda and Pagarkai are in MVP development. Website previews, workflows, examples, and roadmap items may change as product testing and customer discovery continue."
  },
  {
    title: "No Invented Guarantees",
    copy: "The website does not promise specific business outcomes, conversion improvement, revenue, availability, or launch dates. Any future product access will be governed by the terms shared at that time."
  },
  {
    title: "Intellectual Property",
    copy: "The Dareus One, Suku Panda, and Pagarkai names, logos, website content, product concepts, and visual materials belong to Dareus One or their respective owners."
  },
  {
    title: "Third-Party Links",
    copy: "This website may link to external sites such as LinkedIn. Dareus One is not responsible for the content or policies of third-party websites."
  },
  {
    title: "Contact",
    copy: `For questions about these terms, contact ${contact.email}.`
  }
];

export default function TermsPage() {
  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Last updated: July 2026
          </p>
          <h1 className="masked-heading mt-5 text-balance text-[2.8rem] font-semibold leading-[0.98] sm:text-6xl">
            Terms
          </h1>
          <p className="mt-6 text-lg leading-8 text-mist">
            Basic terms for using the Dareus One website.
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
