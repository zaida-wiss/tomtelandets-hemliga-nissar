import { describe, expect, it } from "vitest";
import { antalRatt, raknaTraffar, stegaMisstanke } from "@/lib/tomteland/regler";

describe("Would you rather", () => {
  it("ger 50 tomtepengar till både den som gissade rätt och den som blev gissad", () => {
    const { vinst, traffar } = raknaTraffar(
      { tindra: "C", folke: "A" },
      { tindra: { kompis: "folke", ruta: "A" }, folke: { kompis: "tindra", ruta: "B" } },
    );
    expect(traffar).toEqual([{ gissare: "tindra", kompis: "folke" }]);
    expect(vinst).toEqual({ tindra: 50, folke: 50 });
  });

  it("ger inget vid fel gissning", () => {
    const { vinst } = raknaTraffar(
      { tindra: "C", folke: "A" },
      { tindra: { kompis: "folke", ruta: "D" } },
    );
    expect(vinst).toEqual({});
  });
});

describe("Gissning", () => {
  const sanning = { skyldig: "sixten", foremal: "lykta", plats: "sjon", motiv: "misstag" };

  it("räknar bara hur många delar som var rätt", () => {
    expect(antalRatt({ ...sanning, motiv: "avund", plats: "byn" }, sanning)).toBe(2);
    expect(antalRatt(sanning, sanning)).toBe(4);
    expect(antalRatt({}, sanning)).toBe(0);
  });
});

describe("Misstankeskalan", () => {
  it("stegar neutral → 1 → 2 → 3 → struken → neutral med tryck", () => {
    expect([0, 1, 2, 3, -1].map(stegaMisstanke)).toEqual([1, 2, 3, -1, 0]);
  });
});
