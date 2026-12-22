import type { CSSProperties, Ref } from "react";
import { HAL, NISSE_ASPEKT, type Nisse as NisseTyp, type Trans } from "@/lib/tomteland/data";
import { useFoto, useFotoBild } from "@/lib/tomteland/state";
import { cn } from "@/lib/utils";

const HAL_STIL: CSSProperties = {
  left: `${(HAL.cx - HAL.rx * 1.05) * 100}%`,
  top: `${(HAL.cy - HAL.ry * 1.05) * 100}%`,
  width: `${HAL.rx * 2.1 * 100}%`,
  height: `${HAL.ry * 2.1 * 100}%`,
};

/** Fotot bakom ansiktshålet. Måtten räknas i hålbredder så att det ser likadant ut i alla storlekar. */
export function FotoIHal({ src, t }: { src: string; t: Trans }) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square max-w-none select-none object-cover"
      style={{
        width: `${t.s * 100}%`,
        transform: `translate(calc(-50% + ${(t.x / t.s) * 100}%), calc(-50% + ${(t.y / t.s) * 100}%)) rotate(${t.r}deg)`,
      }}
    />
  );
}

/** Hela nissen, med spelarens bild synlig genom ansiktshålet. */
export function Nisse({
  nisse,
  className,
  foto,
  halRef,
  halKlass,
  utanFoto,
}: {
  nisse: NisseTyp;
  className?: string;
  foto?: Trans;
  halRef?: Ref<HTMLDivElement>;
  halKlass?: string;
  /** Tomt ansiktshål, innan spelaren har tagit sin bild. */
  utanFoto?: boolean;
}) {
  const sparat = useFoto(nisse.id);
  const egen = useFotoBild(nisse.id);
  return (
    <div
      role="img"
      aria-label={`Nissen ${nisse.namn}`}
      className={cn("relative select-none", className)}
      style={{ aspectRatio: NISSE_ASPEKT }}
    >
      <div
        ref={halRef}
        className="absolute overflow-hidden rounded-[50%] bg-natt"
        style={HAL_STIL}
      >
        {!utanFoto && <FotoIHal src={egen ?? nisse.ansikte} t={foto ?? sparat} />}
      </div>
      <img
        src={nisse.bild}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 size-full"
      />
      {halKlass && (
        <div
          aria-hidden
          className={cn("pointer-events-none absolute rounded-[50%]", halKlass)}
          style={{
            left: `${(HAL.cx - HAL.rx) * 100}%`,
            top: `${(HAL.cy - HAL.ry) * 100}%`,
            width: `${HAL.rx * 200}%`,
            height: `${HAL.ry * 200}%`,
          }}
        />
      )}
    </div>
  );
}

/** Nissen från axlarna upp i en rund guldram, för spelarlistor. */
export function NisseAvatar({
  nisse,
  className,
  dampad,
}: {
  nisse: NisseTyp;
  className?: string;
  dampad?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square shrink-0 overflow-hidden rounded-full border-[3px] border-guld bg-natt",
        dampad && "opacity-50 grayscale",
        className,
      )}
    >
      <div className="absolute" style={{ width: "132%", left: "-14.5%", top: "-52%" }}>
        <Nisse nisse={nisse} className="w-full" />
      </div>
    </div>
  );
}

/** Bara ansiktet, för de stående spelarkorten på TV:n. */
export function NisseAnsikte({ nisse, className }: { nisse: NisseTyp; className?: string }) {
  const t = useFoto(nisse.id);
  const egen = useFotoBild(nisse.id);
  return (
    <div
      role="img"
      aria-label={nisse.namn}
      className={cn("relative shrink-0 overflow-hidden bg-natt", className)}
      style={{ aspectRatio: (HAL.rx * 700) / (HAL.ry * 1505) }}
    >
      <FotoIHal src={egen ?? nisse.ansikte} t={t} />
    </div>
  );
}
