import n1 from "@/assets/tomteland/nisse-1.webp";
import n2 from "@/assets/tomteland/nisse-2.webp";
import n3 from "@/assets/tomteland/nisse-3.webp";
import n4 from "@/assets/tomteland/nisse-4.webp";
import n5 from "@/assets/tomteland/nisse-5.webp";
import n6 from "@/assets/tomteland/nisse-6.webp";
import a1 from "@/assets/tomteland/ansikte-1.webp";
import a2 from "@/assets/tomteland/ansikte-2.webp";
import a3 from "@/assets/tomteland/ansikte-3.webp";
import a4 from "@/assets/tomteland/ansikte-4.webp";
import a5 from "@/assets/tomteland/ansikte-5.webp";
import a6 from "@/assets/tomteland/ansikte-6.webp";
import type { Gissning, Kompisgissning, Ruta } from "./regler";

// Allt innehåll här är påhittat för prototypen.

export type NisseId = "tindra" | "folke" | "majken" | "sixten" | "ebba" | "love";

export type Nisse = {
  id: NisseId;
  namn: string;
  roll: string;
  hem: string;
  bild: string;
  ansikte: string;
};

/** Spelaren som håller i mobilen i prototypen. */
export const JAG: NisseId = "tindra";

export const NISSAR: Nisse[] = [
  { id: "tindra", namn: "Tindra", roll: "Lyktmakare", hem: "Torget", bild: n4, ansikte: a4 },
  { id: "folke", namn: "Folke", roll: "Bagare", hem: "Pepparkaksbageriet", bild: n3, ansikte: a2 },
  { id: "majken", namn: "Majken", roll: "Bibliotekarie", hem: "Gamla biblioteket", bild: n5, ansikte: a3 },
  { id: "sixten", namn: "Sixten", roll: "Slädbyggare", hem: "Tomteverkstaden", bild: n2, ansikte: a1 },
  { id: "ebba", namn: "Ebba", roll: "Klockare", hem: "Kyrkan", bild: n1, ansikte: a6 },
  { id: "love", namn: "Love", roll: "Skridskoslipare", hem: "Frusna sjön", bild: n6, ansikte: a5 },
];

export function nisse(id: string): Nisse {
  const n = NISSAR.find((x) => x.id === id);
  if (!n) throw new Error(`Okänd nisse: ${id}`);
  return n;
}

/** Ansiktshålets läge i nissebilden, som andel av bildens bredd och höjd. */
export const HAL = { cx: 0.488, cy: 0.398, rx: 0.217, ry: 0.116 };
export const NISSE_ASPEKT = 700 / 1505;

/** Fotots läge i hålet: x och y i hålbredder, s i hålbredder, r i grader. */
export type Trans = { x: number; y: number; s: number; r: number };
export const FOTO_STANDARD: Trans = { x: 0, y: 0.03, s: 1.5, r: 0 };
export const FOTO_START: Trans = { x: 0.3, y: 0.32, s: 1.15, r: -14 };

export function fotoSitterBra(t: Trans): boolean {
  return (
    Math.abs(t.x) < 0.14 && Math.abs(t.y) < 0.18 && t.s > 1.25 && t.s < 1.95 && Math.abs(t.r) < 8
  );
}

export const SPELNUMMER = "4827";

// ── Would you rather ────────────────────────────────────────────────
export const RUTOR: { id: Ruta; text: string; form: string }[] = [
  { id: "A", text: "Baka pepparkakor", form: "▲" },
  { id: "B", text: "Åka pulka", form: "●" },
  { id: "C", text: "Läsa vid brasan", form: "■" },
  { id: "D", text: "Bygga snölykta", form: "◆" },
];
export const WYR_FRAGA = "Vad gör du helst en snöig julkväll?";

/** De andra nissarnas hemliga placeringar. */
export const ANDRAS_PLACERING: Record<string, Ruta> = {
  folke: "A",
  majken: "C",
  sixten: "B",
  ebba: "D",
  love: "A",
};
/** Vem varje nisse gissar på: ingen får sig själv, ingen samma som någon annan. */
export const MIN_KOMPIS: NisseId = "folke";
export const ANDRAS_GISSNINGAR: Record<string, Kompisgissning> = {
  folke: { kompis: "majken", ruta: "B" },
  majken: { kompis: "sixten", ruta: "B" },
  sixten: { kompis: "ebba", ruta: "A" },
  ebba: { kompis: "love", ruta: "C" },
  love: { kompis: "tindra", ruta: "C" },
};

