"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { NATIONALITIES, type VisaCountry } from "@/lib/visa";
import { Flag } from "@/components/visa/VisaParts";

/** Hero widget, laid out like the data page of a passport. */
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
    const target = picked ?? (query.trim() ? matches[0] : undefined);
    if (!target) {
      setError("Choose where you're travelling to.");
      setOpen(true);
      return;
    }
    const qs = passport !== "Pakistan" ? `?passport=${encodeURIComponent(passport)}` : "";
    router.push(`/visa/${target.slug}${qs}`);
  }

  const label = "f-mono block text-[10px] uppercase tracking-[0.18em]";

  return (
    <form onSubmit={go} className="relative vj-paper text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]" style={{ borderRadius: 6 }}>
      {/* page header strip */}
      <div className="flex items-center justify-between px-5 sm:px-7 pt-5 pb-3 border-b vj-rule">
        <span className="f-mono text-[10.5px] uppercase tracking-[0.2em]" style={{ color: "var(--ink-3)" }}>
          Visa application · Form VJ-1
        </span>
        <span className="f-mono text-[10.5px] uppercase tracking-[0.2em]" style={{ color: "var(--ink-3)" }}>
          No. {String(countries.length).padStart(3, "0")}
        </span>
      </div>

      <div className="px-5 sm:px-7 pt-5 pb-6 grid gap-6">
        <label className="block">
          <span className={label} style={{ color: "var(--ink-3)" }}>01 · Nationality / Passport</span>
          <select value={passport} onChange={(e) => setPassport(e.target.value)} className="vj-field f-serif text-[20px] cursor-pointer">
            {NATIONALITIES.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>

        <div ref={boxRef} className="relative">
          <label htmlFor="visa-dest" className={label} style={{ color: "var(--ink-3)" }}>
            02 · Destination
          </label>
          <div className="flex items-center gap-3">
            {picked && <Flag code={picked.flag} name={picked.name} size={26} />}
            <input
              id="visa-dest"
              value={query}
              autoComplete="off"
              placeholder="Where to? — UK, Dubai, China…"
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
              className="vj-field f-serif text-[20px] placeholder:text-[var(--ink-3)] placeholder:text-[17px]"
            />
          </div>

          {open && (
            <ul
              id="visa-dest-list"
              role="listbox"
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 py-1 max-h-[300px] overflow-auto list-none m-0"
              style={{ background: "#fbf8f1", border: "1px solid var(--ink)", boxShadow: "6px 6px 0 rgba(23,34,58,0.12)" }}
            >
              {!query.trim() && (
                <li className="f-mono px-4 pt-2 pb-1 text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>
                  Popular
                </li>
              )}
              {matches.length === 0 ? (
                <li className="px-4 py-3 text-[13px]" style={{ color: "var(--ink-2)" }}>
                  Not listed yet — WhatsApp us and we&apos;ll check it.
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
                    className="flex items-center gap-3 px-4 py-2.5 cursor-pointer"
                    style={{ background: i === active ? "var(--paper-2)" : "transparent" }}
                  >
                    <Flag code={c.flag} name={c.name} size={22} />
                    <span className="text-[14.5px]" style={{ color: "var(--ink)" }}>{c.name}</span>
                    <span className="f-mono ml-auto text-[10.5px] uppercase tracking-wider" style={{ color: "var(--ink-3)" }}>{c.kind}</span>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        {error && <p className="text-[13px] -mt-3 m-0" style={{ color: "var(--no)" }}>{error}</p>}

        <button
          type="submit"
          className="f-mono group w-full flex items-center justify-between px-5 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] border-none cursor-pointer transition-colors"
          style={{ background: "var(--ink)", color: "var(--paper)", borderRadius: 3 }}
        >
          Check my visa
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>

      {/* machine-readable zone */}
      <div className="px-5 sm:px-7 py-3 border-t vj-rule" style={{ background: "var(--paper-2)", borderRadius: "0 0 6px 6px" }}>
        <div className="vj-mrz text-[11px] sm:text-[12.5px]" style={{ color: "var(--ink-2)" }}>
          V&lt;PAKVISAJET&lt;&lt;BY&lt;BILLOO&lt;TRAVELS&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
        </div>
        <div className="vj-mrz text-[11px] sm:text-[12.5px]" style={{ color: "var(--ink-2)" }}>
          1969KHI&lt;&lt;AGENT1251&lt;&lt;{String(countries.length).padStart(3, "0")}DEST&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
        </div>
      </div>
    </form>
  );
}
