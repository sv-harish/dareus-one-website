"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CTAButton } from "@/components/CTAButton";
import { LogoMark } from "@/components/LogoMark";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
};

export function Header({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-[1180px] rounded-[8px] border border-white/10 bg-ink-950/92 shadow-[0_16px_70px_rgba(18,33,61,0.12)] backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-3 sm:px-4">
          <Link href="/" aria-label="Dareus One home" className="rounded-[8px]">
            <LogoMark className="h-12 w-[174px]" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-semibold text-muted transition duration-300 hover:bg-white/[0.06] hover:text-bone",
                    active && "bg-white/[0.08] text-bone"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-volt transition-transform duration-300",
                      active && "scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <CTAButton
              href="/contact"
              variant={pathname === "/contact" ? "ghost" : "secondary"}
              className="min-h-10 px-4"
            >
              Contact
            </CTAButton>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-bone transition hover:bg-white/[0.1] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-300 md:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile navigation" className="border-t border-white/10 p-3">
              <div className="grid gap-1">
                {nav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-[8px] px-4 py-3 text-sm font-semibold text-muted transition hover:bg-white/[0.06] hover:text-bone",
                        active && "bg-white/[0.08] text-bone"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
              <CTAButton href="/contact" className="mt-3 w-full">
                Contact Dareus One
              </CTAButton>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
