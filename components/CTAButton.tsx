import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className
}: CTAButtonProps) {
  const variants = {
    primary:
      "cta-sweep bg-bone text-[#ffffff] shadow-glow hover:bg-[#1b6685]",
    secondary:
      "border border-white/14 bg-white/[0.05] text-bone hover:border-white/24 hover:bg-white/[0.08]",
    ghost:
      "border border-transparent bg-transparent text-mist hover:border-white/12 hover:bg-white/[0.06] hover:text-bone"
  };

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition duration-300",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
