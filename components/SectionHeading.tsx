import { StatusPill } from "@/components/StatusPill";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <StatusPill tone="neutral" className="mb-5">
          {eyebrow}
        </StatusPill>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold leading-[1.04] text-bone sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-5 text-base leading-7 text-mist sm:text-lg">{copy}</p>
      ) : null}
    </div>
  );
}
