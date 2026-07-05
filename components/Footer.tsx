import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { contact, footerLinks, products, site, stageStatus } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950/86">
      <div className="section-shell py-10 sm:py-14">
        <div className="grid gap-9 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div>
            <LogoMark />
            <p className="mt-5 max-w-xl text-lg font-medium text-bone">
              {site.positioning}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {stageStatus}
            </p>
            <a
              href={contact.mailto}
              className="mt-5 inline-flex text-sm font-bold text-volt transition hover:text-[#159fbe]"
            >
              Contact: {contact.email}
            </a>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Pages
              </p>
              <div className="mt-4 grid gap-3 text-sm text-mist">
                {site.nav.map((item) => (
                  <Link key={item.href} href={item.href} className="transition hover:text-volt">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Products
              </p>
              <div className="mt-4 grid gap-3 text-sm text-mist">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products#${product.id}`}
                    className="transition hover:text-volt"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                Trust
              </p>
              <div className="mt-4 grid gap-3 text-sm text-mist">
                {footerLinks.map((link) =>
                  "external" in link && link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-volt"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.href} href={link.href} className="transition hover:text-volt">
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
