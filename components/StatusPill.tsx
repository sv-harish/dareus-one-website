import { cn } from "@/lib/utils";

type StatusPillProps = {
  children: React.ReactNode;
  tone?: "green" | "gold" | "neutral";
  className?: string;
};

export function StatusPill({
  children,
  tone = "green",
  className
}: StatusPillProps) {
  const tones = {
    green:
      "border-volt/35 bg-volt/[0.1] text-[#0b7088] shadow-[0_0_22px_rgba(32,183,213,0.08)]",
    gold:
      "border-signal/35 bg-signal/[0.1] text-[#2f7b2e] shadow-[0_0_22px_rgba(87,184,71,0.08)]",
    neutral: "border-white/12 bg-white/[0.055] text-mist"
  };

  return (
    <span
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border px-3 py-1.5 text-left text-xs font-bold uppercase leading-5 tracking-[0.08em]",
        tones[tone],
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "green" && "bg-volt shadow-[0_0_14px_rgba(32,183,213,0.48)]",
          tone === "gold" && "bg-signal shadow-[0_0_14px_rgba(87,184,71,0.4)]",
          tone === "neutral" && "bg-mist"
        )}
      />
      {children}
    </span>
  );
}
