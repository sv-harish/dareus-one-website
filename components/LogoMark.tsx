import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  variant?: "full" | "compact";
  className?: string;
};

export function LogoMark({ variant = "full", className }: LogoMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        variant === "compact" ? "h-9 w-11" : "h-11 w-[178px]",
        className
      )}
    >
      <Image
        src={site.logo}
        alt="Dareus One logo"
        width={variant === "compact" ? 84 : 210}
        height={variant === "compact" ? 28 : 48}
        priority
        className="h-auto max-h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(18,33,61,0.08)]"
      />
    </span>
  );
}
