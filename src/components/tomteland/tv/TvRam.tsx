import {
  Check,
  Hourglass,
  Pause,
  RotateCcw,
  Search,
  Settings,
  SkipForward,
  Square,
  Volume2,
} from "lucide-react";
import type { ReactNode } from "react";
import alv from "@/assets/tomteland/alv.webp";
import { STEG, type NisseId } from "@/lib/tomteland/data";
import { gissningarKvar, spelareISaldoordning, useProto } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";
import { NisseAvatar } from "../Nisse";
import { Mynt } from "../ui";

export type Status = "klar" | "vantar";

/**
 * TV:ns ram. Den är likadan i alla vyer: rundmärke uppe till vänster, spelarkort uppe
 * i mitten, TV-val uppe till höger, berättaren nere till vänster. Bara mitten byts.
 */
export function TvRam({
  bakgrund,
  status,
  children,
}: {
  bakgrund: string;
  status?: Partial<Record<NisseId, Status>>;
  children: ReactNode;
}) {
  const p = useProto();
  const steg = STEG[p.steg] ?? STEG[0]!;
  const spelare = p.steg === 0 ? [] : spelareISaldoordning(p);

  const val = [
    { namn: "Pausa", ikon: Pause },
    { namn: "Hoppa över", ikon: SkipForward, gor: p.nasta },
    { namn: "Börja om", ikon: RotateCcw, gor: () => p.gaTill(0) },
    { namn: "Avsluta", ikon: Square },
    { namn: "Ljud", ikon: Volume2 },
    { namn: "Inställningar", ikon: Settings },
  ];

  return (
    <div className="relative size-full overflow-hidden bg-natt-djup font-saga text-varmvit">
      <img src={bakgrund} alt="" className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 75% at 50% 55%, color-mix(in oklab, var(--natt-djup) 62%, transparent), color-mix(in oklab, var(--natt-djup) 22%, transparent) 75%), linear-gradient(180deg, color-mix(in oklab, var(--natt-djup) 55%, transparent), transparent 28%)",
        }}
      />

      {/* Rundmärke */}
      <div className="absolute left-[96px] top-[54px] rounded-2xl border-[3px] border-guld bg-julrod px-7 py-3 shadow-xl">
        <p className="text-[30px] font-bold leading-tight">{steg.marke[0]}</p>
        <p className="text-[24px] leading-tight text-pergament">{steg.marke[1]}</p>
      </div>

      {/* Spelarkort */}
      <ul aria-label="Spelare" className="absolute left-1/2 top-[44px] flex -translate-x-1/2 gap-5">
        {spelare.map(({ nisse, saldo }, i) => {
          const kvar = gissningarKvar(nisse.id, p);
          const st = status?.[nisse.id];
          return (
            <li key={nisse.id} className="flex w-[132px] flex-col items-center text-skugga">
              <div className="relative">
                <NisseAvatar nisse={nisse} className="w-[84px]" />
                <span className="absolute -left-2 -top-1 grid size-8 place-items-center rounded-full bg-natt-djup text-[20px] font-bold text-rubrik ring-1 ring-glas-kant">
                  {i + 1}
                </span>
                {st && (
                  <span
                    className={cn(
                      "absolute -bottom-1 -right-2 grid size-9 place-items-center rounded-full text-natt-djup",
                      st === "klar" ? "bg-klar" : "bg-vantar",
                    )}
                  >
                    {st === "klar" ? (
                      <Check aria-label="Klar" className="size-6" strokeWidth={3.5} />
                    ) : (
                      <Hourglass aria-label="Väntar" className="size-5" strokeWidth={3} />
                    )}
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-[26px] font-bold leading-tight">
                <span
                  role="img"
                  aria-label="Ansluten"
                  className="grid size-[18px] place-items-center rounded-full bg-klar text-natt-djup"
                >
                  <Check aria-hidden className="size-3.5" strokeWidth={4} />
                </span>
                {nisse.namn}
              </p>
              <p className="flex items-center gap-3 text-[22px] leading-tight text-varmvit/90">
                <Mynt antal={saldo} />
                <span
                  className={cn("inline-flex items-center gap-1", kvar === 0 && "opacity-40")}
                  aria-label={`${kvar} gissningar kvar`}
                >
                  <Search aria-hidden className="size-5" />
                  {kvar}
                </span>
              </p>
            </li>
          );
        })}
      </ul>

      {/* TV:ns val */}
      <div className="absolute right-[96px] top-[54px] flex gap-1">
        {val.map(({ namn, ikon: Ikon, gor }) => (
          <button
            key={namn}
            type="button"
            aria-label={namn}
            title={namn}
            onClick={gor}
            className="grid size-14 place-items-center rounded-full text-varmvit/55 transition-colors hover:bg-varmvit/10 hover:text-varmvit"
          >
            <Ikon className="size-7" />
          </button>
        ))}
      </div>

      {/* Berättaren och textningen */}
      <img
        src={alv}
        alt="Berättaren, en alv"
        className="absolute bottom-[-30px] left-[40px] h-[440px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
      />
      <p
        aria-live="polite"
        className="glas absolute bottom-[54px] left-[340px] max-w-[1180px] rounded-[28px] rounded-bl-md px-8 py-5 text-[30px] leading-snug"
      >
        {steg.berattare}
      </p>

      <main className="absolute bottom-[200px] left-[380px] right-[380px] top-[222px]">
        {children}
      </main>
    </div>
  );
}

/** Titelskylt med en rad instruktion. */
export function Titelskylt({ rubrik, remsa }: { rubrik: string; remsa?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="titel-guld text-[60px] leading-none">{rubrik}</h2>
      {remsa && (
        <p className="glas rounded-full px-8 py-2 text-[30px] leading-snug">{remsa}</p>
      )}
    </div>
  );
}
