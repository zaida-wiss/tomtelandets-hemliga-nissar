import { Lightbulb } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Tomtepengar: alltid symbol + siffra. */
export function Mynt({ antal, className }: { antal: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.25em] tabular-nums", className)}>
      <span aria-hidden>🪙</span>
      <span>
        {antal}
        <span className="sr-only"> tomtepengar</span>
      </span>
    </span>
  );
}

/** Märker det som inte är beslutat. */
export function Forslag({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-dashed border-varmvit/60 px-2 py-0.5 text-[0.8em] font-normal italic text-varmvit/85",
        className,
      )}
    >
      <Lightbulb aria-hidden className="size-[1em]" />
      {children ?? "Förslag"}
    </span>
  );
}

/** Skärmens enda huvudknapp. */
export function GuldKnapp({
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "knapp-guld flex min-h-[68px] w-full items-center justify-center gap-3 rounded-full px-8 text-[26px]",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Diskret symbolknapp med tillgängligt namn. */
export function SymbolKnapp({
  namn,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { namn: string }) {
  return (
    <button
      type="button"
      aria-label={namn}
      title={namn}
      className={cn(
        "grid size-12 place-items-center rounded-full text-varmvit/70 transition-colors hover:bg-varmvit/10 hover:text-varmvit",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
