// Spelregler som går att räkna på, fria från gränssnitt.

/** Would you rather har fem svar per fråga. Startplatsen är aldrig ett svar. */
export type Ruta = "A" | "B" | "C" | "D" | "E";

/** Rätt gissning i Would you rather ger så här mycket till båda. */
export const TRAFF_BELONING = 50;

export type Kompisgissning = { kompis: string; ruta: Ruta };

/**
 * Would you rather: en träff är när gissaren ställt sin nissekompis på det svar
 * kompisen själv valde. Både gissaren och den gissade får belöningen.
 */
export function raknaTraffar(
  placering: Record<string, Ruta | undefined>,
  gissningar: Record<string, Kompisgissning | undefined>,
) {
  const vinst: Record<string, number> = {};
  const traffar: { gissare: string; kompis: string }[] = [];
  for (const [gissare, g] of Object.entries(gissningar)) {
    if (!g) continue;
    const facit = placering[g.kompis];
    if (facit && facit === g.ruta) {
      traffar.push({ gissare, kompis: g.kompis });
      vinst[gissare] = (vinst[gissare] ?? 0) + TRAFF_BELONING;
      vinst[g.kompis] = (vinst[g.kompis] ?? 0) + TRAFF_BELONING;
    }
  }
  return { vinst, traffar };
}

/**
 * Markeringen vid en nisse på TV:n efter en fråga. Två saker bedöms var för sig:
 * gissade jag rätt om min nissekompis, och gissade någon rätt om mig?
 */
export type Markering = "bada" | "egen" | "gissad" | "ingen";

export function markering(
  id: string,
  traffar: { gissare: string; kompis: string }[],
): Markering {
  const egen = traffar.some((t) => t.gissare === id);
  const gissad = traffar.some((t) => t.kompis === id);
  return egen && gissad ? "bada" : egen ? "egen" : gissad ? "gissad" : "ingen";
}

export type Gissning = { skyldig: string; foremal: string; plats: string; motiv: string };

/** En fel gissning får bara veta hur många delar som var rätt, aldrig vilka. */
export function antalRatt(gissning: Partial<Gissning>, sanning: Gissning): number {
  return (Object.keys(sanning) as (keyof Gissning)[]).filter((k) => gissning[k] === sanning[k])
    .length;
}

/** Misstankegrader: 0 är fri från misstanke (struken), 5 är mest misstänkt. Alla börjar på 3. */
export const MISSTANKE_MIN = 0;
export const MISSTANKE_MAX = 5;
export const MISSTANKE_START = 3;

/** Tryck stegar uppåt och börjar om från 0 efter 5. */
export function stegaMisstanke(nu: number): number {
  return nu >= MISSTANKE_MAX ? MISSTANKE_MIN : nu + 1;
}

export function klampMisstanke(v: number): number {
  return Math.max(MISSTANKE_MIN, Math.min(MISSTANKE_MAX, Math.round(v)));
}

/** Listan visas med högst grad överst och i bokstavsordning inom samma grad. */
export function sorteraMisstankar<T extends { namn: string; grad: number }>(lista: T[]): T[] {
  return [...lista].sort((a, b) => b.grad - a.grad || a.namn.localeCompare(b.namn, "sv"));
}
