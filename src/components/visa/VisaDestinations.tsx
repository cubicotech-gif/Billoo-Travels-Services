"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { REGIONS, easierRoutesFor, fromUsd, pkr, usd, type Holding, type Rates, type VisaCountry } from "@/lib/visa";
import { ArrowIcon, ClockIcon } from "@/components/ui/Icons";
import { Flag, KindBadge, useHoldings } from "@/components/visa/VisaParts";

const TABS = ["Popular", "All", ...REGIONS] as const;

/** Non-standard routes this traveller already qualifies for (e.g. Turkey eVisa with a UK visa). */
export function easierRoutes(c: VisaCountry, held: Holding[]) {
  return easierRoutesFor(c.routes, held);
}

export function DestinationCard({ c, rates, held = [] }: { c: VisaCountry; rates: Rates; held?: Holding[] }) {
  const from = fromUsd(c, rates);
  const easier = easierRoutes(c, held);
  return (
    <Link
      href={`/visa/${c.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 p-5 no-underline transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_32px_rgba(11,22,40,0.08)]"
    >
      <div className="flex items-center gap-3 mb-4">
        <Flag code={c.flag} name={c.name} size={34} />
        <div className="min-w-0">
          <div className="font-heading text-[15px] font-semibold text-midnight truncate">{c.name}</div>
          <div className="text-[11px] text-slate-400">{c.region}</div>
        </div>
      </div>
      {easier.length > 0 && (
        <div className="-mt-1 mb-3 inline-flex items-center gap-1.5 self-start rounded-md bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-semibold text-emerald-700">
          ✓ {easier[0].kind === "Visa-free" ? "Visa-free for you" : `${easier[0].kind} available for you`}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <KindBadge kind={c.kind} />
        {c.processing && (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <ClockIcon size={12} /> {c.processing}
          </span>
        )}
      </div>
      <div className="mt-auto flex items-end justify-between pt-3 border-t border-slate-100">
        <div>
          <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-slate-400">{from !== null ? "All-in from" : "Price"}</div>
          <div className="font-heading text-[15px] font-bold text-midnight">{from !== null ? usd(from) : "On quote"}</div>
          {from !== null && rates.PKR && <div className="text-[11px] text-slate-400">≈ {pkr(from * rates.PKR)}</div>}
        </div>
        <span className="w-8 h-8 rounded-full bg-accent-pale text-accent flex items-center justify-center transition-colors group-hover:bg-accent group-hover:text-white">
          <ArrowIcon size={14} />
        </span>
      </div>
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
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-7">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 flex-1">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setQ("");
              }}
              className={`shrink-0 px-4 py-2 rounded-full font-heading text-[13px] font-medium border cursor-pointer transition-colors ${
                tab === t && !q
                  ? "bg-midnight text-white border-midnight"
                  : "bg-white text-slate-500 border-slate-200 hover:border-accent hover:text-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${countries.length} countries…`}
          aria-label="Search countries"
          className="w-full lg:w-[240px] px-4 py-2.5 rounded-full border border-slate-200 bg-white text-[14px] outline-none focus:border-accent"
        />
      </div>

      {shown.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {shown.map((c) => (
            <DestinationCard key={c.slug} c={c} rates={rates} held={held} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-slate-500 text-[14px]">
          No match. We handle many more countries than we list — message us on WhatsApp.
        </p>
      )}
    </div>
  );
}
