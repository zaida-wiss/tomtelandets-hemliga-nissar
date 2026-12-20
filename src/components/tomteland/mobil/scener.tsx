import {
  Camera,
  Check,
  Dices,
  Gavel,
  Hand,
  Lightbulb,
  Mail,
  MapPin,
  Maximize2,
  Package,
  RotateCcw,
  RotateCw,
  Tv,
  Undo2,
  UserRound,
  Wand2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import f1 from "@/assets/tomteland/foremal-1.webp";
import titel from "@/assets/tomteland/titel.webp";
import {
  FOREMAL,
  FOTO_STANDARD,
  FOTO_START,
  JAG,
  MIN_KOMPIS,
  MOTIV,
  NISSAR,
  PLATSER,
  RUTOR,
  SANNING,
  SPELNUMMER,
  WYR_FRAGA,
  fotoSitterBra,
  nisse,
} from "@/lib/tomteland/data";
import { antalRatt, type Gissning, type Ruta } from "@/lib/tomteland/regler";
import { jagVannAuktionen, saldo, useProto } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";
import { Dragbar, useTransGest } from "../gester";
import { Nisse, NisseAvatar } from "../Nisse";
import { Forslag, GuldKnapp, Mynt, SymbolKnapp } from "../ui";
import { MobilRam } from "./MobilRam";

type Bg = { bakgrund: string };

function Diskret({ children }: { children: ReactNode }) {
  return <p className="text-center text-[15px] leading-snug text-varmvit/65">{children}</p>;
}

// ── Anslut ──────────────────────────────────────────────────────────
export function MobilAnslut({ bakgrund }: Bg) {
  const p = useProto();
  const [nr, setNr] = useState(SPELNUMMER);
  return (
    <MobilRam
      bakgrund={bakgrund}
      utanPaus
      utanLamna
      knapp={
        <GuldKnapp disabled={nr.length !== 4} onClick={p.nasta}>
          Gå med
        </GuldKnapp>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-5">
        <img src={titel} alt="Tomteland" className="w-[310px]" />
        <label htmlFor="spelnummer" className="text-[20px]">
          Spelnummer
        </label>
        <input
          id="spelnummer"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          value={nr}
          onChange={(e) => setNr(e.target.value.replace(/\D/g, ""))}
          className="glas w-[250px] rounded-3xl py-3 text-center text-[56px] font-bold tracking-[0.18em] text-guld-ljus"
        />
        {nr === SPELNUMMER && (
          <p role="status" className="flex items-center gap-2 text-[18px] text-klar">
            <Check aria-hidden className="size-5" strokeWidth={3} /> Hittade spelet
          </p>
        )}
      </div>
    </MobilRam>
  );
}

// ── Ta foto och passa in det i nissens ansiktshål ───────────────────
export function MobilFoto({ bakgrund }: Bg) {
  const p = useProto();
  const jag = nisse(JAG);
  const [fas, setFas] = useState<"kamera" | "passa">("kamera");
  const halRef = useRef<HTMLDivElement>(null);
  const { ref, handlers } = useTransGest<HTMLDivElement>({
    varde: p.foto,
    andra: p.setFoto,
    enhetRef: halRef,
    minS: 1,
    maxS: 4,
  });
  const bra = fotoSitterBra(p.foto);
  const klar = () => {
    p.setAnsluten(true);
    p.nasta();
  };

  if (fas === "kamera") {
    return (
      <MobilRam
        bakgrund={bakgrund}
        titel="Ta ett foto"
        utanPaus
        knapp={
          <GuldKnapp
            onClick={() => {
              p.setFoto(FOTO_START);
              setFas("passa");
            }}
          >
            <Camera aria-hidden className="size-7" /> Ta foto
          </GuldKnapp>
        }
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <div className="relative aspect-[3/4] w-[300px] overflow-hidden rounded-[36px] border border-glas-kant">
            <img src={jag.ansikte} alt="Kamerabild" className="size-full object-cover" />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[64%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[3px] border-dashed border-guld-ljus"
            />
          </div>
          <Forslag>Påhittat ansikte i prototypen</Forslag>
          <button
            type="button"
            onClick={() => {
              p.setFoto(FOTO_STANDARD);
              klar();
            }}
            className="flex min-h-12 items-center gap-2 rounded-full px-4 text-[17px] text-varmvit/75 underline-offset-4 hover:underline"
          >
            <Dices aria-hidden className="size-5" /> Slumpa en färdig nisse
          </button>
        </div>
      </MobilRam>
    );
  }

  return (
    <MobilRam
      bakgrund={bakgrund}
      titel="Kliv in i nissen"
      utanPaus
      knapp={<GuldKnapp onClick={klar}>Klar</GuldKnapp>}
    >
      <div
        ref={ref}
        {...handlers}
        tabIndex={0}
        role="application"
        aria-label="Ditt foto i nissens ansiktshål. Dra för att flytta, nyp för att zooma och vrid med två fingrar. Med tangentbord: piltangenter flyttar, plus och minus zoomar, R och T vrider."
        className="relative mt-2 h-[430px] w-full cursor-grab touch-none overflow-hidden rounded-[32px] active:cursor-grabbing"
      >
        <div className="absolute left-1/2 top-[6px] w-[330px] -translate-x-1/2">
          <Nisse
            nisse={jag}
            foto={p.foto}
            halRef={halRef}
            halKlass={
              bra
                ? "border-[5px] border-klar shadow-[0_0_30px_var(--klar)]"
                : "border-[4px] border-dashed border-guld-ljus"
            }
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2" aria-live="polite">
        {bra ? (
          <p className="flex items-center gap-2 text-[24px] font-bold text-klar">
            <Check aria-hidden className="size-7" strokeWidth={3.5} /> Sitter bra!
          </p>
        ) : (
          <p className="flex items-center gap-4 text-[18px] text-varmvit/80">
            <span className="flex items-center gap-1">
              <Hand aria-hidden className="size-5" /> Flytta
            </span>
            <span className="flex items-center gap-1">
              <Maximize2 aria-hidden className="size-5" /> Nyp
            </span>
            <span className="flex items-center gap-1">
              <RotateCw aria-hidden className="size-5" /> Vrid
            </span>
          </p>
        )}
        <button
          type="button"
          onClick={() => p.setFoto(FOTO_STANDARD)}
          className="flex min-h-12 items-center gap-2 rounded-full border border-glas-kant px-5 text-[17px] text-varmvit/85"
        >
          <Wand2 aria-hidden className="size-5" /> Passa in åt mig
        </button>
      </div>
    </MobilRam>
  );
}

// ── Du är … ─────────────────────────────────────────────────────────
export function MobilDuAr({ bakgrund }: Bg) {
  const p = useProto();
  const jag = nisse(JAG);
  const { redo, nasta } = p;
  useEffect(() => {
    if (!redo) return;
    const t = setTimeout(nasta, 1800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redo]);
  return (
    <MobilRam
      bakgrund={bakgrund}
      knapp={
        redo ? (
          <p
            role="status"
            className="flex min-h-[68px] items-center justify-center gap-3 rounded-full border-2 border-klar text-[26px] font-bold text-klar"
          >
            <Check aria-hidden className="size-7" strokeWidth={3.5} /> Redo
          </p>
        ) : (
          <GuldKnapp
            onClick={() => {
              navigator.vibrate?.(80);
              p.setRedo(true);
            }}
          >
            Jag är redo
          </GuldKnapp>
        )
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <Nisse nisse={jag} className="h-[400px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.5)]" />
        <p className="mt-3 text-[22px]">Du är</p>
        <h1 className="titel-guld text-[68px] leading-none">{jag.namn}</h1>
        <p className="mt-3 text-[22px]">
          {jag.roll} · {jag.hem}
        </p>
      </div>
    </MobilRam>
  );
}

// ── Tyst mobil: bara textning ───────────────────────────────────────
export function MobilTyst({
  bakgrund,
  rader,
  underMinispel,
  slut,
}: Bg & { rader: string[]; underMinispel?: boolean; slut?: ReactNode }) {
  const [antal, setAntal] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAntal(rader.length + 1);
      return;
    }
    const t = setInterval(() => setAntal((a) => Math.min(rader.length + 1, a + 1)), 2400);
    return () => clearInterval(t);
  }, [rader.length]);
  return (
    <MobilRam bakgrund={bakgrund} utanPaus={!!underMinispel}>
      <p className="mt-4 flex items-center justify-center gap-2 text-[15px] text-varmvit/60">
        <Tv aria-hidden className="size-4" /> TV:n berättar
      </p>
      <div className="flex flex-1 flex-col justify-end gap-4 pb-10" aria-live="polite">
        {rader.slice(0, antal).map((r, i) => (
          <p
            key={r}
            className={cn(
              "tona-in text-[26px] leading-snug transition-colors duration-500",
              i === Math.min(antal, rader.length) - 1 ? "text-varmvit" : "text-varmvit/45",
            )}
          >
            {r}
          </p>
        ))}
        {antal > rader.length && slut}
      </div>
    </MobilRam>
  );
}

// ── Would you rather: ställ nissarna ────────────────────────────────
export function MobilWyr({ bakgrund }: Bg) {
  const p = useProto();
  const [over, setOver] = useState<string | null>(null);
  const jag = nisse(JAG);
  const kompis = nisse(MIN_KOMPIS);
  const fas = p.wyr.egen === null ? "egen" : p.wyr.kompis === null ? "kompis" : "klar";
  const aktiv = fas === "egen" ? jag : fas === "kompis" ? kompis : null;

  const stall = (zon: string | null) => {
    const ruta = RUTOR.find((r) => r.id === zon)?.id as Ruta | undefined;
    if (!ruta) return;
    if (fas === "egen") p.setWyr({ ...p.wyr, egen: ruta });
    else if (fas === "kompis") p.setWyr({ ...p.wyr, kompis: ruta });
  };

  return (
    <MobilRam
      bakgrund={bakgrund}
      titel="Would you rather"
      visaSaldo
      utanPaus
      extra={
        p.wyr.egen !== null && (
          <SymbolKnapp namn="Börja om" onClick={() => p.setWyr({ egen: null, kompis: null })}>
            <RotateCcw className="size-5" />
          </SymbolKnapp>
        )
      }
      knapp={
        <GuldKnapp disabled={fas !== "klar"} onClick={p.nasta}>
          Klar
        </GuldKnapp>
      }
    >
      <p className="glas mt-2 rounded-2xl px-4 py-2.5 text-center text-[20px] leading-snug">
        {WYR_FRAGA}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {RUTOR.map((r) => (
          <button
            key={r.id}
            type="button"
            data-zon={r.id}
            disabled={fas === "klar"}
            onClick={() => stall(r.id)}
            className={cn(
              "glas flex h-[132px] flex-col items-center rounded-3xl p-2 text-[19px] font-bold leading-tight transition-transform",
              over === r.id && "glod-guld scale-[1.04]",
            )}
          >
            <span>
              <span aria-hidden className="mr-1.5 text-rubrik">
                {r.form}
              </span>
              {r.text}
            </span>
            <span className="mt-auto flex gap-1">
              {p.wyr.egen === r.id && <NisseAvatar nisse={jag} className="w-[58px]" />}
              {p.wyr.kompis === r.id && <NisseAvatar nisse={kompis} className="w-[58px]" />}
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1" aria-live="polite">
        {aktiv ? (
          <>
            <p className="text-[24px] font-bold text-guld-ljus">
              {fas === "egen" ? "Var står du?" : `Var tror du att ${aktiv.namn} står?`}
            </p>
            <Dragbar
              key={aktiv.id}
              label={`${aktiv.namn}. Dra till en ruta, eller tryck på en ruta.`}
              onSlapp={stall}
              onOver={setOver}
            >
              <Nisse nisse={aktiv} className="pointer-events-none h-[150px]" />
            </Dragbar>
            <Diskret>Dra nissen dit, eller tryck på en ruta</Diskret>
          </>
        ) : (
          <p className="flex items-center gap-2 text-[24px] font-bold text-klar">
            <Check aria-hidden className="size-7" strokeWidth={3.5} /> Båda står på plats
          </p>
        )}
      </div>
    </MobilRam>
  );
}

// ── Auktionen: lägg ett hemligt bud (förslag) ───────────────────────
export function MobilBud({ bakgrund }: Bg) {
  const p = useProto();
  const [over, setOver] = useState(false);
  const mitt = saldo(JAG, p);
  const lagg = (v: number) => {
    if (p.bud.summa + v <= mitt) p.setBud({ ...p.bud, summa: p.bud.summa + v });
  };

  if (p.bud.lagt) {
    const vann = jagVannAuktionen(p);
    return (
      <MobilRam
        bakgrund={bakgrund}
        titel="Nisseauktionen"
        knapp={<GuldKnapp onClick={p.nasta}>Nästa</GuldKnapp>}
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center" role="status">
          {vann ? (
            <Gavel aria-hidden className="size-20 text-guld-ljus" />
          ) : (
            <Mail aria-hidden className="size-20 text-rubrik" />
          )}
          <p className="titel-guld text-[38px] leading-tight">
            {vann ? "Du vann Peka ut!" : "Budet räckte inte"}
          </p>
          <p className="text-[22px]">
            {vann ? (
              <>
                Du betalar <Mynt antal={p.bud.summa} />
              </>
            ) : (
              "Du betalar ingenting."
            )}
          </p>
        </div>
      </MobilRam>
    );
  }

  return (
    <MobilRam
      bakgrund={bakgrund}
      titel="Nisseauktionen"
      visaSaldo
      knapp={
        <GuldKnapp
          disabled={p.bud.summa === 0}
          onClick={() => p.setBud({ ...p.bud, fordel: "peka", lagt: true })}
        >
          <Mail aria-hidden className="size-7" /> Lägg bud
        </GuldKnapp>
      }
    >
      <div
        data-zon="bud"
        className={cn(
          "glas mt-3 flex flex-col items-center rounded-[32px] p-4 text-center transition-transform",
          over && "glod-guld scale-[1.03]",
        )}
      >
        <img src={f1} alt="" className="h-[170px]" />
        <p className="text-[26px] font-bold text-guld-ljus">Peka ut</p>
        <p className="text-[17px]">Bestäm vem som gör nästa utmaning</p>
        <p className="mt-3 text-[48px] font-bold leading-none" aria-live="polite">
          <span className="sr-only">Ditt bud: </span>
          <Mynt antal={p.bud.summa} />
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center gap-6">
        {[10, 50].map((v) => (
          <Dragbar
            key={v}
            label={`Lägg ${v} tomtepengar i budet`}
            className="rounded-full"
            onSlapp={(z) => z === "bud" && lagg(v)}
            onTryck={() => lagg(v)}
            onOver={(z) => setOver(z === "bud")}
          >
            <span className="knapp-guld grid size-[84px] place-items-center rounded-full text-[28px]">
              {v}
            </span>
          </Dragbar>
        ))}
        <SymbolKnapp namn="Ta tillbaka budet" onClick={() => p.setBud({ ...p.bud, summa: 0 })}>
          <Undo2 className="size-6" />
        </SymbolKnapp>
      </div>
      <Diskret>
        Dra mynten till fördelen, eller tryck på dem. Ingen ser ditt bud. <Forslag />
      </Diskret>
    </MobilRam>
  );
}

// ── Gissning ────────────────────────────────────────────────────────
const KATEGORIER: {
  k: keyof Gissning;
  namn: string;
  fraga: string;
  ikon: typeof UserRound;
  val: { id: string; namn: string; symbol?: string; forslag?: boolean }[];
}[] = [
  { k: "skyldig", namn: "Skyldig", fraga: "Vem gjorde det?", ikon: UserRound, val: NISSAR },
  { k: "foremal", namn: "Föremål", fraga: "Med vad?", ikon: Package, val: FOREMAL },
  { k: "plats", namn: "Plats", fraga: "Var?", ikon: MapPin, val: PLATSER },
  { k: "motiv", namn: "Motiv", fraga: "Varför?", ikon: Lightbulb, val: MOTIV },
];

export function MobilGissning({ bakgrund, final }: Bg & { final?: boolean }) {
  const p = useProto();
  const [flik, setFlik] = useState(0);
  const g = p.gissning;
  const full = KATEGORIER.every((k) => g[k.k]);
  const kat = KATEGORIER[flik] ?? KATEGORIER[0]!;

  if (final && p.finalForseglad) {
    return (
      <MobilRam bakgrund={bakgrund} utanPaus>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center" role="status">
          <Mail aria-hidden className="size-24 text-guld-ljus" />
          <p className="titel-guld text-[40px] leading-tight">Förseglad</p>
          <p className="flex items-center gap-2 text-[22px]">
            <Tv aria-hidden className="size-6" /> Titta på TV:n
          </p>
        </div>
      </MobilRam>
    );
  }

  if (!final && p.tidigGissad) {
    const n = antalRatt(g, SANNING);
    return (
      <MobilRam
        bakgrund={bakgrund}
        titel="Din gissning"
        knapp={<GuldKnapp onClick={p.nasta}>Nästa</GuldKnapp>}
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center" role="status">
          {n === 4 ? (
            <p className="titel-guld text-[44px] leading-tight">Du löste mysteriet!</p>
          ) : (
            <>
              <p className="titel-guld text-[96px] leading-none">{n} av 4</p>
              <p className="text-[26px]">delar var rätt</p>
              <p className="mt-4 text-[18px] text-varmvit/75">
                Vilka säger vi inte. Du har en gissning kvar, i finalen.
              </p>
            </>
          )}
        </div>
      </MobilRam>
    );
  }

  return (
    <MobilRam
      bakgrund={bakgrund}
      titel={final ? "Slutgissning" : "Gissa"}
      knapp={
        <GuldKnapp
          disabled={!full}
          onClick={() => (final ? p.setFinalForseglad(true) : p.setTidigGissad(true))}
        >
          {final ? (
            <>
              <Mail aria-hidden className="size-7" /> Försegla
            </>
          ) : (
            "Gissa"
          )}
        </GuldKnapp>
      }
    >
      <div role="tablist" aria-label="Kategori" className="mt-2 grid grid-cols-4 gap-2">
        {KATEGORIER.map((k, i) => {
          const vald = g[k.k];
          return (
            <button
              key={k.k}
              type="button"
              role="tab"
              aria-selected={i === flik}
              onClick={() => setFlik(i)}
              className={cn(
                "glas relative flex min-h-[64px] flex-col items-center justify-center rounded-2xl text-[14px]",
                i === flik && "border-2 border-guld-ljus font-bold text-guld-ljus",
              )}
            >
              <k.ikon aria-hidden className="size-6" />
              {k.namn}
              {vald && (
                <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-klar text-natt-djup">
                  <Check aria-label="Vald" className="size-4" strokeWidth={4} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-center text-[26px] font-bold text-guld-ljus">{kat.fraga}</p>
      <div
        role="tabpanel"
        className={cn("mt-3 grid gap-2", kat.k === "skyldig" ? "grid-cols-3" : "grid-cols-2")}
      >
        {kat.val.map((v) => {
          const vald = g[kat.k] === v.id;
          const struken = (p.misstankar[`${kat.k}:${v.id}`] ?? 0) === -1;
          return (
            <button
              key={v.id}
              type="button"
              aria-pressed={vald}
              onClick={() => {
                p.setGissning({ ...g, [kat.k]: v.id });
                if (flik < KATEGORIER.length - 1) setFlik(flik + 1);
              }}
              className={cn(
                "glas relative flex min-h-[56px] items-center gap-2 rounded-2xl px-3 py-1.5 text-left text-[16px] font-bold leading-tight",
                kat.k === "skyldig" && "flex-col py-3 text-center",
                vald && "glod-guld text-guld-ljus",
                struken && !vald && "opacity-55",
              )}
            >
              {kat.k === "skyldig" ? (
                <NisseAvatar nisse={nisse(v.id)} className="w-[64px]" />
              ) : (
                <span aria-hidden className="text-[26px]">
                  {v.symbol}
                </span>
              )}
              <span className={cn(struken && "line-through")}>{v.namn}</span>
              {struken && <X aria-label="Struken i din bok" className="ml-auto size-4 shrink-0 text-varning" />}
            </button>
          );
        })}
      </div>
      {!final && (
        <button
          type="button"
          onClick={p.nasta}
          className="mx-auto mt-auto flex min-h-12 items-center px-4 text-[16px] text-varmvit/70 underline-offset-4 hover:underline"
        >
          Vänta till finalen
        </button>
      )}
    </MobilRam>
  );
}