/** Intjänat efter alla åtta frågor, utöver den fråga prototypen visar. */
export const SALDO_EFTER_MINISPEL: Record<NisseId, number> = {
  tindra: 200,
  folke: 250,
  majken: 300,
  sixten: 150,
  ebba: 200,
  love: 250,
};

// ── Auktionen (innehållet är förslag) ───────────────────────────────
export const FORDELAR = [
  { id: "peka", namn: "Peka ut", text: "Bestäm vem som gör nästa utmaning" },
  { id: "frikort", namn: "Frikort", text: "Slipp en utmaning" },
  { id: "snostorm", namn: "Snöstorm", text: "Sabotage mot en annan nisse" },
] as const;
export const HOGSTA_ANDRA_BUD = 30;

// ── Mysteriet ───────────────────────────────────────────────────────
export const SANNING: Gissning = {
  skyldig: "sixten",
  foremal: "lykta",
  plats: "sjon",
  motiv: "misstag",
};

export type Val = { id: string; namn: string; symbol: string; forslag?: boolean };

export const FOREMAL: Val[] = [
  { id: "pepparkaka", namn: "Pepparkaka", symbol: "🍪" },
  { id: "lykta", namn: "Lykta", symbol: "🏮" },
  { id: "band", namn: "Band", symbol: "🎀" },
  { id: "korg", namn: "Korg", symbol: "🧺" },
  { id: "slade", namn: "Släde", symbol: "🛷" },
  { id: "julstjarna", namn: "Julstjärna", symbol: "⭐" },
  { id: "bjallra", namn: "Bjällra", symbol: "🔔", forslag: true },
  { id: "vante", namn: "Vante", symbol: "🧤", forslag: true },
];

export type Plats = Val & { x: number; y: number; upptackt: boolean };
export const PLATSER: Plats[] = [
  { id: "byn", namn: "Byn", symbol: "🏘", x: 50, y: 52, upptackt: true },
  { id: "bibliotek", namn: "Gamla biblioteket", symbol: "📚", x: 27, y: 38, upptackt: true },
  { id: "stigen", namn: "Skogsstigen", symbol: "🌲", x: 16, y: 70, upptackt: true },
  { id: "verkstad", namn: "Tomteverkstaden", symbol: "🔨", x: 72, y: 30, upptackt: true },
  { id: "sjon", namn: "Frusna sjön", symbol: "⛸", x: 78, y: 74, upptackt: true },
  { id: "kyrkan", namn: "Kyrkan", symbol: "⛪", x: 46, y: 18, upptackt: true },
  { id: "torget", namn: "Torget", symbol: "🎄", x: 55, y: 66, upptackt: false },
  { id: "bageriet", namn: "Pepparkaksbageriet", symbol: "🥨", x: 34, y: 58, upptackt: false },
  { id: "renstallet", namn: "Renstallet", symbol: "🦌", x: 88, y: 48, upptackt: false, forslag: true },
  { id: "posten", namn: "Postkontoret", symbol: "✉", x: 62, y: 44, upptackt: false, forslag: true },
];
export const GRUPPENS_PLATS = "sjon";

export const MOTIV: Val[] = [
  { id: "girighet", namn: "Girighet", symbol: "💰" },
  { id: "hamnd", namn: "Hämnd", symbol: "⚡" },
  { id: "radsla", namn: "Rädsla för att åka dit", symbol: "😨" },
  { id: "avund", namn: "Avund", symbol: "👀" },
  { id: "skam", namn: "Skam", symbol: "🙈" },
  { id: "misstag", namn: "Misstag", symbol: "🤭" },
];

