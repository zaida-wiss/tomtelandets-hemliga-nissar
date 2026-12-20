// Spelregler som går att räkna på, fria från gränssnitt.

export type Ruta = "A" | "B" | "C" | "D";

/** Rätt gissning i Would you rather ger så här mycket till båda. */
export const TRAFF_BELONING = 50;

export type Kompisgissning = { kompis: string; ruta: Ruta };

/**
 * Would you rather: en träff är när gissaren ställt sin nissekompis i den ruta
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

export type Gissning = { skyldig: string; foremal: string; plats: string; motiv: string };

/** En fel gissning får bara veta hur många delar som var rätt, aldrig vilka. */
export function antalRatt(gissning: Partial<Gissning>, sanning: Gissning): number {
  return (Object.keys(sanning) as (keyof Gissning)[]).filter((k) => gissning[k] === sanning[k])
    .length;
}

/** Misstankeskalan: -1 struken, 0 neutral, 1–3 allt mer misstänkt. */
export const MISSTANKE_MIN = -1;
export const MISSTANKE_MAX = 3;

export function stegaMisstanke(nu: number): number {
  return nu >= MISSTANKE_MAX ? MISSTANKE_MIN : nu + 1;
}

export function klampMisstanke(v: number): number {
  return Math.max(MISSTANKE_MIN, Math.min(MISSTANKE_MAX, Math.round(v)));
}
