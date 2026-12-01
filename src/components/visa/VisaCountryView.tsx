"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import InnerLayout from "@/components/InnerLayout";
import VisaApplyForm from "@/components/visa/VisaApplyForm";
import DocChecklist from "@/components/visa/DocChecklist";
import { DestinationCard } from "@/components/visa/VisaDestinations";
import { FaqList, Flag, HoldingPicker, KindStamp, Leader, Overline, Rubber, VisaJetMark, useHoldings } from "@/components/visa/VisaParts";
import { CONTACT } from "@/lib/data";
import {
  checklistFor,
  HOLDINGS,
  KIND_INFO,
  money,
  NATIONALITIES,
  pkr,
  routeOpen,
  routeTotalUsd,
  toUsd,
  usd,
  VISA_FAQ,
  type Holding,
  type Rates,
  type VisaCountry,
  type VisaFee,
  type VisaRoute,
} from "@/lib/visa";

interface Props {
  country: VisaCountry;
  related: VisaCountry[];
  rates: Rates;
}

const MAIN_FALLBACK = (c: VisaCountry): VisaRoute => ({
  id: "standard",
  name: KIND_INFO[c.kind].label,
  main: true,
  kind: c.kind,
  summary: KIND_INFO[c.kind].short,
  requiresAny: [],
  conditions: [],
  fee: null,
});