export type Relationstyp = "van" | "granne" | "osams" | "slakt";
export const RELATIONSTYPER: Record<Relationstyp, { namn: string; symbol: string; streck: string }> = {
  van: { namn: "Vänner", symbol: "♥", streck: "" },
  granne: { namn: "Grannar", symbol: "⌂", streck: "0.2 2.4" },
  osams: { namn: "Osams", symbol: "⚡", streck: "4 2.5" },
  slakt: { namn: "Släkt", symbol: "❖", streck: "6 1.6 1 1.6" },
};
export const RELATIONER: { a: NisseId; b: NisseId; typ: Relationstyp }[] = [
  { a: "tindra", b: "folke", typ: "van" },
  { a: "tindra", b: "ebba", typ: "granne" },
  { a: "folke", b: "sixten", typ: "osams" },
  { a: "majken", b: "love", typ: "slakt" },
  { a: "sixten", b: "love", typ: "van" },
  { a: "ebba", b: "majken", typ: "granne" },
];
export const RELATIONSPUNKTER: Record<NisseId, { x: number; y: number }> = {
  tindra: { x: 50, y: 16 },
  folke: { x: 16, y: 38 },
  ebba: { x: 84, y: 38 },
  sixten: { x: 22, y: 78 },
  majken: { x: 78, y: 78 },
  love: { x: 50, y: 92 },
};

export const LEDTRADAR: { text: string; faktum: boolean }[] = [
  { text: "Hålet i isen upptäcktes efter att klockan slagit sex.", faktum: true },
  { text: "Ebba ringde i kyrkklockan hela kvällen.", faktum: true },
  { text: "Någon såg en nisse smyga mot sjön med något under kappan.", faktum: false },
  { text: "Det som användes var varmt och lyste.", faktum: true },
];

// ── Stegen i prototypen ─────────────────────────────────────────────
export type Steg = {
  id: string;
  namn: string;
  marke: [string, string];
  berattare: string;
  forslag?: string;
};

export const STEG: Steg[] = [
  {
    id: "start",
    namn: "Start",
    marke: ["Tomteland", "Nytt spel"],
    berattare: "Välkomna till Tomteland. Slå er ner, så börjar sagan snart.",
  },
  {
    id: "lobby",
    namn: "Lobby",
    marke: ["Spel 4827", "Samling"],
    berattare: "Skanna koden med mobilen och kliv in i din nisse.",
  },
  {
    id: "nissar",
    namn: "Nissarna",
    marke: ["Spel 4827", "Lär känna nissarna"],
    berattare: "Här är byns nissar. Tryck på Jag är redo när du har hälsat.",
  },
  {
    id: "berattar",
    namn: "Berättaren",
    marke: ["Plats 1 av 10", "Gamla biblioteket"],
    berattare: "I kväll samlas vi i gamla biblioteket. Lyssna noga nu.",
  },
  {
    id: "wyr",
    namn: "Would you rather",
    marke: ["Plats 1 av 10", "Would you rather"],
    berattare: "Ställ din nisse där du hör hemma. Ingen ser vad du väljer.",
  },
  {
    id: "avslojande",
    namn: "Avslöjande",
    marke: ["Plats 1 av 10", "Would you rather"],
    berattare: "Nu får vi se var alla ställde sig. Och vem som kände sin kompis.",
  },
  {
    id: "auktion",
    namn: "Auktion",
    marke: ["Plats 1 av 10", "Nisseauktionen"],
    berattare: "Nästa tävling kräver stadiga händer. Bjud klokt.",
    forslag:
      "Vad som säljs, att man bjuder på en fördel i taget och hur budet läggs på mobilen är förslag.",
  },
  {
    id: "bok",
    namn: "Detektivboken",
    marke: ["Plats 6 av 10", "Frusna sjön"],
    berattare: "En ny ledtråd har hittats vid sjön. Skriv upp den i era böcker.",
    forslag:
      "Bokens flikar, kartans utseende, relationstyperna och de två sista platserna är förslag.",
  },
  {
    id: "gissning",
    namn: "Gissning",
    marke: ["Plats 6 av 10", "Första gissningen"],
    berattare: "Nu får den som vågar gissa. Det kostar ingenting, men du har bara två försök.",
    forslag: "Att man väljer en kategori i taget på mobilen är ett förslag.",
  },
  {
    id: "final",
    namn: "Final",
    marke: ["Plats 10 av 10", "Finalen"],
    berattare: "Alla förseglar sin sista gissning. Sedan berättar jag hur allt hängde ihop.",
  },
];
