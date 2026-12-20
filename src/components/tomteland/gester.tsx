import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import type { Trans } from "@/lib/tomteland/data";
import { cn } from "@/lib/utils";
import { useSkala } from "./Stage";

/**
 * Flytta med ett finger, zooma och vrid med två. Mus: dra, rulla för att zooma,
 * skift + rulla för att vrida. Tangentbord: pilar, + och −, R och T.
 * x och y räknas i "enheter": bredden på enhetRef (eller ytan själv).
 */
export function useTransGest<T extends HTMLElement>({
  varde,
  andra,
  enhetRef,
  minS = 0.6,
  maxS = 5,
  rotera = true,
  onTryck,
}: {
  varde: Trans;
  andra: (t: Trans) => void;
  enhetRef?: RefObject<HTMLElement | null>;
  minS?: number;
  maxS?: number;
  rotera?: boolean;
  /** Ett tryck utan drag, med skärmkoordinater. */
  onTryck?: (x: number, y: number) => void;
}) {
  const ref = useRef<T>(null);
  const ner = useRef<{ x: number; y: number; flyttad: boolean } | null>(null);
  const tryckRef = useRef(onTryck);
  tryckRef.current = onTryck;
  const pekare = useRef(new Map<number, { x: number; y: number }>());
  const nu = useRef(varde);
  nu.current = varde;
  const andraRef = useRef(andra);
  andraRef.current = andra;

  const klamp = (s: number) => Math.max(minS, Math.min(maxS, s));
  const enhet = () =>
    (enhetRef?.current ?? ref.current)?.getBoundingClientRect().width || 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const hjul = (e: WheelEvent) => {
      e.preventDefault();
      const v = nu.current;
      if (e.shiftKey && rotera) andraRef.current({ ...v, r: v.r + (e.deltaY || e.deltaX) * 0.08 });
      else andraRef.current({ ...v, s: klamp(v.s * Math.exp(-e.deltaY * 0.0015)) });
    };
    el.addEventListener("wheel", hjul, { passive: false });
    return () => el.removeEventListener("wheel", hjul);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rotera, minS, maxS]);

  const onPointerDown = (e: PointerEvent<T>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pekare.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    ner.current =
      pekare.current.size === 1 ? { x: e.clientX, y: e.clientY, flyttad: false } : null;
  };
  const onPointerMove = (e: PointerEvent<T>) => {
    const p = pekare.current.get(e.pointerId);
    if (!p) return;
    const ny = { x: e.clientX, y: e.clientY };
    const n = ner.current;
    if (n && !n.flyttad) {
      if (Math.hypot(ny.x - n.x, ny.y - n.y) < 8) return;
      n.flyttad = true;
    }
    const v = nu.current;
    const w = enhet();
    if (pekare.current.size === 1) {
      andraRef.current({ ...v, x: v.x + (ny.x - p.x) / w, y: v.y + (ny.y - p.y) / w });
    } else {
      const annan = [...pekare.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
      if (annan) {
        const d0 = Math.hypot(p.x - annan.x, p.y - annan.y) || 1;
        const d1 = Math.hypot(ny.x - annan.x, ny.y - annan.y) || 1;
        const v0 = Math.atan2(p.y - annan.y, p.x - annan.x);
        const v1 = Math.atan2(ny.y - annan.y, ny.x - annan.x);
        let dv = ((v1 - v0) * 180) / Math.PI;
        if (dv > 180) dv -= 360;
        if (dv < -180) dv += 360;
        andraRef.current({
          x: v.x + (ny.x - p.x) / 2 / w,
          y: v.y + (ny.y - p.y) / 2 / w,
          s: klamp(v.s * (d1 / d0)),
          r: rotera ? v.r + dv : v.r,
        });
      }
    }
    pekare.current.set(e.pointerId, ny);
  };
  const slapp = (e: PointerEvent<T>) => {
    pekare.current.delete(e.pointerId);
    const n = ner.current;
    ner.current = null;
    if (e.type === "pointerup" && n && !n.flyttad) tryckRef.current?.(e.clientX, e.clientY);
  };
  const onKeyDown = (e: KeyboardEvent<T>) => {
    const v = nu.current;
    const steg = 0.05;
    const karta: Record<string, Trans> = {
      ArrowLeft: { ...v, x: v.x - steg },
      ArrowRight: { ...v, x: v.x + steg },
      ArrowUp: { ...v, y: v.y - steg },
      ArrowDown: { ...v, y: v.y + steg },
      "+": { ...v, s: klamp(v.s * 1.08) },
      "=": { ...v, s: klamp(v.s * 1.08) },
      "-": { ...v, s: klamp(v.s / 1.08) },
      r: { ...v, r: rotera ? v.r + 4 : v.r },
      t: { ...v, r: rotera ? v.r - 4 : v.r },
    };
    const ny = karta[e.key];
    if (ny) {
      e.preventDefault();
      andraRef.current(ny);
    }
  };

  return {
    ref,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: slapp,
      onPointerCancel: slapp,
      onKeyDown,
    },
  };
}

function zonVid(x: number, y: number): string | null {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el instanceof HTMLElement && el.dataset["zon"]) return el.dataset["zon"];
  }
  return null;
}

/**
 * Något man drar och släpper på en yta märkt med data-zon.
 * Tryck (eller Enter) anropar onTryck, så att allt går att göra utan att dra.
 */
export function Dragbar({
  onSlapp,
  onTryck,
  onOver,
  label,
  className,
  children,
}: {
  onSlapp: (zon: string | null) => void;
  onTryck?: () => void;
  onOver?: (zon: string | null) => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const skala = useSkala();
  const start = useRef<{ x: number; y: number; flyttad: boolean } | null>(null);
  const hoppaKlick = useRef(false);
  const [d, setD] = useState<{ x: number; y: number } | null>(null);

  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "relative touch-none select-none rounded-3xl transition-[filter] duration-150",
        d ? "z-50 cursor-grabbing drop-shadow-[0_24px_24px_rgba(0,0,0,0.55)]" : "cursor-grab",
        className,
      )}
      style={{
        transform: d ? `translate(${d.x}px, ${d.y}px) scale(1.12)` : undefined,
        transition: d ? "none" : "transform 200ms ease",
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY, flyttad: false };
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        const dx = e.clientX - s.x;
        const dy = e.clientY - s.y;
        if (!s.flyttad && Math.hypot(dx, dy) < 8) return;
        s.flyttad = true;
        setD({ x: dx / skala, y: dy / skala });
        onOver?.(zonVid(e.clientX, e.clientY));
      }}
      onPointerUp={(e) => {
        const s = start.current;
        start.current = null;
        if (s?.flyttad) {
          hoppaKlick.current = true;
          onSlapp(zonVid(e.clientX, e.clientY));
        }
        setD(null);
        onOver?.(null);
      }}
      onPointerCancel={() => {
        start.current = null;
        setD(null);
        onOver?.(null);
      }}
      onClick={() => {
        if (hoppaKlick.current) {
          hoppaKlick.current = false;
          return;
        }
        onTryck?.();
      }}
    >
      {children}
    </button>
  );
}
