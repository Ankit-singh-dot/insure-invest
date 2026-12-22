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
        "whitespace-nowrap text-[13px] font-medium tracking-[0.02em]",
        tone === "dark" ? "text-navy" : "text-white/80",
        className,
      )}
    >
      {children}
    </p>
  );
}
