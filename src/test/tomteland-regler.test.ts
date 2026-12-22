import { describe, expect, it } from "vitest";
import {
  antalRatt,
  markering,
  raknaTraffar,
  sorteraMisstankar,
  stegaMisstanke,
  MISSTANKE_START,
} from "@/lib/tomteland/regler";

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
      { tindra: "C", folke: "D" },
      { tindra: { kompis: "folke", ruta: "B" } },
    );
    expect(vinst).toEqual({});
  });

  it("ger 100 till den som både gissar rätt och blir rätt gissad", () => {
    const { vinst } = raknaTraffar(
      { a: "A", b: "B", c: "C" },
      { a: { kompis: "b", ruta: "B" }, c: { kompis: "a", ruta: "A" }, b: { kompis: "c", ruta: "D" } },
    );
    expect(vinst).toEqual({ a: 100, b: 50, c: 50 });
  });

  it("markerar varje nisse efter egen gissning och om någon gissade rätt om hen", () => {
    const traffar = [
      { gissare: "a", kompis: "b" },
      { gissare: "c", kompis: "a" },
    ];
    expect(markering("a", traffar)).toBe("bada");
    expect(markering("c", traffar)).toBe("egen");
    expect(markering("b", traffar)).toBe("gissad");
    expect(markering("d", traffar)).toBe("ingen");
  });
});

describe("Gissning", () => {
  const sanning = { skyldig: "sixten", foremal: "lykta", plats: "sjon", motiv: "hjalpa" };

  it("räknar bara hur många delar som var rätt", () => {
    expect(antalRatt({ ...sanning, motiv: "avund", plats: "torget" }, sanning)).toBe(2);
    expect(antalRatt(sanning, sanning)).toBe(4);
    expect(antalRatt({}, sanning)).toBe(0);
  });
});

describe("Misstankegrader", () => {
  it("börjar på 3", () => {
    expect(MISSTANKE_START).toBe(3);
  });

  it("stegar 0 → 1 → 2 → 3 → 4 → 5 → 0 med tryck", () => {
    expect([0, 1, 2, 3, 4, 5].map(stegaMisstanke)).toEqual([1, 2, 3, 4, 5, 0]);
  });

  it("sorterar högst grad överst och i bokstavsordning inom graden", () => {
    const lista = [
      { namn: "Sixten", grad: 3 },
      { namn: "Ebba", grad: 0 },
      { namn: "Folke", grad: 3 },
      { namn: "Love", grad: 5 },
    ];
    expect(sorteraMisstankar(lista).map((x) => x.namn)).toEqual(["Love", "Folke", "Sixten", "Ebba"]);
  });
});
