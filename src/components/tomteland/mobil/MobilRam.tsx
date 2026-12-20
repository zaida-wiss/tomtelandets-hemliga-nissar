import { LogOut, Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";
import { JAG } from "@/lib/tomteland/data";
import { saldo, useProto } from "@/lib/tomteland/state";
import { GuldKnapp, Mynt, SymbolKnapp } from "../ui";

/**
 * Mobilens ram: titel uppe, innehåll i mitten, en enda guldknapp längst ned.
 * Pausa och Lämna är små symbolknappar. Lämna frågar alltid först.
 */
export function MobilRam({
  bakgrund,
  titel,
  knapp,
  extra,
  visaSaldo,
  utanPaus,
  utanLamna,
  children,
}: {
  bakgrund: string;
  titel?: string;
  knapp?: ReactNode;
  extra?: ReactNode;
  visaSaldo?: boolean;
  utanPaus?: boolean;
  utanLamna?: boolean;
  children: ReactNode;
}) {
  const p = useProto();
  const [lage, setLage] = useState<"spel" | "paus" | "lamna">("spel");

  return (
    <div className="relative size-full overflow-hidden bg-natt-djup font-saga text-varmvit">
      <img src={bakgrund} alt="" className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--natt-djup) 78%, transparent), color-mix(in oklab, var(--natt-djup) 62%, transparent) 45%, color-mix(in oklab, var(--natt-djup) 86%, transparent))",
        }}
      />
      <div className="absolute inset-0 flex flex-col px-5 pb-6 pt-3">
        <header className="grid grid-cols-[auto_1fr_auto] items-center gap-1">
          <div className="flex min-w-12">
            {!utanPaus && (
              <SymbolKnapp namn="Pausa" onClick={() => setLage("paus")}>
                <Pause className="size-5" />
              </SymbolKnapp>
            )}
            {extra}
          </div>
          <div className="text-center">
            {titel && <h2 className="titel-guld text-[23px] leading-tight">{titel}</h2>}
            {visaSaldo && <Mynt antal={saldo(JAG, p)} className="text-[18px]" />}
          </div>
          <div className="flex min-w-12 justify-end">
            {!utanLamna && (
              <SymbolKnapp namn="Lämna spelet" onClick={() => setLage("lamna")}>
                <LogOut className="size-5" />
              </SymbolKnapp>
            )}
          </div>
        </header>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        {knapp && <div className="pt-4">{knapp}</div>}
      </div>

      {lage !== "spel" && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label={lage === "paus" ? "Spelet är pausat" : "Lämna spelet"}
          className="glas-tat absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 border-0 px-8 text-center"
        >
          {lage === "paus" ? (
            <>
              <Pause aria-hidden className="size-16 text-rubrik" />
              <p className="titel-guld text-[40px]">Pausat</p>
              <p className="text-[20px]">Alla väntar. Ingen brådska.</p>
              <GuldKnapp autoFocus onClick={() => setLage("spel")}>
                <Play aria-hidden className="size-6" /> Starta
              </GuldKnapp>
            </>
          ) : (
            <>
              <LogOut aria-hidden className="size-16 text-varning" />
              <p className="titel-guld text-[34px] leading-tight">Lämna för gott?</p>
              <p className="text-[20px] leading-snug">
                Dina ledtrådar, anteckningar och pengar försvinner. Din nisse stannar i byn.
              </p>
              <GuldKnapp autoFocus onClick={() => setLage("spel")}>
                Stanna kvar
              </GuldKnapp>
              <button
                type="button"
                onClick={() => setLage("spel")}
                className="flex min-h-12 items-center gap-2 rounded-full border-2 border-varning px-6 text-[20px] text-varning"
              >
                <LogOut aria-hidden className="size-5" /> Lämna spelet
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
