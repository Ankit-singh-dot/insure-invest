import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em]",
        tone === "dark" ? "text-navy" : "text-paper/70",
        className,
      )}
    >
      {children}
    </p>
  );
}
