import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  tone = "dark",
  className,
}: {
  index: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]",
        tone === "dark" ? "text-muted" : "text-paper/60",
        className,
      )}
    >
      <span className={tone === "dark" ? "text-navy" : "text-paper"}>
        {index}
      </span>
      <span
        aria-hidden
        className={cn("h-px w-8", tone === "dark" ? "bg-ink/25" : "bg-paper/30")}
      />
      <span>{children}</span>
    </div>
  );
}
