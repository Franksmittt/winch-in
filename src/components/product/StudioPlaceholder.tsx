import type { ReactNode } from "react";

type Ratio = "square" | "video" | "portrait" | "fill";
export type IconKind = "bar" | "winch" | "tent" | "fridge" | "rack" | "light" | "generic";

const ratioClass: Record<Ratio, string> = {
  square: "aspect-square",
  video: "aspect-[4/3] md:aspect-video",
  portrait: "aspect-[4/5]",
  fill: "h-full w-full",
};

const caption: Record<Ratio, string> = {
  square: "1:1 STUDIO CUTOUT",
  video: "16:9 PHOTO",
  portrait: "4:5 BUILD PHOTO",
  fill: "16:9 BUSHVELD HERO",
};

/** Monochrome silhouettes drawn on a 100 x 100 grid. Stroke only, so they print crisply and stay quiet. */
function Icon({ kind }: { kind: IconKind }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (kind) {
    case "bar":
      return (
        <g {...common}>
          <path d="M14 62h72v12H14zM22 62V38h56v24M30 38V28h40v10M34 74v8M66 74v8" />
          <circle cx="30" cy="68" r="2.5" />
          <circle cx="70" cy="68" r="2.5" />
        </g>
      );
    case "winch":
      return (
        <g {...common}>
          <rect x="22" y="40" width="56" height="22" rx="4" />
          <rect x="34" y="30" width="32" height="10" rx="2" />
          <path d="M14 51h8M78 51h8M38 62v8h24v-8M42 46h16" />
        </g>
      );
    case "tent":
      return (
        <g {...common}>
          <path d="M12 66h76M18 66l24-30 40 10 6 20M42 36l8 30M30 66v8M70 66v8" />
        </g>
      );
    case "fridge":
      return (
        <g {...common}>
          <rect x="24" y="34" width="52" height="38" rx="4" />
          <path d="M24 53h52M40 34v-6h20v6M30 72v6M70 72v6M66 42v4M66 60v4" />
        </g>
      );
    case "rack":
      return (
        <g {...common}>
          <path d="M14 38h72M14 38v10M86 38v10M14 48h72M32 38v10M50 38v10M68 38v10M24 48v18M76 48v18M18 66h64" />
        </g>
      );
    case "light":
      return (
        <g {...common}>
          <circle cx="50" cy="50" r="22" />
          <circle cx="50" cy="50" r="12" />
          <path d="M50 18v6M50 76v6M18 50h6M76 50h6" />
        </g>
      );
    default:
      return (
        <g {...common}>
          <rect x="26" y="30" width="48" height="40" rx="4" />
          <path d="M26 46h48M42 30v16" />
        </g>
      );
  }
}

type Props = {
  sku?: string | null;
  ratio?: Ratio;
  label: string;
  icon?: IconKind;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
};

/**
 * Clean studio frame used until the Alrode team reshoots every product on a white canvas.
 * Swap in a real <Image> at the same ratio and nothing else on the page moves.
 */
export default function StudioPlaceholder({ sku, ratio = "square", label, icon = "generic", tone = "light", className = "", children }: Props) {
  const dark = tone === "dark";
  return (
    <figure
      className={`relative overflow-hidden border ${ratioClass[ratio]} ${
        dark ? "border-slate-700 bg-slate-800 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-500"
      } ${className}`}
      aria-label={`${label}. Photo placeholder.`}
    >
      {/* corner ticks */}
      {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-b border-l", "right-2 bottom-2 border-b border-r"].map((c) => (
        <span key={c} aria-hidden className={`absolute h-3 w-3 ${c} ${dark ? "border-slate-500" : "border-slate-400"}`} />
      ))}
      <svg viewBox="0 0 100 100" className="absolute inset-0 m-auto h-[56%] w-[56%] opacity-80" aria-hidden>
        <Icon kind={icon} />
      </svg>
      {sku ? (
        <span className={`absolute left-4 top-4 font-mono text-sm font-medium tracking-wide ${dark ? "text-slate-200" : "text-slate-600"}`}>{sku}</span>
      ) : null}
      <figcaption className={`absolute ${ratio === "fill" ? "right-4 top-4 text-right" : "inset-x-4 bottom-4"} font-mono text-sm uppercase tracking-wider ${dark ? "text-slate-400" : "text-slate-600"}`}>
        {caption[ratio]}
      </figcaption>
      {children}
    </figure>
  );
}
