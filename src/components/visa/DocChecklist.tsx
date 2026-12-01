"use client";

import { useEffect, useState } from "react";
import type { DocGroup } from "@/lib/visa";

/** Grouped, tickable document checklist — progress is remembered on this device. */
export default function DocChecklist({ groups, storageKey }: { groups: DocGroup[]; storageKey: string }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(storageKey) || "{}"));
    } catch {
      setDone({});
    }
  }, [storageKey]);

  function toggle(id: string) {
    setDone((d) => {
      const next = { ...d, [id]: !d[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // private mode
      }
      return next;
    });
  }

  const ids = groups.flatMap((g) => g.items.map((it) => `${g.group}::${it.name}`));
  const ready = ids.filter((id) => done[id]).length;
  const pct = ids.length ? Math.round((ready / ids.length) * 100) : 0;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-[6px]" style={{ background: "var(--paper-3)" }}>
          <div className="h-full transition-all" style={{ width: `${pct}%`, background: "var(--ok)" }} />
        </div>
        <span className="f-mono text-[12px] whitespace-nowrap" style={{ color: "var(--ink-2)" }}>
          {ready} / {ids.length} ready
        </span>
      </div>

      <div className="space-y-8">
        {groups.map((g, gi) => (
          <section key={g.group}>
            <h4 className="f-mono flex items-baseline gap-3 text-[11.5px] uppercase tracking-[0.18em] m-0 mb-3 pb-2 border-b-2" style={{ color: "var(--ink)", borderColor: "var(--ink)" }}>
              <span style={{ color: "var(--ink-3)" }}>{String.fromCharCode(65 + gi)}.</span>
              {g.group}
              <span className="ml-auto" style={{ color: "var(--ink-3)" }}>
                {g.items.filter((it) => done[`${g.group}::${it.name}`]).length}/{g.items.length}
              </span>
            </h4>
            <ul className="list-none p-0 m-0">
              {g.items.map((it, ii) => {
                const id = `${g.group}::${it.name}`;
                const on = !!done[id];
                return (
                  <li key={id} className="border-b border-dashed vj-rule">
                    <button
                      type="button"
                      onClick={() => toggle(id)}
                      aria-pressed={on}
                      className="w-full grid grid-cols-[22px_1fr_auto] gap-3 py-3 text-left bg-transparent border-none cursor-pointer"
                    >
                      <span className="vj-check mt-0.5" style={on ? { background: "var(--ok)", borderColor: "var(--ok)" } : undefined}>
                        {on && (
                          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2 6.5 5 9l5-6" fill="none" stroke="#fff" strokeWidth="2" />
                          </svg>
                        )}
                      </span>
                      <span>
                        <span className="block text-[14.5px] leading-snug" style={{ color: "var(--ink)", textDecoration: on ? "line-through" : "none", textDecorationColor: "var(--ink-3)" }}>
                          {it.name}
                        </span>
                        {it.detail && (
                          <span className="block text-[13px] leading-relaxed mt-1" style={{ color: "var(--ink-2)" }}>
                            {it.detail}
                          </span>
                        )}
                      </span>
                      <span className="f-mono text-[10.5px] pt-1" style={{ color: "var(--ink-3)" }}>
                        {String.fromCharCode(65 + gi)}{ii + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
