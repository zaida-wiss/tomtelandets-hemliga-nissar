import { Lightbulb } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Tomtepengen: ett guldmynt med en tomte, ritad som konturer i en mörkare gul ton. */
export function Tomtepeng({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("inline-block size-[1.15em] shrink-0", className)}>
      <circle cx="12" cy="12" r="11.2" className="fill-guld-ljus stroke-guld-mork" strokeWidth="1.2" />
      <g className="fill-none stroke-guld-mork" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.4 11.1C8.4 7.1 11.3 4.5 15.4 5.1c-1.1 1.5 0 3.9 1.2 6" />
        <circle cx="16.2" cy="5" r="0.9" />
        <path d="M6.6 11.2h10.8" />
        <circle cx="12" cy="13.4" r="1" />
        <path d="M9.4 12.9v.2M14.6 12.9v.2" />
        <path d="M7.6 12.6c-.5 3.9 1.8 7.1 4.4 7.3 2.6-.2 4.9-3.4 4.4-7.3" />
        <path d="M8.9 14.7c1.1.8 2.3.6 3.1-.2.8.8 2 1 3.1.2" />
      </g>
    </svg>
  );
}

/** Tomtepengar: alltid symbol + siffra. */
export function Mynt({ antal, className }: { antal: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.25em] tabular-nums", className)}>
      <Tomtepeng />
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
