"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "@/components/ui/Icons";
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
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-[12px] font-semibold text-slate-500 whitespace-nowrap">
          {ready} of {ids.length} ready
        </span>
      </div>

      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.group}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-heading text-[14px] font-semibold text-midnight m-0">{g.group}</h4>
              <span className="text-[11px] text-slate-400">
                {g.items.filter((it) => done[`${g.group}::${it.name}`]).length}/{g.items.length}
              </span>
            </div>
            <ul className="list-none p-0 m-0 space-y-2">
              {g.items.map((it) => {
                const id = `${g.group}::${it.name}`;
                const on = !!done[id];
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => toggle(id)}
                      aria-pressed={on}
                      className={`w-full flex gap-3 text-left rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                        on ? "border-emerald-200 bg-emerald-50/60" : "border-slate-200 bg-white hover:border-accent/40"
                      }`}
                    >
                      <span className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center mt-0.5 ${on ? "bg-emerald-500 border-emerald-500" : "border-slate-300 bg-white"}`}>
                        {on && <CheckIcon size={11} color="#fff" />}
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[14px] leading-snug ${on ? "text-slate-500 line-through" : "text-ink"}`}>{it.name}</span>
                        {it.detail && <span className="block text-[12.5px] leading-relaxed text-slate-500 mt-1">{it.detail}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
