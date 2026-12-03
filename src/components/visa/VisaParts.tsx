"use client";

import { useEffect, useState } from "react";
import { flagUrl, HOLDINGS, KIND_INFO, VISA_BRAND, type Holding, type RouteKind } from "@/lib/visa";
import { ChevronDownIcon } from "@/components/ui/Icons";

export function Flag({ code, name, size = 28 }: { code: string; name: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={flagUrl(code, size > 40 ? 160 : 80)}
      alt={`${name} flag`}
      width={size}
      height={Math.round(size * 0.7)}
      loading="lazy"
      className="rounded-[4px] object-cover shadow-[0_0_0_1px_rgba(15,23,42,0.08)] shrink-0"
      style={{ width: size, height: Math.round(size * 0.7) }}
    />
  );
}

export function KindBadge({ kind }: { kind: RouteKind }) {
  return (
    <span className={`inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-md border ${KIND_INFO[kind].tone}`}>
      {KIND_INFO[kind].label}
    </span>
  );
}

/** "VisaJet by Billoo" wordmark */
export function VisaJetMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-accent-bright to-accent-dark flex items-center justify-center shadow-[0_4px_14px_rgba(77,163,232,0.4)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`font-heading font-bold text-[17px] tracking-tight ${light ? "text-white" : "text-midnight"}`}>
          {VISA_BRAND.name}
        </span>
        <span className={`font-display italic text-[13px] ml-1.5 ${light ? "text-accent-soft" : "text-accent"}`}>{VISA_BRAND.by}</span>
      </span>
    </span>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((f, i) => (
        <div key={f.q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="w-full flex items-center justify-between gap-4 py-5 text-left bg-transparent border-none cursor-pointer"
          >
            <span className="font-heading text-[15px] font-semibold text-midnight">{f.q}</span>
            <span className={`transition-transform ${open === i ? "rotate-180" : ""}`}>
              <ChevronDownIcon />
            </span>
          </button>
          {open === i && <p className="pb-5 -mt-1 text-[14px] leading-relaxed text-slate-500 max-w-[720px]">{f.a}</p>}
        </div>
      ))}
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

/** Chips for picking visas / residence permits the traveller already holds */
export function HoldingPicker({ options, held, onChange, dark = false }: { options: Holding[]; held: Holding[]; onChange: (h: Holding[]) => void; dark?: boolean }) {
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
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-heading text-[13px] font-medium border cursor-pointer transition-colors ${
              on
                ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                : dark
                ? "bg-white/[0.06] border-white/15 text-white/75 hover:bg-white/[0.12]"
                : "bg-white border-slate-200 text-slate-600 hover:border-accent hover:text-accent"
            }`}
          >
            <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${on ? "bg-emerald-500 text-white" : dark ? "border border-white/30" : "border border-slate-300"}`}>
              {on ? "✓" : ""}
            </span>
            {HOLDINGS[h]}
          </button>
        );
      })}
      {held.length > 0 && (
        <button type="button" onClick={() => onChange([])} className={`text-[12px] underline bg-transparent border-none cursor-pointer px-2 ${dark ? "text-white/50" : "text-slate-400"}`}>
          Clear
        </button>
      )}
    </div>
  );
}
