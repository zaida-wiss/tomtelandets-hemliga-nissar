import {
  Check,
  Lightbulb,
  Map as KartIkon,
  MapPin,
  Maximize,
  MessageCircleQuestion,
  Package,
  ScrollText,
  Search,
  Share2,
  UserRound,
  X,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import {
  FOREMAL,
  GRUPPENS_PLATS,
  LEDTRADAR,
  MOTIV,
  NISSAR,
  PLATSER,
  RELATIONER,
  RELATIONSPUNKTER,
  RELATIONSTYPER,
  nisse,
  type NisseId,
  type Plats,
  type Relationstyp,
  type Trans,
} from "@/lib/tomteland/data";
import { MISSTANKE_START, klampMisstanke, stegaMisstanke } from "@/lib/tomteland/regler";
import { useProto } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";
import { useTransGest } from "../gester";
import { NisseAvatar } from "../Nisse";
import { useSkala } from "../Stage";
import { Forslag, GuldKnapp, SymbolKnapp } from "../ui";
import { MobilRam } from "./MobilRam";

const HEL: Trans = { x: 0, y: 0, s: 1, r: 0 };
const transform = (t: Trans) =>
  `translate(${t.x * 100}%, ${t.y * 100}%) rotate(${t.r}deg) scale(${t.s})`;

function Diskret({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-center text-[14px] leading-snug text-varmvit/65">{children}</p>;
}

// ── Kartan ──────────────────────────────────────────────────────────
function Karta() {
  const [t, setT] = useState<Trans>(HEL);
  const [vald, setVald] = useState(GRUPPENS_PLATS);
  const zoomaTill = (pl: Plats) => {
    setVald(pl.id);
    setT({ x: -(pl.x / 100 - 0.5) * 2, y: -(pl.y / 100 - 0.5) * 2, s: 2, r: 0 });
  };
  const { ref, handlers } = useTransGest<HTMLDivElement>({
    varde: t,
    andra: setT,
    minS: 1,
    maxS: 4,
    onTryck: (x, y) => {
      for (const el of document.elementsFromPoint(x, y)) {
        const id = el instanceof HTMLElement ? el.dataset["plats"] : undefined;
        const pl = PLATSER.find((q) => q.id === id);
        if (pl) return zoomaTill(pl);
      }
    },
  });
  const v = PLATSER.find((q) => q.id === vald);
  return (
    <>
      <div
        ref={ref}
        {...handlers}
        tabIndex={0}
        role="application"
        aria-label="Karta över byn. Dra för att flytta, nyp för att zooma och vrid med två fingrar. Tryck på en plats för att zooma dit."
        className="glas relative aspect-square w-full cursor-grab touch-none overflow-hidden rounded-3xl active:cursor-grabbing"
      >
        <div className="absolute inset-0 transition-transform duration-150" style={{ transform: transform(t) }}>
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
            <path
              d="M8 30 Q20 6 48 8 Q80 4 92 28 Q100 52 90 80 Q70 98 40 92 Q10 96 6 66 Z"
              className="fill-varmvit/10 stroke-varmvit/30"
              strokeWidth={0.5}
            />
            <ellipse cx={78} cy={75} rx={15} ry={10} className="fill-varmvit/25 stroke-varmvit/50" strokeWidth={0.5} />
            {[
              [10, 62],
              [14, 80],
              [22, 76],
              [8, 72],
              [24, 64],
              [86, 22],
              [90, 34],
            ].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x} ${y} l3 6 h-6 Z`} className="fill-gran stroke-varmvit/40" strokeWidth={0.3} />
            ))}
            <path
              d="M16 70 L34 58 L50 52 L27 38 L46 18 L72 30 L62 44 L50 52 L55 66 L78 74 L88 48 L72 30"
              className="fill-none stroke-pergament/55"
              strokeWidth={0.8}
              strokeDasharray="1.5 2"
              strokeLinecap="round"
            />
          </svg>
          {PLATSER.map((pl) => {
            const har = pl.id === GRUPPENS_PLATS;
            return (
              <button
                key={pl.id}
                type="button"
                data-plats={pl.id}
                onClick={() => zoomaTill(pl)}
                aria-label={`${pl.upptackt ? pl.namn : "Okänd plats"}${har ? ", ni är här" : ""}`}
                aria-pressed={pl.id === vald}
                style={{ left: `${pl.x}%`, top: `${pl.y}%`, transform: `translate(-50%, -50%) rotate(${-t.r}deg)` }}
                className={cn(
                  "absolute grid size-12 place-items-center rounded-full text-[22px]",
                  pl.upptackt
                    ? "glas-tat"
                    : "border-2 border-dashed border-varmvit/45 text-varmvit/60",
                  pl.id === vald && "glod-guld",
                )}
              >
                <span aria-hidden>{pl.upptackt ? pl.symbol : "?"}</span>
                {har && (
                  <MapPin
                    aria-hidden
                    className="absolute -top-5 left-1/2 size-7 -translate-x-1/2 fill-guld-ljus text-natt-djup"
                  />
                )}
              </button>
            );
          })}
        </div>
        <SymbolKnapp
          namn="Visa hela kartan"
          className="glas-tat absolute right-2 top-2"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setT(HEL)}
        >
          <Maximize className="size-5" />
        </SymbolKnapp>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-[22px] font-bold" aria-live="polite">
        {v?.upptackt ? (
          <>
            <span aria-hidden>{v.symbol}</span> {v.namn}
          </>
        ) : (
          <>Okänd plats</>
        )}
      </p>
      {vald === GRUPPENS_PLATS && (
        <p className="flex items-center justify-center gap-1 text-[17px] text-guld-ljus">
          <MapPin aria-hidden className="size-4" /> Ni är här
        </p>
      )}
      <Diskret>Dra, nyp och vrid. Eller tryck på en plats.</Diskret>
    </>
  );
}

// ── Relationskartan ─────────────────────────────────────────────────
function Relationer() {
  const [t, setT] = useState<Trans>(HEL);
  const [vald, setVald] = useState<NisseId | null>(null);
  const { ref, handlers } = useTransGest<HTMLDivElement>({
    varde: t,
    andra: setT,
    minS: 1,
    maxS: 3,
    rotera: false,
    onTryck: (x, y) => {
      for (const el of document.elementsFromPoint(x, y)) {
        const id = el instanceof HTMLElement ? el.dataset["nisse"] : undefined;
        if (id) return setVald((n) => (n === id ? null : (id as NisseId)));
      }
      setVald(null);
    },
  });
  return (
    <>
      <div
        ref={ref}
        {...handlers}
        tabIndex={0}
        role="application"
        aria-label="Relationskarta. Dra för att flytta och nyp för att zooma. Tryck på en nisse för att se hens relationer."
        className="glas relative aspect-square w-full cursor-grab touch-none overflow-hidden rounded-3xl active:cursor-grabbing"
      >
        <div className="absolute inset-0" style={{ transform: transform(t) }}>
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
            {RELATIONER.map((r) => {
              const a = RELATIONSPUNKTER[r.a];
              const b = RELATIONSPUNKTER[r.b];
              const typ = RELATIONSTYPER[r.typ];
              const svag = vald !== null && r.a !== vald && r.b !== vald;
              return (
                <g key={`${r.a}-${r.b}`} className={cn("transition-opacity", svag && "opacity-20")}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className="stroke-pergament"
                    strokeWidth={r.typ === "granne" ? 1.4 : 0.9}
                    strokeLinecap="round"
                    {...(typ.streck ? { strokeDasharray: typ.streck } : {})}
                  />
                  <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={4.2} className="fill-natt-djup stroke-pergament" strokeWidth={0.4} />
                  <text
                    x={(a.x + b.x) / 2}
                    y={(a.y + b.y) / 2 + 1.7}
                    textAnchor="middle"
                    fontSize={4.8}
                    className="fill-guld-ljus"
                  >
                    {typ.symbol}
                  </text>
                </g>
              );
            })}
          </svg>
          {NISSAR.map((n) => {
            const pt = RELATIONSPUNKTER[n.id];
            return (
              <button
                key={n.id}
                type="button"
                data-nisse={n.id}
                aria-pressed={vald === n.id}
                onClick={() => setVald((v) => (v === n.id ? null : n.id))}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              >
                <NisseAvatar nisse={n} className={cn("w-[54px]", vald === n.id && "glod-guld")} />
                <span className="glas-tat -mt-2 rounded-full px-2 text-[13px] font-bold">{n.namn}</span>
              </button>
            );
          })}
        </div>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[16px]">
        {(Object.keys(RELATIONSTYPER) as Relationstyp[]).map((k) => {
          const typ = RELATIONSTYPER[k];
          return (
            <li key={k} className="flex items-center gap-2">
              <svg viewBox="0 0 30 6" aria-hidden className="h-3 w-10">
                <line
                  x1={1}
                  y1={3}
                  x2={29}
                  y2={3}
                  className="stroke-pergament"
                  strokeWidth={k === "granne" ? 2 : 1.4}
                  strokeLinecap="round"
                  {...(typ.streck ? { strokeDasharray: typ.streck } : {})}
                />
              </svg>
              <span aria-hidden className="w-5 text-center text-guld-ljus">
                {typ.symbol}
              </span>
              {typ.namn}
            </li>
          );
        })}
      </ul>
      <Diskret>
        Linjerna skiljs åt med mönster och symbol, inte färg. <Forslag />
      </Diskret>
    </>
  );
}

// ── Misstankar och strykning ────────────────────────────────────────
const NIVATEXT: Record<number, string> = {
  0: "Grad 0, fri från misstanke",
  1: "Grad 1",
  2: "Grad 2",
  3: "Grad 3",
  4: "Grad 4",
  5: "Grad 5, mest misstänkt",
};

function Rad({ nyckel, namn, bild }: { nyckel: string; namn: string; bild: ReactNode }) {
  const p = useProto();
  const skala = useSkala();
  const v = p.misstankar[nyckel] ?? MISSTANKE_START;
  const start = useRef<{ x: number; v: number; flyttad: boolean } | null>(null);
  const satt = (ny: number) => {
    if (ny !== v) p.setMisstanke(nyckel, ny);
  };
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={namn}
      aria-valuemin={0}
      aria-valuemax={5}
      aria-valuenow={v}
      aria-valuetext={NIVATEXT[v]}
      className="glas relative flex min-h-[60px] cursor-ew-resize touch-pan-y select-none items-center gap-3 overflow-hidden rounded-2xl px-3"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, v, flyttad: false };
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        const steg = Math.round((e.clientX - s.x) / (34 * skala));
        if (steg !== 0) s.flyttad = true;
        if (s.flyttad) satt(klampMisstanke(s.v + steg));
      }}
      onPointerUp={() => {
        const s = start.current;
        start.current = null;
        if (s && !s.flyttad) satt(stegaMisstanke(v));
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") satt(klampMisstanke(v + 1));
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") satt(klampMisstanke(v - 1));
        else if (e.key === "Enter" || e.key === " ") satt(stegaMisstanke(v));
        else return;
        e.preventDefault();
      }}
    >
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 bg-guld-ljus/25 transition-[width] duration-200"
        style={{ width: `${(v / 5) * 100}%` }}
      />
      <span className={cn("relative shrink-0", v === 0 && "opacity-40 grayscale")}>{bild}</span>
      <span className={cn("relative min-w-0 flex-1 text-[18px] font-bold leading-tight", v === 0 && "line-through opacity-55")}>
        {namn}
      </span>
      <span aria-hidden className="relative flex shrink-0 items-center gap-1">
        {v === 0 ? (
          <X className="size-7 text-varning" strokeWidth={3} />
        ) : (
          [1, 2, 3, 4, 5].map((i) => (
            <Search
              key={i}
              className={cn("size-5", i <= v ? "text-guld-ljus" : "text-varmvit/25")}
              strokeWidth={i <= v ? 3 : 2}
            />
          ))
        )}
      </span>
    </div>
  );
}

const KATEGORIER = [
  { k: "skyldig", namn: "Nissar", ikon: UserRound, val: NISSAR.map((n) => ({ id: n.id, namn: n.namn, symbol: "" })) },
  { k: "foremal", namn: "Föremål", ikon: Package, val: FOREMAL },
  { k: "plats", namn: "Platser", ikon: MapPin, val: PLATSER },
  { k: "motiv", namn: "Motiv", ikon: Lightbulb, val: MOTIV },
];

function Misstankar() {
  const p = useProto();
  const [flik, setFlik] = useState(0);
  const kat = KATEGORIER[flik] ?? KATEGORIER[0]!;
  return (
    <>
      <ul aria-label="Din misstankemätare" className="grid grid-cols-4 gap-2">
        {KATEGORIER.map((k, i) => {
          const topp = k.val
            .map((v) => ({ v, n: p.misstankar[`${k.k}:${v.id}`] ?? MISSTANKE_START }))
            .filter((x) => x.n > MISSTANKE_START)
            .sort((a, b) => b.n - a.n)[0];
          return (
            <li key={k.k}>
              <button
                type="button"
                aria-pressed={i === flik}
                onClick={() => setFlik(i)}
                className={cn(
                  "glas flex min-h-[64px] w-full flex-col items-center justify-center rounded-2xl px-1 text-[13px] leading-tight",
                  i === flik && "border-2 border-guld-ljus font-bold text-guld-ljus",
                )}
              >
                <k.ikon aria-hidden className="size-5" />
                {k.namn}
                <span className="max-w-full truncate text-[12px] font-normal text-varmvit/80" aria-live="polite">
                  {topp ? topp.v.namn : "–"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
        {kat.val.map((v) => (
          <Rad
            key={v.id}
            nyckel={`${kat.k}:${v.id}`}
            namn={v.namn}
            bild={
              kat.k === "skyldig" ? (
                <NisseAvatar nisse={nisse(v.id)} className="w-[46px]" />
              ) : (
                <span aria-hidden className="grid w-[46px] place-items-center text-[28px]">
                  {v.symbol}
                </span>
              )
            }
          />
        ))}
      </div>
      <Diskret>Grad 0 till 5, alla börjar på 3. Dra åt höger eller vänster, eller tryck för att stega.</Diskret>
    </>
  );
}

// ── Ledtrådar ───────────────────────────────────────────────────────
function Ledtradar() {
  return (
    <ul className="flex flex-col gap-2">
      {LEDTRADAR.map((l) => (
        <li key={l.text} className="glas flex items-start gap-3 rounded-2xl p-3 text-[18px] leading-snug">
          <span
            className={cn(
              "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-natt-djup",
              l.faktum ? "bg-klar" : "bg-vantar",
            )}
          >
            {l.faktum ? (
              <Check aria-hidden className="size-5" strokeWidth={3.5} />
            ) : (
              <MessageCircleQuestion aria-hidden className="size-5" />
            )}
          </span>
          <span>
            <strong className="block text-[14px] uppercase tracking-wide text-varmvit/75">
              {l.faktum ? "Faktum" : "Rykte"}
            </strong>
            {l.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

const FLIKAR = [
  { id: "karta", namn: "Karta", ikon: KartIkon, vy: Karta },
  { id: "relationer", namn: "Relationer", ikon: Share2, vy: Relationer },
  { id: "misstankar", namn: "Misstankar", ikon: Search, vy: Misstankar },
  { id: "ledtradar", namn: "Ledtrådar", ikon: ScrollText, vy: Ledtradar },
];

export function Detektivbok({ bakgrund }: { bakgrund: string }) {
  const p = useProto();
  const [flik, setFlik] = useState("karta");
  const aktiv = FLIKAR.find((f) => f.id === flik) ?? FLIKAR[0]!;
  return (
    <MobilRam
      bakgrund={bakgrund}
      titel="Detektivboken"
      visaSaldo
      knapp={<GuldKnapp onClick={p.nasta}>Stäng boken</GuldKnapp>}
    >
      <div role="tablist" aria-label="Bokens flikar" className="mt-2 grid grid-cols-4 gap-1">
        {FLIKAR.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={f.id === flik}
            onClick={() => setFlik(f.id)}
            className={cn(
              "flex min-h-[56px] flex-col items-center justify-center rounded-2xl border-b-4 border-transparent text-[13px] text-varmvit/75",
              f.id === flik && "border-guld-ljus bg-varmvit/10 font-bold text-guld-ljus",
            )}
          >
            <f.ikon aria-hidden className="size-6" />
            {f.namn}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-label={aktiv.namn} className="mt-3 flex min-h-0 flex-1 flex-col">
        <aktiv.vy />
      </div>
    </MobilRam>
  );
}
