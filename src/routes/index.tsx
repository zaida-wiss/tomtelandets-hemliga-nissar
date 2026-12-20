import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, MonitorPlay, Smartphone } from "lucide-react";
import { useCallback, type ReactNode } from "react";
import bibliotek from "@/assets/tomteland/bg-bibliotek.jpg";
import byn from "@/assets/tomteland/bg-byn.jpg";
import verkstad from "@/assets/tomteland/bg-verkstad.jpg";
import { Detektivbok } from "@/components/tomteland/mobil/Detektivbok";
import {
  MobilAnslut,
  MobilBud,
  MobilDuAr,
  MobilFoto,
  MobilGissning,
  MobilTyst,
  MobilWyr,
} from "@/components/tomteland/mobil/scener";
import { Stage } from "@/components/tomteland/Stage";
import {
  TvAuktion,
  TvFinal,
  TvGissning,
  TvKort,
  TvLedtrad,
  TvLobby,
  TvNissar,
  TvStart,
  TvWyr,
} from "@/components/tomteland/tv/scener";
import { TvRam, type Status } from "@/components/tomteland/tv/TvRam";
import { Forslag, Mynt } from "@/components/tomteland/ui";
import { JAG, MIN_KOMPIS, NISSAR, STEG, nisse, type NisseId } from "@/lib/tomteland/data";
import { ProtoProvider, useProto, wyrUtfall } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";

