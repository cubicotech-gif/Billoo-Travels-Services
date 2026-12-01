"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { REGIONS, fromUsd, pkr, routeOpen, usd, type Holding, type Rates, type VisaCountry } from "@/lib/visa";
import { Flag, KindStamp, Rubber, useHoldings } from "@/components/visa/VisaParts";

const TABS = ["Popular", "All", ...REGIONS] as const;

/** Non-standard routes this traveller already qualifies for (e.g. Turkey eVisa with a UK visa). */
export function easierRoutes(c: VisaCountry, held: Holding[]) {
  if (!held.length) return [];
  return c.routes.filter((r) => !r.main && r.requiresAny.length > 0 && routeOpen(r, held));
}

export function DestinationCard({ c, rates, held = [] }: { c: VisaCountry; rates: Rates; held?: Holding[] }) {
  const from = fromUsd(c, rates);
  const easier = easierRoutes(c, held);
  return (
    <Link href={`/visa/${c.slug}`} className="vj-stamp-tile block no-underline relative">
      <div className="vj-stamp-inner flex flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <Flag code={c.flag} name={c.name} size={40} />
          <span className="f-mono text-[10px] uppercase tracking-[0.16em] text-right leading-tight" style={{ color: "var(--ink-3)" }}>
            {c.region}
          </span>
        </div>
        <div className="f-serif text-[21px] leading-[1.1] mt-4 mb-2 font-medium" style={{ color: "var(--ink)" }}>
          {c.name}
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <KindStamp kind={c.kind} tilt={-2} />
          {c.processing && (
            <span className="f-mono text-[10.5px]" style={{ color: "var(--ink-3)" }}>
              ◷ {c.processing}
            </span>
          )}
        </div>
        <div className="mt-auto pt-3 border-t border-dashed vj-rule flex items-end justify-between gap-2">
          <div>
            <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>
              {from !== null ? "All-in from" : "Price"}
            </div>
            <div className="f-mono text-[19px] font-semibold leading-tight" style={{ color: "var(--ink)" }}>
              {from !== null ? usd(from) : "On quote"}
            </div>
            {from !== null && rates.PKR && (
              <div className="f-mono text-[10.5px]" style={{ color: "var(--ink-3)" }}>≈ {pkr(from * rates.PKR)}</div>
            )}
          </div>
          <span className="f-mono text-[18px]" style={{ color: "var(--ink)" }}>→</span>
        </div>
      </div>
      {easier.length > 0 && (
        <span className="absolute top-12 right-3">
          <Rubber tone="ok" tilt={-8} thump className="text-[9.5px] bg-[#fbf8f1]">
            {easier[0].kind === "Visa-free" ? "Visa-free for you" : `${easier[0].kind} for you`}
          </Rubber>
        </span>
      )}
    </Link>
  );
}

export default function VisaDestinations({ countries, rates }: { countries: VisaCountry[]; rates: Rates }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Popular");
  const [q, setQ] = useState("");
  const [held] = useHoldings();

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (query) return countries.filter((c) => c.name.toLowerCase().includes(query));
    if (tab === "Popular") return countries.filter((c) => c.popular);
    if (tab === "All") return countries;
    return countries.filter((c) => c.region === tab);
  }, [countries, tab, q]);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end gap-3">
        <div role="tablist" className="flex gap-1 overflow-x-auto flex-1 -mb-px">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t && !q}
              onClick={() => {
                setTab(t);
                setQ("");
              }}
              className="vj-tab"
            >
              {t}
            </button>
          ))}
        </div>
        <label className="f-mono flex items-center gap-2 text-[12px] pb-2 lg:w-[260px]" style={{ color: "var(--ink-3)" }}>
          <span className="uppercase tracking-[0.15em]">Find</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`${countries.length} countries…`}
            aria-label="Search countries"
            className="vj-field text-[14px] py-1"
          />
        </label>
      </div>

      <div className="border p-4 sm:p-6" style={{ background: "var(--paper-3)", borderColor: "var(--rule)" }}>
        {shown.length ? (
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {shown.map((c) => (
              <DestinationCard key={c.slug} c={c} rates={rates} held={held} />
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-[14px] m-0" style={{ color: "var(--ink-2)" }}>
            No match. We handle more countries than we list — message us on WhatsApp.
          </p>
        )}
      </div>
    </div>
  );
}
