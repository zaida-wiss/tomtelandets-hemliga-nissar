import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const SkalaCtx = createContext(1);

/** Hur mycket scenen är förminskad: behövs när drag räknas om till scenens mått. */
export function useSkala() {
  return useContext(SkalaCtx);
}

/**
 * En scen med fasta mått som skalas för att fylla sin behållare.
 * Utan höjd följer scenens höjd behållaren (mobilen).
 */
export function Stage({
  bredd,
  hojd,
  children,
}: {
  bredd: number;
  hojd?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<{ s: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mat = () => {
      const cw = el.clientWidth;
      const ch = el.clientHeight;
      if (!cw || !ch) return;
      if (hojd) setM({ s: Math.min(cw / bredd, ch / hojd), h: hojd });
      else setM({ s: cw / bredd, h: ch / (cw / bredd) });
    };
    mat();
    const ro = new ResizeObserver(mat);
    ro.observe(el);
    return () => ro.disconnect();
  }, [bredd, hojd]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {m && (
        <SkalaCtx.Provider value={m.s}>
          <div
            className="absolute left-1/2 top-1/2 origin-center"
            style={{
              width: bredd,
              height: m.h,
              transform: `translate(-50%, -50%) scale(${m.s})`,
            }}
          >
            {children}
          </div>
        </SkalaCtx.Provider>
      )}
    </div>
  );
}