function feeText(fee: VisaFee | null | undefined) {
  if (!fee) return "On quote";
  return fee.amount === 0 ? "Free" : money(fee.amount, fee.currency);
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHead({ n, title, sub }: { n: string; title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <div className="flex items-baseline gap-4">
        <span className="f-mono text-[13px]" style={{ color: "var(--ink-3)" }}>§{n}</span>
        <h2 className="f-serif text-[28px] sm:text-[32px] font-normal tracking-[-0.01em] m-0 leading-tight">{title}</h2>
      </div>
      {sub && <p className="text-[14px] mt-2 mb-0 sm:pl-10" style={{ color: "var(--ink-2)" }}>{sub}</p>}
    </div>
  );
}

export default function VisaCountryView({ country: c, related, rates }: Props) {
  // "?passport=…" from the search widget
  const [passport, setPassport] = useState("Pakistan");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("passport");
    if (p && NATIONALITIES.includes(p)) setPassport(p);
  }, []);

  const routes = useMemo(() => {
    const r = c.routes.length ? [...c.routes] : [MAIN_FALLBACK(c)];
    if (!r.some((x) => x.main)) r.unshift(MAIN_FALLBACK(c));
    return r.sort((a, b) => Number(!!b.main) - Number(!!a.main));
  }, [c]);
  const holdingOptions = useMemo(
    () => (Object.keys(HOLDINGS) as Holding[]).filter((h) => routes.some((r) => r.requiresAny.includes(h))),
    [routes]
  );

  const [held, setHeld] = useHoldings();
  const [routeId, setRouteId] = useState(routes[0].id);
  const route = routes.find((r) => r.id === routeId) ?? routes[0];
  const [typeName, setTypeName] = useState(c.types[0]?.name ?? "Tourist visa");
  const [speed, setSpeed] = useState<"standard" | "urgent">("standard");
  const type = c.types.find((t) => t.name === typeName) ?? c.types[0];

  // if a chosen conditional route stops being available (user un-ticks), fall back to the main one
  useEffect(() => {
    if (!routeOpen(route, held)) setRouteId(routes[0].id);
  }, [held, route, routes]);

  const isMain = !!route.main;
  const visaFree = route.kind === "Visa-free";
  const govFee: VisaFee | null = isMain ? type?.fee ?? null : route.fee;
  const govUsd = govFee ? toUsd(govFee, rates) : null;
  const total = routeTotalUsd(c, route, type, rates, speed === "urgent");
  const feeNote = isMain ? type?.feeNote : route.feeNote;
  const groups = checklistFor(c, route, typeName);
  const eligibleExtras = routes.filter((r) => !r.main && r.requiresAny.length > 0 && routeOpen(r, held));
  const forWho = passport === "Pakistan" ? "Pakistani passport holders" : `${passport} passport holders`;
  const applyLabel = isMain ? typeName : route.name;
  const waText = encodeURIComponent(`Hi VisaJet by Billoo, I'd like help with a ${c.name} visa (${applyLabel}).`);

  const lowestFee = (c.types.some((t) => !/transit/i.test(t.name)) ? c.types.filter((t) => !/transit/i.test(t.name)) : c.types).map((t) => t.fee).filter((f): f is VisaFee => !!f).sort((a, b) => (toUsd(a, rates) ?? 0) - (toUsd(b, rates) ?? 0))[0];
  const firstStay = c.types.find((t) => t.stay && t.stay.length < 34)?.stay;

  const faq = [
    {
      q: `Do Pakistanis need a visa for ${c.name}?`,
      a:
        routes.length > 1
          ? `The standard route is ${KIND_INFO[c.kind].label.toLowerCase() === "on arrival" ? "a visa on arrival" : `an ${KIND_INFO[c.kind].label.toLowerCase()}`}. ${routes
              .filter((r) => !r.main)
              .map((r) => `${r.name}: ${r.summary}`)
              .join(" ")} Our team confirms the current rules before filing.`
          : `Yes — ${KIND_INFO[c.kind].short} Our team confirms the current rules before filing.`,
    },
    {
      q: `How long does it take?`,
      a: `${c.processingNote || `Typically ${c.processing}.`} Apply early — ideally 4–6 weeks before travel for embassy visas.`,
    },
    ...VISA_FAQ.slice(1, 4),
  ];

  return (
    <InnerLayout>
      {/* ══════════ COVER ══════════ */}
      <section className="vj-cover relative overflow-hidden">
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 md:px-9 pt-28 sm:pt-32 pb-10 sm:pb-14">
          <nav className="f-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] mb-8" aria-label="Breadcrumb" style={{ color: "rgba(227,204,148,0.6)" }}>
            <Link href="/visa" className="no-underline" style={{ color: "var(--gold-soft)" }}>VisaJet</Link>
            <span>/</span>
            <span>{c.region}</span>
            <span>/</span>
            <span style={{ color: "#f4efe4" }}>{c.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-10 items-end">
            <div className="p-2 inline-block" style={{ background: "#f4efe4", transform: "rotate(-2deg)", boxShadow: "0 18px 30px -14px rgba(0,0,0,.6)" }}>
              <Flag code={c.flag} name={c.name} size={132} />
            </div>
            <div>
              <h1 className="f-serif text-[44px] sm:text-[64px] leading-[0.98] tracking-[-0.02em] m-0 font-normal" style={{ color: "#f4efe4" }}>
                {c.name} <em className="vj-foil">visa</em>
              </h1>
              <p className="text-[15px] mt-3 mb-0" style={{ color: "rgba(244,239,228,0.65)" }}>
                For {forWho} — every option, the official fees and the exact documents.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px mt-10" style={{ background: "rgba(201,164,92,0.25)" }}>
            {[
              ["Standard route", KIND_INFO[c.kind].label],
              ["Processing", c.processing || "On request"],
              ["Govt. fee from", feeText(lowestFee ?? null)],
              ["Stay", firstStay || "As granted"],
            ].map(([k, v]) => (
              <div key={k} className="px-4 py-3.5" style={{ background: "var(--cover)" }}>
                <dt className="f-mono text-[9.5px] uppercase tracking-[0.2em]" style={{ color: "rgba(227,204,148,0.6)" }}>{k}</dt>
                <dd className="f-serif text-[19px] m-0 mt-0.5" style={{ color: "#f4efe4" }}>{v}</dd>
              </div>
            ))}
          </dl>
          {routes.length > 1 && (
            <p className="f-mono text-[12px] mt-4 mb-0" style={{ color: "var(--gold-soft)" }}>
              ✦ {routes.length - 1} other {routes.length - 1 === 1 ? "way" : "ways"} in for travellers who already hold certain visas — see §1.
            </p>
          )}
        </div>
      </section>

      {/* ══════════ BODY ══════════ */}
      <section className="vj-paper px-4 sm:px-6 md:px-9 py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_370px] gap-10 xl:gap-14 items-start">
          <div className="min-w-0 space-y-14">
            {/* §1 — ways in */}
            <div>
              <SectionHead
                n="1"
                title="Your way in"
                sub={holdingOptions.length ? "Tick anything already in your passport — some routes are faster and cheaper if you qualify." : undefined}
              />
              {holdingOptions.length > 0 && (
                <div className="sm:pl-10 mb-6">
                  <HoldingPicker options={holdingOptions} held={held} onChange={setHeld} />
                </div>
              )}
              <div className="space-y-3 sm:pl-10">
                {routes.map((r) => {
                  const open = routeOpen(r, held);
                  const on = r.id === route.id;
                  return (
                    <div
                      key={r.id}
                      className="relative transition-colors"
                      style={{
                        background: on ? "#fffdf7" : "#fbf8f1",
                        border: on ? "1.5px solid var(--ink)" : "1px solid var(--rule)",
                        opacity: open ? 1 : 0.72,
                      }}
                    >
                      <button
                        type="button"
                        disabled={!open}
                        onClick={() => setRouteId(r.id)}
                        aria-pressed={on}
                        className="w-full text-left bg-transparent border-none p-5 pr-5 sm:pr-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <span className="vj-check" style={{ borderRadius: "50%" }}>
                            {on && <span className="w-2 h-2 rounded-full" style={{ background: "var(--ink)" }} />}
                          </span>
                          <KindStamp kind={r.kind} tilt={0} />
                          {r.main && <span className="f-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--ink-3)" }}>Standard</span>}
                        </div>
                        <div className="f-serif text-[21px] leading-snug" style={{ color: "var(--ink)" }}>{r.name}</div>
                        <p className="text-[14px] leading-relaxed mt-1 mb-0" style={{ color: "var(--ink-2)" }}>{r.summary}</p>
                        {!r.main && (
                          <div className="f-mono flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] mt-3" style={{ color: "var(--ink-2)" }}>
                            <span>Fee: {r.kind === "Visa-free" ? "none" : feeText(r.fee)}</span>
                            {r.stay && <span>Stay: {r.stay}</span>}
                            {r.processing && <span>Time: {r.processing}</span>}
                          </div>
                        )}
                        {r.howToApply && on && (
                          <p className="text-[13px] mt-3 mb-0 pl-3 border-l-2" style={{ color: "var(--ink-2)", borderColor: "var(--gold)" }}>
                            <strong style={{ color: "var(--ink)" }}>How to apply:</strong> {r.howToApply}
                          </p>
                        )}
                      </button>
                      {r.conditions.length > 0 && (
                        <details key={`${r.id}-${on}`} open={on} className="px-5 pb-4 -mt-2 group">
                          <summary className="f-mono text-[11px] uppercase tracking-[0.14em] cursor-pointer list-none inline-flex items-center gap-2" style={{ color: "var(--ink-3)" }}>
                            <span className="transition-transform group-open:rotate-90">▸</span> {r.conditions.length} condition{r.conditions.length > 1 ? "s" : ""}
                          </summary>
                          <ul className="list-none p-0 mt-2 mb-0 space-y-1">
                            {r.conditions.map((x) => (
                              <li key={x} className="text-[13px] leading-snug flex gap-2" style={{ color: "var(--ink-2)" }}>
                                <span className="f-mono" style={{ color: "var(--ink-3)" }}>—</span>
                                {x}
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                      <span className="sm:absolute sm:top-5 sm:right-5 block px-5 pb-4 sm:p-0">
                        {r.main || r.requiresAny.length === 0 ? (
                          <Rubber tone="ink" tilt={4} className="text-[10.5px]">Open to all</Rubber>
                        ) : open ? (
                          <Rubber key={held.join()} tone="ok" tilt={-7} thump className="text-[12px]">Eligible</Rubber>
                        ) : (
                          <span className="f-mono text-[10.5px] uppercase tracking-[0.12em] leading-relaxed block sm:max-w-[130px] sm:text-right" style={{ color: "var(--ink-3)" }}>
                            Needs: {r.requiresAny.map((h) => HOLDINGS[h]).join(" / ")}
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
              {eligibleExtras.length > 0 && route.main && (
                <p className="f-mono text-[12px] mt-4 sm:pl-10 m-0" style={{ color: "var(--ok)" }}>
                  ✓ You qualify for the {eligibleExtras.map((r) => r.name).join(" and ")} — select it above to see its price and checklist.
                </p>
              )}
            </div>

            {/* §2 — visa type (standard route only) */}
            {isMain && (
              <div>
                <SectionHead n="2" title="Choose your visa" sub="Official government fee per traveller. Our service fee is added once, the same for every type." />
                <div className="sm:pl-10 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[560px]">
                    <thead>
                      <tr className="f-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--ink-3)" }}>
                        <th className="font-normal py-2 pr-3 w-8" />
                        <th className="font-normal py-2 pr-3">Visa</th>
                        <th className="font-normal py-2 pr-3">Stay · entries</th>
                        <th className="font-normal py-2 pr-3 text-right">Govt. fee</th>
                        <th className="font-normal py-2 text-right">All-in</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.types.map((t) => {
                        const on = t.name === typeName;
                        const all = routeTotalUsd(c, route, t, rates);
                        return (
                          <tr
                            key={t.name}
                            onClick={() => setTypeName(t.name)}
                            className="cursor-pointer border-t vj-rule align-top"
                            style={{ background: on ? "#fffdf7" : "transparent", boxShadow: on ? "inset 3px 0 0 var(--ink)" : "none" }}
                          >
                            <td className="py-4 pl-3 pr-3">
                              <span className="vj-check" style={{ borderRadius: "50%" }}>
                                {on && <span className="w-2 h-2 rounded-full" style={{ background: "var(--ink)" }} />}
                              </span>
                            </td>
                            <td className="py-4 pr-3">
                              <button type="button" onClick={() => setTypeName(t.name)} className="text-left bg-transparent border-none p-0 cursor-pointer" aria-pressed={on}>
                                <span className="block text-[15px] font-semibold leading-snug" style={{ color: "var(--ink)" }}>{t.name}</span>
                                <span className="block text-[13px] leading-snug mt-0.5" style={{ color: "var(--ink-2)" }}>{t.purpose}</span>
                                {t.validity && <span className="f-mono block text-[11px] mt-1" style={{ color: "var(--ink-3)" }}>Valid: {t.validity}</span>}
                              </button>
                            </td>
                            <td className="f-mono py-4 pr-3 text-[11.5px] leading-relaxed max-w-[180px]" style={{ color: "var(--ink-2)" }}>
                              {[t.stay, t.entries].filter(Boolean).join(" · ") || "—"}
                            </td>
                            <td className="f-mono py-4 pr-3 text-right text-[13.5px] whitespace-nowrap" style={{ color: "var(--ink)" }}>{feeText(t.fee)}</td>
                            <td className="f-mono py-4 text-right text-[14px] font-semibold whitespace-nowrap pr-2" style={{ color: "var(--ink)" }}>{all !== null ? usd(all) : "Quote"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* §3 — speed */}
            {!visaFree && (
              <div>
                <SectionHead n={isMain ? "3" : "2"} title="Processing speed" />
                <div className="sm:pl-10 grid sm:grid-cols-2 gap-3">
                  {[
                    { id: "standard" as const, name: "Standard", text: c.processing ? `Typically ${c.processing}` : "Normal queue", extra: "Included" },
                    ...(c.urgent
                      ? [{ id: "urgent" as const, name: "Urgent", text: "Same-day checking & filing, earliest appointment we can get", extra: c.urgentFeeUsd !== null ? `+ ${usd(c.urgentFeeUsd)}` : "Quoted" }]
                      : []),
                  ].map((s) => {
                    const on = speed === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSpeed(s.id)}
                        aria-pressed={on}
                        className="text-left p-4 cursor-pointer"
                        style={{ background: on ? "#fffdf7" : "#fbf8f1", border: on ? "1.5px solid var(--ink)" : "1px solid var(--rule)" }}
                      >
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="f-serif text-[19px]" style={{ color: "var(--ink)" }}>{s.name}</span>
                          <span className="f-mono text-[11.5px]" style={{ color: "var(--ink-2)" }}>{s.extra}</span>
                        </span>
                        <span className="block text-[13px] mt-1" style={{ color: "var(--ink-2)" }}>{s.text}</span>
                      </button>
                    );
                  })}
                </div>
                {c.processingNote && (
                  <p className="text-[13.5px] leading-relaxed sm:pl-10 mt-4 mb-0" style={{ color: "var(--ink-2)" }}>
                    <span className="f-mono text-[10.5px] uppercase tracking-[0.16em] mr-2" style={{ color: "var(--ink-3)" }}>Timing</span>
                    {c.processingNote}
                  </p>
                )}
                <p className="f-mono text-[11px] sm:pl-10 mt-2 mb-0" style={{ color: "var(--ink-3)" }}>
                  Urgent speeds up our side of the work. The embassy&apos;s own decision time stays the same.
                </p>
              </div>
            )}

            {/* §4 — documents */}
            <div>
              <SectionHead
                n={visaFree ? "2" : isMain ? "4" : "3"}
                title="Documents checklist"
                sub={`For ${isMain ? typeName : route.name}. Tick items as you collect them — your progress is saved on this device.`}
              />
              <div className="sm:pl-10">
                <DocChecklist groups={groups} storageKey={`vj_docs_${c.slug}_${route.id}`} />
              </div>
            </div>

            {/* §5 — remarks */}
            {(c.notes.length > 0 || c.sources.length > 0) && (
              <div>
                <SectionHead n={visaFree ? "3" : isMain ? "5" : "4"} title="Remarks" />
                <div className="sm:pl-10">
                  {c.notes.length > 0 && (
                    <ol className="list-none p-0 m-0 mb-6 space-y-3">
                      {c.notes.map((n, i) => (
                        <li key={n} className="grid grid-cols-[34px_1fr] gap-2 text-[14px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                          <span className="f-mono text-[12px] pt-0.5" style={{ color: "var(--amber)" }}>R{i + 1}</span>
                          {n}
                        </li>
                      ))}
                    </ol>
                  )}
                  {c.sources.length > 0 && (
                    <p className="f-mono text-[11px] leading-relaxed m-0" style={{ color: "var(--ink-3)" }}>
                      Checked against official sources{c.checkedOn ? ` · ${c.checkedOn}` : ""}:{" "}
                      {Array.from(new Map(c.sources.map((u) => {
                        try { return [new URL(u).hostname.replace(/^www\./, ""), u] as const; } catch { return [u, u] as const; }
                      })).values()).slice(0, 8).map((u, i) => (
                        <span key={u}>
                          {i > 0 && " · "}
                          <a href={u} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--blue)" }}>
                            {(() => {
                              try {
                                return new URL(u).hostname.replace(/^www\./, "");
                              } catch {
                                return u;
                              }
                            })()}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ══════════ BOARDING PASS ══════════ */}
          <aside className="lg:sticky lg:top-24">
            <div className="vj-ticket shadow-[0_24px_50px_-30px_rgba(23,34,58,0.6)]">
              <div className="flex items-center justify-between px-5 py-3 border-b vj-rule" style={{ background: "var(--ink)" }}>
                <VisaJetMark light />
                <span className="f-mono text-[9.5px] uppercase tracking-[0.2em]" style={{ color: "var(--gold-soft)" }}>Boarding pass</span>
              </div>
              <div className="px-5 pt-4 pb-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div>
                  <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>From</div>
                  <div className="f-mono text-[28px] font-semibold leading-none" style={{ color: "var(--ink)" }}>PAK</div>
                </div>
                <span className="f-mono text-[16px] pb-1" style={{ color: "var(--ink-3)" }}>✈</span>
                <div className="text-right">
                  <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>To</div>
                  <div className="f-mono text-[28px] font-semibold leading-none" style={{ color: "var(--ink)" }}>{c.flag === "eu" ? "EUR" : c.flag.toUpperCase()}</div>
                </div>
              </div>
              <div className="px-5 pb-2 grid grid-cols-2 gap-x-4 gap-y-2">
                {[
                  ["Route", KIND_INFO[route.kind].label],
                  ["Speed", visaFree ? "—" : speed === "urgent" ? "Urgent" : "Standard"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>{k}</div>
                    <div className="text-[13.5px] font-semibold" style={{ color: "var(--ink)" }}>{v}</div>
                  </div>
                ))}
                <div className="col-span-2">
                  <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>Visa</div>
                  <div className="text-[13.5px] font-semibold leading-snug" style={{ color: "var(--ink)" }}>{applyLabel}</div>
                </div>
              </div>

              <div className="px-5 pt-2 pb-4">
                {visaFree ? (
                  <p className="text-[13.5px] leading-relaxed m-0" style={{ color: "var(--ink-2)" }}>
                    No visa to buy on this route — carry the documents in the checklist. We can still book flights and hotels and
                    check your papers before you fly.
                  </p>
                ) : (
                  <>
                    <Leader
                      label="Government fee"
                      value={
                        <>
                          {feeText(govFee)}
                          {govFee && govFee.amount > 0 && govFee.currency !== "USD" && govUsd !== null && (
                            <span className="block text-[10.5px] font-normal" style={{ color: "var(--ink-3)" }}>≈ {usd(govUsd)}</span>
                          )}
                        </>
                      }
                    />
                    <Leader label="VisaJet service fee" value={usd(c.serviceFeeUsd)} />
                    {speed === "urgent" && <Leader label="Urgent handling" value={c.urgentFeeUsd !== null ? usd(c.urgentFeeUsd) : "Quote"} />}
                    {feeNote && (
                      <details className="mt-2 group">
                        <summary className="f-mono text-[11px] uppercase tracking-[0.14em] cursor-pointer list-none flex items-center gap-2" style={{ color: "var(--amber)" }}>
                          <span className="transition-transform group-open:rotate-90">▸</span> Fee details & extra charges
                        </summary>
                        <p className="text-[12.5px] leading-relaxed mt-2 mb-0 pl-4 border-l-2" style={{ color: "var(--ink-2)", borderColor: "var(--amber)" }}>{feeNote}</p>
                      </details>
                    )}
                  </>
                )}
              </div>

              <div className="vj-tear mx-0" />

              <div className="px-5 pt-5 pb-5">
                {!visaFree && (
                  <div className="flex items-end justify-between gap-3 mb-4">
                    <div>
                      <div className="f-mono text-[9.5px] uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>Total / traveller</div>
                      {total !== null && rates.PKR && <div className="f-mono text-[11px]" style={{ color: "var(--ink-3)" }}>≈ {pkr(total * rates.PKR)}</div>}
                    </div>
                    <div className="f-mono text-[30px] font-semibold leading-none" style={{ color: "var(--ink)" }}>{total !== null ? usd(total) : "On quote"}</div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => scrollToId("apply")}
                  className="f-mono w-full flex items-center justify-between px-4 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.18em] border-none cursor-pointer"
                  style={{ background: "var(--ink)", color: "var(--paper)", borderRadius: 3 }}
                >
                  {visaFree ? "Get my papers checked" : "Apply now"} <span>→</span>
                </button>
                <a
                  href={`${CONTACT.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="f-mono mt-2 w-full flex items-center justify-between px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] no-underline"
                  style={{ border: "1.5px solid var(--ink)", color: "var(--ink)", borderRadius: 3 }}
                >
                  Ask on WhatsApp <span>↗</span>
                </a>
                <div className="vj-barcode mt-5" aria-hidden="true" />
                <div className="f-mono text-[9.5px] text-center uppercase tracking-[0.3em] mt-1.5" style={{ color: "var(--ink-3)" }}>
                  Nothing charged until we confirm
                </div>
              </div>
            </div>
            <p className="f-mono text-[10.5px] leading-relaxed mt-3 mb-0" style={{ color: "var(--ink-3)" }}>
              USD/PKR at today&apos;s rate. The government fee is charged at the official rate on the day of filing.
            </p>
          </aside>
        </div>
      </section>

      {/* ══════════ APPLY ══════════ */}
      <section id="apply" className="px-4 sm:px-6 md:px-9 py-16 md:py-20 scroll-mt-20" style={{ background: "var(--paper-2)" }}>
        <div className="max-w-[780px] mx-auto">
          <Overline n="A">Application</Overline>
          <h2 className="f-serif text-[34px] sm:text-[42px] leading-[1.05] tracking-[-0.02em] mt-4 mb-2 font-normal">
            Apply for your <em>{c.name}</em> visa
          </h2>
          <p className="f-mono text-[12px] mb-8 mt-0" style={{ color: "var(--ink-2)" }}>
            {applyLabel} · {visaFree ? "document check" : speed === "urgent" ? "urgent" : "standard"} ·{" "}
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="f-mono bg-transparent border-none p-0 cursor-pointer underline text-[12px]" style={{ color: "var(--blue)" }}>
              change
            </button>
          </p>
          <div className="p-5 sm:p-9" style={{ background: "#fbf8f1", border: "1px solid var(--rule)" }}>
            <VisaApplyForm
              key={`${passport}-${route.id}`}
              country={c}
              visaType={applyLabel}
              routeId={route.id}
              speed={speed}
              passport={passport}
              unitTotal={total}
              pkrRate={rates.PKR ?? null}
              docLabels={groups.flatMap((g) => g.items.map((i) => i.name))}
            />
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="vj-paper py-16 md:py-20 px-4 sm:px-6 md:px-9">
        <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[300px_1fr] gap-10">
          <div>
            <Overline n="Q">Questions</Overline>
            <h2 className="f-serif text-[32px] leading-[1.05] tracking-[-0.02em] mt-4 font-normal">
              {c.name} visa, <em>answered.</em>
            </h2>
          </div>
          <FaqList items={faq} />
        </div>
      </section>

      {/* ══════════ RELATED ══════════ */}
      {related.length > 0 && (
        <section className="py-16 md:py-20 px-4 sm:px-6 md:px-9" style={{ background: "var(--paper-2)" }}>
          <div className="max-w-[1240px] mx-auto">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="f-serif text-[30px] font-normal m-0">Travelling on from {c.name.replace(" (Europe)", "")}?</h2>
              <Link href="/visa#destinations" className="f-mono shrink-0 text-[12px] uppercase tracking-[0.16em] no-underline" style={{ color: "var(--ink)" }}>
                All countries →
              </Link>
            </div>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((r) => (
                <DestinationCard key={r.slug} c={r} rates={rates} held={held} />
              ))}
            </div>
          </div>
        </section>
      )}
    </InnerLayout>
  );
}
