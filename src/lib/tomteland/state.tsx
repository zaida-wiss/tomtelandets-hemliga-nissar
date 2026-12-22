import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  ANDRAS_GISSNINGAR,
  ANDRAS_PLACERING,
  FOTO_STANDARD,
  HOGSTA_ANDRA_BUD,
  JAG,
  MIN_KOMPIS,
  NISSAR,
  NISSENAMN,
  SALDO_EFTER_MINISPEL,
  UTSEENDEN,
  type Nisse,
  type NisseId,
  type Trans,
} from "./data";
import { raknaTraffar, type Gissning, type Ruta } from "./regler";

export type Proto = {
  steg: number;
  gaTill: (steg: number) => void;
  nasta: () => void;
  /** Alla nissar, med spelarens egna val av namn och utseende inräknade. */
  nissar: Nisse[];
  nisse: (id: string) => Nisse;
  profil: Profil;
  setProfil: (v: Profil) => void;
  foto: Trans;
  setFoto: (t: Trans) => void;
  /** Spelarens egen bild från kameran. Utan den visas ett påhittat ansikte. */
  fotoBild: string | null;
  setFotoBild: (v: string | null) => void;
  ansluten: boolean;
  setAnsluten: (v: boolean) => void;
  redo: boolean;
  setRedo: (v: boolean) => void;
  wyr: { egen: Ruta | null; kompis: Ruta | null };
  setWyr: (v: { egen: Ruta | null; kompis: Ruta | null }) => void;
  bud: { fordel: string | null; summa: number; lagt: boolean };
  setBud: (v: { fordel: string | null; summa: number; lagt: boolean }) => void;
  gissning: Partial<Gissning>;
  setGissning: (g: Partial<Gissning>) => void;
  tidigGissad: boolean;
  setTidigGissad: (v: boolean) => void;
  finalForseglad: boolean;
  setFinalForseglad: (v: boolean) => void;
  misstankar: Record<string, number>;
  setMisstanke: (nyckel: string, v: number) => void;
};

/** Det spelaren själv väljer före spelstart. */
export type Profil = { namn: string; nissenamn: string; utseende: number };

const Ctx = createContext<Proto | null>(null);

export function ProtoProvider({
  steg,
  gaTill,
  antalSteg,
  children,
}: {
  steg: number;
  gaTill: (steg: number) => void;
  antalSteg: number;
  children: ReactNode;
}) {
  const [profil, setProfil] = useState<Profil>({
    namn: "Kim",
    nissenamn: NISSENAMN[0] ?? "Tindra",
    utseende: 0,
  });
  const [foto, setFoto] = useState<Trans>(FOTO_STANDARD);
  const [fotoBild, setFotoBild] = useState<string | null>(null);
  const [ansluten, setAnsluten] = useState(false);
  const [redo, setRedo] = useState(false);
  const [wyr, setWyr] = useState<Proto["wyr"]>({ egen: null, kompis: null });
  const [bud, setBud] = useState<Proto["bud"]>({ fordel: null, summa: 0, lagt: false });
  const [gissning, setGissning] = useState<Partial<Gissning>>({});
  const [tidigGissad, setTidigGissad] = useState(false);
  const [finalForseglad, setFinalForseglad] = useState(false);
  const [misstankar, setMisstankar] = useState<Record<string, number>>({});

  const nissar = useMemo(
    () =>
      NISSAR.map((n) =>
        n.id === JAG
          ? {
              ...n,
              spelare: profil.namn.trim() || n.spelare,
              namn: profil.nissenamn.trim() || n.namn,
              bild: UTSEENDEN[profil.utseende] ?? n.bild,
            }
          : n,
      ),
    [profil],
  );

  const value = useMemo<Proto>(
    () => ({
      steg,
      nissar,
      nisse: (id) => {
        const n = nissar.find((x) => x.id === id);
        if (!n) throw new Error(`Okänd nisse: ${id}`);
        return n;
      },
      profil,
      setProfil,
      gaTill,
      nasta: () => gaTill(Math.min(antalSteg - 1, steg + 1)),
      foto,
      setFoto,
      fotoBild,
      setFotoBild,
      ansluten,
      setAnsluten,
      redo,
      setRedo,
      wyr,
      setWyr,
      bud,
      setBud,
      gissning,
      setGissning,
      tidigGissad,
      setTidigGissad,
      finalForseglad,
      setFinalForseglad,
      misstankar,
      setMisstanke: (nyckel, v) => setMisstankar((m) => ({ ...m, [nyckel]: v })),
    }),
    [steg, gaTill, antalSteg, nissar, profil, foto, fotoBild, ansluten, redo, wyr, bud, gissning, tidigGissad, finalForseglad, misstankar],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProto(): Proto {
  const v = useContext(Ctx);
  if (!v) throw new Error("ProtoProvider saknas");
  return v;
}

/** Fotot som ska synas i en nisses ansiktshål. */
export function useFoto(id: NisseId): Trans {
  const v = useContext(Ctx);
  if (id === JAG && v) return v.foto;
  return FOTO_STANDARD;
}

/** Spelarens egen bild, om hen har tagit en. */
export function useFotoBild(id: NisseId): string | null {
  const v = useContext(Ctx);
  return id === JAG && v ? v.fotoBild : null;
}

/** Var alla står i Would you rather, med spelarens egna val inräknade. */
export function wyrUtfall(p: Proto) {
  const egen: Ruta = p.wyr.egen ?? "C";
  const kompis: Ruta = p.wyr.kompis ?? "A";
  const placering: Record<string, Ruta> = { ...ANDRAS_PLACERING, [JAG]: egen };
  const gissningar = { ...ANDRAS_GISSNINGAR, [JAG]: { kompis: MIN_KOMPIS, ruta: kompis } };
  return { placering, gissningar, ...raknaTraffar(placering, gissningar) };
}

/** Index för stegen där saldot ändras. */
const STEG_AVSLOJANDE = 5;
const STEG_AUKTION = 6;

export function jagVannAuktionen(p: Proto): boolean {
  return p.bud.lagt && p.bud.summa > HOGSTA_ANDRA_BUD;
}

export function saldo(id: NisseId, p: Proto): number {
  if (p.steg < STEG_AVSLOJANDE) return 0;
  let s = wyrUtfall(p).vinst[id] ?? 0;
  if (p.steg >= STEG_AUKTION) s += SALDO_EFTER_MINISPEL[id];
  if (p.steg > STEG_AUKTION) {
    if (id === JAG && jagVannAuktionen(p)) s -= p.bud.summa;
    if (id === "majken" && !jagVannAuktionen(p)) s -= HOGSTA_ANDRA_BUD;
  }
  return s;
}

export function gissningarKvar(id: NisseId, p: Proto): number {
  if (id === JAG) return 2 - (p.tidigGissad ? 1 : 0) - (p.finalForseglad ? 1 : 0);
  return p.steg >= 9 ? 1 : 2;
}

export function spelareISaldoordning(p: Proto) {
  return p.nissar.filter((n) => n.id !== JAG || p.ansluten || p.steg >= 2)
    .map((n) => ({ nisse: n, saldo: saldo(n.id, p) }))
    .sort((a, b) => b.saldo - a.saldo);
}
