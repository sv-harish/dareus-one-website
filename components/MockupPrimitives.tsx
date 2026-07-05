import { conceptLabel } from "@/content/site";
import { cn } from "@/lib/utils";

export function ConceptLabel({ className }: { className?: string }) {
  return <span className={cn("mockup-label", className)}>{conceptLabel}</span>;
}

export function MockupShell({
  children,
  className,
  labelClassName,
  showLabel = true
}: {
  children: React.ReactNode;
  className?: string;
  labelClassName?: string;
  showLabel?: boolean;
}) {
  return (
    <div className={cn("glass-panel relative rounded-[8px] p-3 sm:p-4", className)}>
      {showLabel ? <ConceptLabel className={labelClassName} /> : null}
      {children}
    </div>
  );
}