type Vy = "bada" | "tv" | "mobil";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { steg?: number; vy?: Vy } => {
    const steg = Number(search["steg"]);
    const vy = search["vy"];
    return {
      ...(Number.isInteger(steg) && steg > 1 ? { steg } : {}),
      ...(vy === "tv" || vy === "mobil" ? { vy } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Tomteland – klickbar prototyp av julmysteriet" },
      {
        name: "description",
        content:
          "Tomteland är ett socialt julmysterium med en gemensam TV och privata mobiler. Klicka dig igenom de viktigaste vyerna.",
      },
      { property: "og:title", content: "Tomteland – klickbar prototyp av julmysteriet" },
      {
        property: "og:description",
        content: "Ett mysigt julmysterium för 2–30 nissar: en TV som berättar, en mobil var.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Prototyp,
});

function Prototyp() {
  const { steg: stegNr = 1, vy = "bada" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const steg = Math.max(0, Math.min(STEG.length - 1, stegNr - 1));
  const gaTill = useCallback(
    (n: number) => {
      void navigate({
        to: ".",
        search: (prev) => ({ ...prev, steg: n + 1 }),
        replace: true,
        resetScroll: false,
      });
    },
    [navigate],
  );
  const info = STEG[steg] ?? STEG[0]!;

  return (
    <ProtoProvider steg={steg} gaTill={gaTill} antalSteg={STEG.length}>
      <div className="flex h-dvh flex-col bg-natt-djup font-saga text-varmvit">
        <header className="flex items-center justify-between gap-3 px-4 py-2">
          <h1 className="truncate text-sm text-varmvit/80">
            <strong className="text-guld-ljus">Tomteland</strong> · klickbar prototyp
          </h1>
          <nav aria-label="Vy" className="flex shrink-0 rounded-full border border-glas-kant p-0.5 text-sm">
            {(
              [
                ["bada", "Båda", null],
                ["tv", "TV", MonitorPlay],
                ["mobil", "Mobil", Smartphone],
              ] as const
            ).map(([v, namn, Ikon]) => (
              <Link
                key={v}
                to="/"
                search={(prev) => ({
                  ...(prev.steg ? { steg: prev.steg } : {}),
                  ...(v === "bada" ? {} : { vy: v }),
                })}
                replace
                aria-current={vy === v ? "page" : undefined}
                className={cn(
                  "flex min-h-9 items-center gap-1.5 rounded-full px-3",
                  vy === v ? "bg-guld-ljus font-bold text-primary-foreground" : "text-varmvit/80",
                )}
              >
                {Ikon && <Ikon aria-hidden className="size-4" />}
                {namn}
              </Link>
            ))}
          </nav>
        </header>

        <main className="flex min-h-0 flex-1 items-center justify-center px-3">
          {vy === "bada" && (
            <div className="flex size-full max-h-full flex-col items-center justify-center gap-4 overflow-y-auto lg:aspect-[2.31/1] lg:size-auto lg:w-full lg:max-w-[calc((100dvh-11rem)*2.31)] lg:flex-row lg:overflow-visible">
              <Skarm className="aspect-video w-full shrink-0 lg:h-full lg:w-auto" namn="TV">
                <Tv steg={steg} />
              </Skarm>
              <Skarm
                className="aspect-[9/19.5] w-[min(100%,20rem)] shrink-0 lg:h-full lg:w-auto lg:flex-1"
                namn="Mobil"
                mobil
              >
                <Mobil steg={steg} />
              </Skarm>
            </div>
          )}
          {vy === "tv" && (
            <Skarm className="aspect-video w-full max-w-[calc((100dvh-11rem)*16/9)]" namn="TV">
              <Tv steg={steg} />
            </Skarm>
          )}
          {vy === "mobil" && (
            <Skarm className="h-full w-full max-w-[30rem] sm:aspect-[9/19.5] sm:w-auto" namn="Mobil" mobil>
              <Mobil steg={steg} />
            </Skarm>
          )}
        </main>

        <footer className="px-3 pb-2 pt-2">
          <nav aria-label="Steg i spelet" className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Föregående steg"
              disabled={steg === 0}
              onClick={() => gaTill(steg - 1)}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-glas-kant disabled:opacity-30"
            >
              <ChevronLeft aria-hidden />
            </button>
            <ol className="flex min-w-0 flex-1 gap-1 overflow-x-auto py-1">
              {STEG.map((s, i) => (
                <li key={s.id} className="shrink-0">
                  <button
                    type="button"
                    aria-current={i === steg ? "step" : undefined}
                    onClick={() => gaTill(i)}
                    className={cn(
                      "flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm",
                      i === steg
                        ? "bg-guld-ljus font-bold text-primary-foreground"
                        : "border border-glas-kant text-varmvit/80",
                    )}
                  >
                    <span className="tabular-nums">{i + 1}</span>
                    <span className={cn(i !== steg && "hidden md:inline")}>{s.namn}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              disabled={steg === STEG.length - 1}
              onClick={() => gaTill(steg + 1)}
              className="flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-guld-ljus px-4 text-sm font-bold text-primary-foreground disabled:opacity-30"
            >
              Nästa <ChevronRight aria-hidden className="size-4" />
            </button>
          </nav>
          <p className="mt-1 flex min-h-6 items-center gap-2 truncate text-xs text-varmvit/70">
            {info.forslag ? (
              <>
                <Forslag /> <span className="truncate">{info.forslag}</span>
              </>
            ) : (
              <span className="truncate">
                Namn, texter och ansikten är påhittade. Klicka i skärmarna eller stega här.
              </span>
            )}
          </p>
        </footer>
      </div>
    </ProtoProvider>
  );
}

function Skarm({
  className,
  namn,
  mobil,
  children,
}: {
  className?: string;
  namn: string;
  mobil?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={namn}
      className={cn(
        "relative overflow-hidden bg-natt shadow-2xl ring-1 ring-glas-kant",
        mobil ? "rounded-[1.75rem]" : "rounded-xl",
        className,
      )}
    >
      {children}
    </section>
  );
}

// ── Vad TV:n visar i varje steg ─────────────────────────────────────
function Tv({ steg }: { steg: number }) {
  const p = useProto();
  const id = STEG[steg]?.id;
  const bakgrund =
    id === "berattar" || id === "wyr" || id === "avslojande"
      ? bibliotek
      : id === "auktion"
        ? verkstad
        : byn;

  const allaUtom = (klar: boolean): Partial<Record<NisseId, Status>> =>
    Object.fromEntries(
      NISSAR.map((n) => [n.id, n.id === JAG ? (klar ? "klar" : "vantar") : n.id === "love" && !klar ? "vantar" : "klar"]),
    );
  const status =
    id === "wyr"
      ? allaUtom(p.wyr.egen !== null && p.wyr.kompis !== null)
      : id === "nissar"
        ? allaUtom(p.redo)
        : undefined;

  return (
    <Stage bredd={1920} hojd={1080}>
      <TvRam bakgrund={bakgrund} {...(status ? { status } : {})}>
        <div key={id} className="tona-in h-full">
          {id === "start" && <TvStart />}
          {id === "lobby" && <TvLobby />}
          {id === "nissar" && <TvNissar />}
          {id === "berattar" && <TvKort rubrik="Gamla biblioteket" remsa="Lyssna på berättaren" />}
          {id === "wyr" && <TvWyr avslojat={false} />}
          {id === "avslojande" && <TvWyr avslojat />}
          {id === "auktion" && <TvAuktion />}
          {id === "bok" && <TvLedtrad />}
          {id === "gissning" && <TvGissning />}
          {id === "final" && <TvFinal />}
        </div>
      </TvRam>
    </Stage>
  );
}

// ── Vad mobilen visar i varje steg ──────────────────────────────────
function Mobil({ steg }: { steg: number }) {
  const p = useProto();
  const id = STEG[steg]?.id;
  const traff = wyrUtfall(p).traffar.some((t) => t.gissare === JAG);
  const kompis = nisse(MIN_KOMPIS).namn;
  return (
    <Stage bredd={390}>
      <div key={id} className="size-full">
        {id === "start" && <MobilAnslut bakgrund={byn} />}
        {id === "lobby" && <MobilFoto bakgrund={byn} />}
        {id === "nissar" && <MobilDuAr bakgrund={byn} />}
        {id === "berattar" && (
          <MobilTyst
            bakgrund={bibliotek}
            rader={[
              "I kväll samlas vi i gamla biblioteket.",
              "Någon har smält ett stort hål i isen, mitt i skridskobanan.",
              "Tio platser. Tio lekar. Ett mysterium.",
              "Titta upp på TV:n nu.",
            ]}
          />
        )}
        {id === "wyr" && <MobilWyr bakgrund={bibliotek} />}
        {id === "avslojande" && (
          <MobilTyst
            bakgrund={bibliotek}
            underMinispel
            rader={[
              "Nu får vi se var alla ställde sig.",
              `${kompis} ställde sig vid pepparkakorna.`,
              "Och vem kände sin kompis bäst?",
            ]}
            slut={
              <p className="tona-in text-[30px] font-bold leading-snug text-guld-ljus">
                {traff ? (
                  <>
                    Du kände {kompis}! +<Mynt antal={50} /> var
                  </>
                ) : (
                  `Du gissade fel om ${kompis} den här gången.`
                )}
              </p>
            }
          />
        )}
        {id === "auktion" && <MobilBud bakgrund={verkstad} />}
        {id === "bok" && <Detektivbok bakgrund={byn} />}
        {id === "gissning" && <MobilGissning bakgrund={byn} />}
        {id === "final" && <MobilGissning bakgrund={byn} final />}
      </div>
    </Stage>
  );
}
