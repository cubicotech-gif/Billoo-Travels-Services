"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { NATIONALITIES, type VisaCountry } from "@/lib/visa";
import { SearchIcon } from "@/components/ui/Icons";
import { Flag } from "@/components/visa/VisaParts";

/** The hero widget: "Your passport" + "Where to?" → country page. */
export default function VisaSearch({ countries }: { countries: VisaCountry[] }) {
  const router = useRouter();
  const [passport, setPassport] = useState("Pakistan");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<VisaCountry | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [error, setError] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? countries.filter((c) => c.name.toLowerCase().includes(q)) : countries.filter((c) => c.popular);
    return list.slice(0, 8);
  }, [query, countries]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function choose(c: VisaCountry) {
    setPicked(c);
    setQuery(c.name);
    setOpen(false);
    setError("");
  }

  function go(e: React.FormEvent) {
    e.preventDefault();
    const target = picked ?? matches[0];
    if (!target || !query.trim()) {
      setError("Choose where you're travelling to.");
      setOpen(true);
      return;
    }
    const qs = passport !== "Pakistan" ? `?passport=${encodeURIComponent(passport)}` : "";
    router.push(`/visa/${target.slug}${qs}`);
  }

  return (
    <form
      onSubmit={go}
      className="bg-white rounded-2xl p-3 sm:p-3.5 shadow-[0_24px_60px_rgba(11,22,40,0.35)] grid grid-cols-1 md:grid-cols-[1fr_1.4fr_auto] gap-2.5 text-left"
    >
      <label className="block rounded-xl bg-surface-alt px-4 py-2.5">
        <span className="block font-mono text-[10px] tracking-[1.5px] uppercase text-slate-400">Your passport</span>
        <select
          value={passport}
          onChange={(e) => setPassport(e.target.value)}
          className="w-full bg-transparent border-none outline-none font-heading text-[15px] font-semibold text-midnight cursor-pointer -ml-0.5"
        >
          {NATIONALITIES.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>

      <div ref={boxRef} className="relative rounded-xl bg-surface-alt px-4 py-2.5">
        <label htmlFor="visa-dest" className="block font-mono text-[10px] tracking-[1.5px] uppercase text-slate-400">
          Where to?
        </label>
        <div className="flex items-center gap-2">
          {picked && <Flag code={picked.flag} name={picked.name} size={22} />}
          <input
            id="visa-dest"
            value={query}
            autoComplete="off"
            placeholder="Search a country, e.g. UK, Dubai, China"
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(null);
              setOpen(true);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, matches.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && open && matches[active]) {
                e.preventDefault();
                choose(matches[active]);
              }
            }}
            role="combobox"
            aria-expanded={open}
            aria-controls="visa-dest-list"
            className="w-full bg-transparent border-none outline-none font-heading text-[15px] font-semibold text-midnight placeholder:text-slate-400 placeholder:font-normal"
          />
        </div>

        {open && (
          <ul
            id="visa-dest-list"
            role="listbox"
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white rounded-xl shadow-[0_16px_40px_rgba(11,22,40,0.18)] border border-slate-100 py-1.5 max-h-[320px] overflow-auto"
          >
            {!query.trim() && (
              <li className="px-4 pt-1.5 pb-1 font-mono text-[10px] tracking-[1.5px] uppercase text-slate-400">Popular</li>
            )}
            {matches.length === 0 ? (
              <li className="px-4 py-3 text-[13px] text-slate-500">
                Not listed yet — WhatsApp us and we&apos;ll check it for you.
              </li>
            ) : (
              matches.map((c, i) => (
                <li
                  key={c.slug}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    choose(c);
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer ${i === active ? "bg-accent-pale" : ""}`}
                >
                  <Flag code={c.flag} name={c.name} size={24} />
                  <span className="font-heading text-[14px] font-medium text-midnight">{c.name}</span>
                  <span className="ml-auto text-[11px] text-slate-400">{c.kind}</span>
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white font-heading text-[15px] font-semibold px-7 py-4 md:py-0 border-none cursor-pointer shadow-[0_8px_24px_rgba(77,163,232,0.4)] hover:-translate-y-px transition-transform"
      >
        <SearchIcon size={17} /> Check visa
      </button>

      {error && <p className="md:col-span-3 text-[13px] text-red-500 px-1">{error}</p>}
    </form>
  );
}
