import { Check, Gavel, Hourglass, Mail, MonitorPlay, Search, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState, type ReactNode } from "react";
import f1 from "@/assets/tomteland/foremal-1.webp";
import f2 from "@/assets/tomteland/foremal-2.webp";
import f3 from "@/assets/tomteland/foremal-3.webp";
import titel from "@/assets/tomteland/titel.webp";
import tomtefar from "@/assets/tomteland/tomtefar.webp";
import {
  FORDELAR,
  FOREMAL,
  HOGSTA_ANDRA_BUD,
  JAG,
  MOTIV,
  NISSAR,
  PLATSER,
  RUTOR,
  SANNING,
  SPELNUMMER,
  WYR_FRAGA,
  nisse,
  type NisseId,
} from "@/lib/tomteland/data";
import { antalRatt } from "@/lib/tomteland/regler";
import { jagVannAuktionen, useProto, wyrUtfall } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";
import { Nisse, NisseAvatar } from "../Nisse";
import { Forslag, Mynt } from "../ui";
import { Titelskylt } from "./TvRam";

export const FOREMALSBILDER = [f1, f2, f3];

function Pill({ klar, text }: { klar: boolean; text?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1 text-[26px] font-bold text-natt-djup",
        klar ? "bg-klar" : "bg-vantar",
      )}
    >
      {klar ? <Check aria-hidden className="size-6" strokeWidth={3.5} /> : <Hourglass aria-hidden className="size-6" />}
      {text ?? (klar ? "Redo" : "Väntar")}
    </span>
  );
}

// ── Startsida ───────────────────────────────────────────────────────
export function TvStart() {
  const p = useProto();
  const [hjalp, setHjalp] = useState(false);
  return (
    <div className="-mt-[120px] flex h-[calc(100%+120px)] flex-col items-center justify-center gap-8">
      <h1>
        <img src={titel} alt="Tomteland" className="w-[860px] drop-shadow-[0_12px_30px_rgba(0,0,0,0.6)]" />
      </h1>
      <div className="flex gap-10">
        <button
          type="button"
          onClick={p.nasta}
          className="knapp-rod rounded-3xl px-16 py-6 text-[48px]"
        >
          Starta spel
        </button>
        <button
          type="button"
          aria-expanded={hjalp}
          onClick={() => setHjalp((v) => !v)}
          className="knapp-gron rounded-3xl px-12 py-6 text-[48px]"
        >
          Så spelar ni
        </button>
      </div>
      {hjalp ? (
        <ul className="glas tona-in flex gap-12 rounded-[32px] px-12 py-6 text-[30px]">
          <li className="flex items-center gap-4">
            <MonitorPlay aria-hidden className="size-12 text-rubrik" /> Titta tillsammans
          </li>
          <li className="flex items-center gap-4">
            <Smartphone aria-hidden className="size-12 text-rubrik" /> Spela hemligt
          </li>
          <li className="flex items-center gap-4">
            <Search aria-hidden className="size-12 text-rubrik" /> Lös mysteriet
          </li>
        </ul>
      ) : (
        <p className="text-skugga text-[30px] text-varmvit/85">2–30 spelare · en TV · en mobil var</p>
      )}
    </div>
  );
}

