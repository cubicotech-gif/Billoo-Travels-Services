"use client";

import { useEffect, useState } from "react";
import { flagUrl, HOLDINGS, KIND_INFO, type Holding, type RouteKind } from "@/lib/visa";

export function Flag({ code, name, size = 28 }: { code: string; name: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={flagUrl(code, size > 40 ? 160 : 80)}
      alt={`${name} flag`}
      width={size}
      height={Math.round(size * 0.68)}
      loading="lazy"
      className="object-cover shrink-0"
      style={{ width: size, height: Math.round(size * 0.68), boxShadow: "0 0 0 1px rgba(23,34,58,0.12)" }}
    />
  );
}

/** Rubber-stamp label. `tilt` in degrees; `thump` animates it landing. */
export function Rubber({
  children,
  tone = "ink",
  tilt = 0,
  thump = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: "ok" | "no" | "blue" | "amber" | "ink";
  tilt?: number;
  thump?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`vj-rubber ${tone} ${thump ? "vj-thump" : ""} ${className}`}
      style={{ transform: `rotate(${tilt}deg)`, ["--r" as string]: `${tilt}deg` }}
    >
      {children}
    </span>
  );
}

export function KindStamp({ kind, tilt = -3, className = "" }: { kind: RouteKind; tilt?: number; className?: string }) {
  return (
    <Rubber tone={KIND_INFO[kind].stamp as "ok"} tilt={tilt} className={`text-[10px] ${className}`}>
      {KIND_INFO[kind].label}
    </Rubber>
  );
}

/** "VisaJet by Billoo" wordmark — foil on dark, ink on paper */
export function VisaJetMark({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={big ? 34 : 26} height={big ? 34 : 26} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="none" stroke={light ? "#c9a45c" : "#17223a"} strokeWidth="1.5" />
        <circle cx="20" cy="20" r="14.5" fill="none" stroke={light ? "#c9a45c" : "#17223a"} strokeWidth="0.75" strokeDasharray="1.5 2.2" />
        <path d="M27.5 13.2 22 18.4l-9.1-2.4-1.5 1.4 7.2 4-3.4 3.6-2.7-.5-1.1 1.1 3.3 1.7 1.7 3.3 1.1-1.1-.5-2.7 3.6-3.4 4 7.2 1.4-1.5-2.4-9.1 5.2-5.5c.8-.9.8-2 .2-2.6-.6-.6-1.7-.6-2.6.2Z" fill={light ? "#c9a45c" : "#17223a"} />
      </svg>
      <span className="leading-none">
        <span className={`f-serif font-semibold tracking-tight ${big ? "text-[26px]" : "text-[19px]"} ${light ? "vj-foil" : ""}`} style={light ? undefined : { color: "var(--ink)" }}>
          VisaJet
        </span>
        <span className={`f-mono ml-2 uppercase tracking-[0.2em] ${big ? "text-[11px]" : "text-[9.5px]"}`} style={{ color: light ? "var(--gold-soft)" : "var(--ink-3)" }}>
          by Billoo
        </span>
      </span>
    </span>
  );
}

/** Mono overline with a short rule — "§ 02 · DESTINATIONS" */
export function Overline({ n, children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div className="f-mono flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]" style={{ color: light ? "var(--gold-soft)" : "var(--ink-3)" }}>
      {n && <span>§ {n}</span>}
      <span className="w-8 h-px" style={{ background: light ? "var(--gold)" : "var(--rule)" }} />
      <span>{children}</span>
    </div>
  );
}

// ─── "What's in your passport" — remembered across pages on this device ───
const KEY = "vj_holdings";
const EVT = "vj-holdings";

export function useHoldings(): [Holding[], (h: Holding[]) => void] {
  const [held, setHeld] = useState<Holding[]>([]);
  useEffect(() => {
    const read = () => {
      try {
        const v = JSON.parse(localStorage.getItem(KEY) || "[]");
        setHeld(Array.isArray(v) ? v.filter((x) => x in HOLDINGS) : []);
      } catch {
        setHeld([]);
      }
    };
    read();
    window.addEventListener(EVT, read);
    return () => window.removeEventListener(EVT, read);
  }, []);
  const save = (h: Holding[]) => {
    setHeld(h);
    try {
      localStorage.setItem(KEY, JSON.stringify(h));
      window.dispatchEvent(new Event(EVT));
    } catch {
      // private mode — keep in memory only
    }
  };
  return [held, save];
}

/** Chips for picking held visas / residence permits */
export function HoldingPicker({
  options,
  held,
  onChange,
  dark = false,
}: {
  options: Holding[];
  held: Holding[];
  onChange: (h: Holding[]) => void;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((h) => {
        const on = held.includes(h);
        return (
          <button
            key={h}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? held.filter((x) => x !== h) : [...held, h])}
            className="f-mono inline-flex items-center gap-2 px-3 py-2 text-[12px] cursor-pointer transition-colors"
            style={{
              border: `1.5px ${on ? "solid" : "dashed"} ${on ? (dark ? "var(--gold)" : "var(--ok)") : dark ? "rgba(227,204,148,0.4)" : "var(--rule)"}`,
              background: on ? (dark ? "rgba(201,164,92,0.14)" : "rgba(31,106,80,0.08)") : "transparent",
              color: on ? (dark ? "var(--gold-soft)" : "var(--ok)") : dark ? "rgba(244,239,228,0.75)" : "var(--ink-2)",
              borderRadius: 3,
            }}
          >
            <span className="w-3 h-3 inline-flex items-center justify-center" style={{ border: "1.5px solid currentColor", borderRadius: 1 }}>
              {on && <span className="w-1.5 h-1.5" style={{ background: "currentColor" }} />}
            </span>
            {HOLDINGS[h]}
          </button>
        );
      })}
      {held.length > 0 && (
        <button type="button" onClick={() => onChange([])} className="f-mono text-[11px] underline bg-transparent border-none cursor-pointer px-2" style={{ color: dark ? "rgba(244,239,228,0.55)" : "var(--ink-3)" }}>
          clear
        </button>
      )}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ol className="list-none p-0 m-0 border-t-2" style={{ borderColor: "var(--ink)" }}>
      {items.map((f, i) => (
        <li key={f.q} className="border-b" style={{ borderColor: "var(--rule)" }}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="w-full grid grid-cols-[44px_1fr_20px] items-baseline gap-3 py-5 text-left bg-transparent border-none cursor-pointer"
          >
            <span className="f-mono text-[12px]" style={{ color: "var(--ink-3)" }}>Q.{String(i + 1).padStart(2, "0")}</span>
            <span className="f-serif text-[18px] font-medium" style={{ color: "var(--ink)" }}>{f.q}</span>
            <span className="f-mono text-[16px]" style={{ color: "var(--ink-3)" }}>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && (
            <p className="pl-[56px] pr-8 pb-6 -mt-1 text-[15px] leading-relaxed m-0" style={{ color: "var(--ink-2)" }}>
              {f.a}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Dotted-leader line: label ........ value */
export function Leader({ label, value, strong = false }: { label: React.ReactNode; value: React.ReactNode; strong?: boolean }) {
  return (
    <div className={`flex items-end gap-2 py-1.5 ${strong ? "text-[15px]" : "text-[13.5px]"}`}>
      <span style={{ color: strong ? "var(--ink)" : "var(--ink-2)", fontWeight: strong ? 600 : 400 }}>{label}</span>
      <span className="vj-leader" />
      <span className="f-mono text-right" style={{ color: "var(--ink)", fontWeight: strong ? 600 : 500 }}>{value}</span>
    </div>
  );
}