// ── Lobby ───────────────────────────────────────────────────────────
export function TvLobby() {
  const p = useProto();
  const [adress, setAdress] = useState("");
  useEffect(() => setAdress(window.location.origin), []);
  const inne = NISSAR.filter((n) => n.id !== JAG || p.ansluten);
  return (
    <div className="grid h-full grid-cols-[330px_1fr] items-center gap-12">
      <section className="glas flex flex-col items-center gap-4 rounded-[32px] p-7 text-center">
        <h2 className="titel-guld text-[40px] leading-tight">Skanna med mobilen</h2>
        <div className="rounded-2xl bg-pergament p-4 text-natt-djup">
          <QRCodeSVG
            value={`${adress || "https://tomteland"}/?vy=mobil`}
            size={220}
            bgColor="transparent"
            fgColor="currentColor"
            title="QR-kod till spelet"
          />
        </div>
        <p className="text-[28px] leading-tight">
          Spelnummer <strong className="text-[44px] text-guld-ljus">{SPELNUMMER}</strong>
        </p>
        <p className="break-all text-[22px] text-varmvit/75">{adress.replace(/^https?:\/\//, "")}</p>
      </section>

      <section className="flex h-full flex-col items-center justify-between">
        <p className="text-skugga text-[48px] font-bold">
          {inne.length} av {NISSAR.length} spelare
        </p>
        <ul className="flex items-end gap-3">
          {NISSAR.map((n) => {
            const har = inne.includes(n);
            return (
              <li key={n.id} className="flex w-[118px] flex-col items-center gap-2">
                {har ? (
                  <Nisse nisse={n} className="tona-in w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)]" />
                ) : (
                  <div
                    className="grid w-full place-items-center rounded-[40px] border-2 border-dashed border-varmvit/40"
                    style={{ aspectRatio: 700 / 1505 }}
                  >
                    <Hourglass aria-label="Väntar på spelare" className="size-10 text-vantar" />
                  </div>
                )}
                <span className="glas rounded-full px-3 py-0.5 text-[26px] font-bold">
                  {har ? n.namn : "…"}
                </span>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={p.nasta} className="knapp-rod rounded-3xl px-14 py-4 text-[44px]">
          Starta spel
        </button>
      </section>
    </div>
  );
}

// ── Lär känna nissarna ──────────────────────────────────────────────
export function TvNissar() {
  const p = useProto();
  const [vald, setVald] = useState<NisseId>(JAG);
  const n = nisse(vald);
  return (
    <div className="grid h-full grid-cols-[1fr_1fr] items-center gap-12">
      <figure className="glas flex h-full flex-col items-center justify-end rounded-[36px] border-[5px] border-guld p-6">
        <Nisse key={n.id} nisse={n} className="tona-in h-[430px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.5)]" />
        <figcaption className="mt-2 text-center">
          <p className="titel-guld text-[64px] leading-none">{n.namn}</p>
          <p className="mt-2 text-[32px]">
            {n.roll} · {n.hem}
          </p>
        </figcaption>
      </figure>
      <ul className="glas flex flex-col gap-1 rounded-[32px] p-4">
        {NISSAR.map((x) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={() => setVald(x.id)}
              aria-pressed={x.id === vald}
              className={cn(
                "flex w-full items-center gap-4 rounded-2xl px-3 py-2 text-left",
                x.id === vald && "bg-varmvit/12 ring-2 ring-guld-ljus",
              )}
            >
              <NisseAvatar nisse={x} className="w-[72px]" />
              <span className="flex-1 text-[34px] font-bold">{x.namn}</span>
              <Pill klar={x.id !== JAG || p.redo} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Lugnt kort: plats, ledtråd eller läge ───────────────────────────
export function TvKort({
  rubrik,
  remsa,
  children,
}: {
  rubrik: string;
  remsa: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-10">
      <Titelskylt rubrik={rubrik} remsa={remsa} />
      {children}
    </div>
  );
}

export function TvLedtrad() {
  return (
    <TvKort rubrik="Ny ledtråd" remsa="Skriv upp den i detektivboken">
      <p className="glas flex max-w-[980px] items-center gap-6 rounded-[32px] px-10 py-8 text-[44px] leading-snug">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-klar text-natt-djup">
          <Check aria-label="Faktum" className="size-10" strokeWidth={3.5} />
        </span>
        Det som användes var varmt och lyste.
      </p>
    </TvKort>
  );
}

export function TvGissning() {
  const p = useProto();
  return (
    <TvKort rubrik="Första gissningen" remsa="Gissa på mobilen, eller vänta till finalen">
      <ul className="flex gap-8">
        {NISSAR.map((n) => {
          const klar = n.id === JAG ? p.tidigGissad : n.id === "folke" || n.id === "ebba";
          return (
            <li key={n.id} className="flex flex-col items-center gap-3">
              <NisseAvatar nisse={n} className="w-[110px]" />
              <Pill klar={klar} text={klar ? "Har valt" : "Funderar"} />
            </li>
          );
        })}
      </ul>
    </TvKort>
  );
}

// ── Would you rather ────────────────────────────────────────────────
export function TvWyr({ avslojat }: { avslojat: boolean }) {
  const p = useProto();
  const { placering, traffar } = wyrUtfall(p);
  const traffade = new Set(traffar.flatMap((t) => [t.gissare, t.kompis]));
  return (
    <div className="flex h-full flex-col items-center justify-between">
      <Titelskylt
        rubrik={WYR_FRAGA}
        remsa={avslojat ? "Så här ställde ni er" : "Fråga 1 av 8 · Ställ din nisse på mobilen"}
      />
      <ul className="grid w-full grid-cols-4 gap-5">
        {RUTOR.map((r) => (
          <li
            key={r.id}
            className="glas relative flex h-[330px] flex-col items-center rounded-[28px] p-4 text-center"
          >
            <span aria-hidden className="absolute left-4 top-3 text-[30px] leading-none text-rubrik">
              {r.form}
            </span>
            <p className="px-7 text-[30px] font-bold leading-tight">{r.text}</p>
            {avslojat ? (
              <ul className="mt-auto flex items-end justify-center gap-1">
                {NISSAR.filter((n) => placering[n.id] === r.id).map((n) => (
                  <li key={n.id} className="tona-in flex flex-col items-center">
                    <Nisse nisse={n} className="w-[86px]" />
                    <span
                      className={cn(
                        "mt-1 rounded-full px-2 text-[24px] font-bold",
                        traffade.has(n.id) && "bg-guld-ljus text-natt-djup",
                      )}
                    >
                      {n.namn}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <span aria-hidden className="m-auto text-[120px] leading-none text-varmvit/25">
                {r.form}
              </span>
            )}
          </li>
        ))}
      </ul>
      {avslojat ? (
        <ul className="flex gap-6" aria-label="Träffar">
          {traffar.length === 0 && <li className="text-[30px]">Ingen träff den här gången.</li>}
          {traffar.map((t) => (
            <li
              key={t.gissare}
              className="glas flex items-center gap-3 rounded-full py-2 pl-2 pr-6 text-[28px]"
            >
              <NisseAvatar nisse={nisse(t.gissare)} className="w-[56px]" />
              <Search aria-hidden className="size-7 text-rubrik" />
              <NisseAvatar nisse={nisse(t.kompis)} className="w-[56px]" />
              <span className="sr-only">
                {nisse(t.gissare).namn} gissade rätt om {nisse(t.kompis).namn}
              </span>
              <strong className="whitespace-nowrap text-guld-ljus">
                +<Mynt antal={50} /> var
              </strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-skugga text-[30px]">Ingen tidsgräns. Alla väljer i lugn och ro.</p>
      )}
    </div>
  );
}

// ── Nisseauktionen ──────────────────────────────────────────────────
export function TvAuktion() {
  const p = useProto();
  const klart = p.bud.lagt;
  const vann = jagVannAuktionen(p);
  const hogst = vann ? p.bud.summa : HOGSTA_ANDRA_BUD;
  const vinnare = vann ? nisse(JAG) : nisse("majken");
  return (
    <div className="flex h-full flex-col items-center justify-between">
      <Titelskylt
        rubrik="Nisseauktionen"
        remsa={
          <>
            Bjud i hemlighet på mobilen. Högsta bud vinner. <Forslag />
          </>
        }
      />
      <div className="grid w-full grid-cols-[300px_1fr] items-end gap-8">
        <div className="flex flex-col items-center">
          <img src={tomtefar} alt="Tomtefar med auktionsklubba" className="h-[270px]" />
          <p className="-mt-3 rounded-2xl border-[3px] border-guld bg-julrod px-5 py-2 text-center text-[28px] font-bold shadow-xl">
            {klart ? (
              <>Högsta bud: {hogst} tomtepengar</>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Gavel aria-hidden className="size-7" /> Bud pågår
              </span>
            )}
          </p>
        </div>
        <ul className="flex items-end justify-around">
          {FORDELAR.map((f, i) => (
            <li key={f.id} className="flex flex-col items-center gap-2">
              <img
                src={FOREMALSBILDER[i]}
                alt=""
                className={cn(
                  "h-[230px] transition-all",
                  i === 0
                    ? "drop-shadow-[0_0_34px_oklch(0.885_0.132_86.6/0.9)]"
                    : "opacity-55 saturate-50",
                )}
              />
              <p
                className={cn(
                  "glas rounded-full px-5 py-1 text-[28px] font-bold",
                  i === 0 && "border-2 border-guld-ljus text-guld-ljus",
                )}
              >
                {f.namn}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <ul className="flex items-center gap-5" aria-label="Budgivare">
        {NISSAR.map((n) => {
          const harBjudit = n.id !== JAG || klart;
          const arVinnare = klart && n.id === vinnare.id;
          return (
            <li key={n.id} className="relative">
              <NisseAvatar
                nisse={n}
                className={cn("w-[84px]", arVinnare && "glod-guld border-guld-ljus")}
              />
              <span
                className={cn(
                  "absolute -bottom-1 -right-2 grid size-9 place-items-center rounded-full text-natt-djup",
                  harBjudit ? "bg-klar" : "bg-vantar",
                )}
              >
                {arVinnare ? (
                  <Gavel aria-label="Vann budet" className="size-5" strokeWidth={3} />
                ) : harBjudit ? (
                  <Mail aria-label="Bud förseglat" className="size-5" strokeWidth={3} />
                ) : (
                  <Hourglass aria-label="Väntar" className="size-5" strokeWidth={3} />
                )}
              </span>
            </li>
          );
        })}
        {klart && (
          <li className="tona-in ml-4 text-[32px] font-bold text-guld-ljus text-skugga">
            {vinnare.namn} vann Peka ut
          </li>
        )}
      </ul>
    </div>
  );
}

// ── Final ───────────────────────────────────────────────────────────
export function TvFinal() {
  const p = useProto();
  if (!p.finalForseglad) {
    return (
      <TvKort rubrik="Finalen" remsa="Försegla din slutgissning på mobilen">
        <ul className="flex gap-8">
          {NISSAR.map((n) => (
            <li key={n.id} className="flex flex-col items-center gap-3">
              <NisseAvatar nisse={n} className="w-[110px]" />
              <Pill klar={n.id !== JAG} text={n.id !== JAG ? "Förseglad" : "Väntar"} />
            </li>
          ))}
        </ul>
      </TvKort>
    );
  }
  const jagHadeRatt = antalRatt(p.gissning, SANNING) === 4;
  const vinnare = jagHadeRatt ? nisse(JAG) : nisse("majken");
  const skyldig = nisse(SANNING.skyldig);
  const kort = [
    { rubrik: "Föremål", v: FOREMAL.find((x) => x.id === SANNING.foremal) },
    { rubrik: "Plats", v: PLATSER.find((x) => x.id === SANNING.plats) },
    { rubrik: "Motiv", v: MOTIV.find((x) => x.id === SANNING.motiv) },
  ];
  return (
    <div className="flex h-full flex-col items-center justify-between">
      <Titelskylt rubrik="Så här gick det till" />
      <ul className="grid w-full grid-cols-4 gap-5">
        <li className="glas tona-in flex h-[300px] flex-col items-center justify-end rounded-[28px] border-[3px] border-guld-ljus p-4">
          <Nisse nisse={skyldig} className="h-[200px]" />
          <p className="text-[24px] text-varmvit/80">Skyldig</p>
          <p className="text-[36px] font-bold leading-none text-guld-ljus">{skyldig.namn}</p>
        </li>
        {kort.map((k, i) => (
          <li
            key={k.rubrik}
            className="glas tona-in flex h-[300px] flex-col items-center justify-end rounded-[28px] p-4 text-center"
            style={{ animationDelay: `${(i + 1) * 500}ms` }}
          >
            <span aria-hidden className="m-auto text-[110px] leading-none">
              {k.v?.symbol}
            </span>
            <p className="text-[24px] text-varmvit/80">{k.rubrik}</p>
            <p className="text-[36px] font-bold leading-none text-guld-ljus">{k.v?.namn}</p>
          </li>
        ))}
      </ul>
      <p className="glas max-w-[1100px] rounded-[28px] px-8 py-4 text-center text-[30px] leading-snug">
        Sixten övade skridskor i smyg och ställde lyktan på isen. Där glömde han den, och
        den smälte ett hål mitt i skridskobanan. Det var ett misstag.
      </p>
      <p className="titel-guld flex items-center gap-4 text-[52px] leading-none">
        <NisseAvatar nisse={vinnare} className="glod-guld w-[80px]" />
        {vinnare.namn} löste mysteriet!
      </p>
    </div>
  );
}
