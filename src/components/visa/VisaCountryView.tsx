"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import InnerLayout from "@/components/InnerLayout";
import ScrollReveal from "@/components/ui/ScrollReveal";
import VisaApplyForm from "@/components/visa/VisaApplyForm";
import { DestinationCard } from "@/components/visa/VisaDestinations";
import { FaqList, Flag, KindBadge, VisaJetMark } from "@/components/visa/VisaParts";
import { ArrowIcon, CheckIcon, ClockIcon, ShieldIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { CONTACT } from "@/lib/data";
import { documentsFor, KIND_INFO, money, NATIONALITIES, pkr, toUsd, totalUsd, usd, VISA_FAQ, VISA_STEPS, type Rates, type VisaCountry } from "@/lib/visa";

interface Props {
  country: VisaCountry;
  related: VisaCountry[];
  rates: Rates;
}

function scrollToApply() {
  document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function VisaCountryView({ country: c, related, rates }: Props) {
  // "?passport=…" from the search widget (Pakistan unless chosen otherwise)
  const [passport, setPassport] = useState("Pakistan");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("passport");
    if (p && NATIONALITIES.includes(p)) setPassport(p);
  }, []);
  const [typeName, setTypeName] = useState(c.types[0]?.name ?? "Tourist visa");
  const [speed, setSpeed] = useState<"standard" | "urgent">("standard");
  const type = c.types.find((t) => t.name === typeName) ?? c.types[0];

  const unitTotal = totalUsd(c, type, rates, speed === "urgent");
  const govUsd = type?.fee ? toUsd(type.fee, rates) : null;
  const sourceHosts = Array.from(new Set(c.sources.map((u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } }).filter(Boolean)));
  const docs = documentsFor(c);
  const forWho = passport === "Pakistan" ? "Pakistani passport holders" : `${passport} passport holders`;

  const waText = encodeURIComponent(`Hi VisaJet by Billoo, I'd like help with a ${c.name} ${typeName}.`);

  const faq = [
    {
      q: `Do Pakistani citizens need a visa for ${c.name}?`,
      a: `Yes — Pakistani passport holders need ${c.kind === "On arrival" ? "to meet visa-on-arrival conditions" : `an ${c.kind === "Embassy visa" ? "embassy visa" : c.kind}`} for ${c.name}. ${KIND_INFO[c.kind].short} Rules change, so our team confirms the current requirements before filing.`,
    },
    {
      q: `How long does a ${c.name} visa take?`,
      a: `Typically ${c.processing || "a few working days to a few weeks"} from a complete file. Apply early — ideally 4–6 weeks before travel${c.kind === "Embassy visa" ? ", longer in peak season" : ""}.`,
    },
    ...VISA_FAQ.slice(1, 4),
  ];

  return (
    <InnerLayout>
      {/* ══════════ HERO ══════════ */}
      <section className="relative overflow-hidden bg-midnight">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 85% 0%, rgba(77,163,232,0.22) 0%, transparent 60%), linear-gradient(160deg, #0B1628 0%, #0F1D35 60%, #152545 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 md:px-9 pt-28 sm:pt-32 pb-12 sm:pb-16">
          <nav className="flex items-center gap-2 text-[12px] text-white/40 mb-6" aria-label="Breadcrumb">
            <Link href="/visa" className="text-white/60 no-underline hover:text-white">VisaJet</Link>
            <span>/</span>
            <span className="text-white/80">{c.name}</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-7">
            <Flag code={c.flag} name={c.name} size={84} />
            <div>
              <h1 className="font-heading text-[30px] sm:text-[42px] font-bold text-white leading-tight tracking-tight">
                {c.name} visa <span className="font-display italic font-normal text-accent-soft">online</span>
              </h1>
              <p className="text-white/60 text-[15px] mt-1.5">For {forWho} — checked, filed and followed up by VisaJet experts.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 mt-7">
            {[
              ["Type", c.kind],
              ["Processing", c.processing || "On request"],
              ...(type?.fee ? [["Govt. fee", type.fee.amount === 0 ? "Free" : money(type.fee.amount, type.fee.currency)]] : []),
              ...(type?.stay ? [["Stay", type.stay]] : []),
              ...(type?.validity ? [["Validity", type.validity]] : []),
              ...(type?.entries ? [["Entries", type.entries]] : []),
            ].filter(([, v]) => v.length <= 40).map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5">
                <div className="font-mono text-[9px] tracking-[1.5px] uppercase text-white/40">{k}</div>
                <div className="font-heading text-[14px] font-semibold text-white">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CONFIGURE + PRICE ══════════ */}
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-9 bg-surface">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="space-y-8 min-w-0">
            {/* visa type */}
            <div>
              <h2 className="font-heading text-[20px] font-bold text-midnight mb-4">1. Choose your visa</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {c.types.map((t) => {
                  const on = t.name === typeName;
                  const total = totalUsd(c, t, rates);
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setTypeName(t.name)}
                      aria-pressed={on}
                      className={`text-left rounded-2xl border-2 p-5 cursor-pointer transition-colors ${on ? "border-accent bg-white shadow-[0_8px_24px_rgba(77,163,232,0.15)]" : "border-slate-200 bg-white hover:border-accent/40"}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-heading text-[15px] font-semibold text-midnight">{t.name}</span>
                        <span className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center ${on ? "border-accent bg-accent" : "border-slate-300"}`}>
                          {on && <CheckIcon size={10} color="#fff" />}
                        </span>
                      </div>
                      <p className="text-[13px] text-slate-500 mt-1 mb-2">{t.purpose}</p>
                      {(t.validity || t.stay || t.entries) && (
                        <p className="text-[12px] text-slate-400 mb-3 leading-snug">
                          {[t.validity && `Valid ${t.validity}`, t.stay && `Stay ${t.stay}`, t.entries && `${t.entries} entry`].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[12px] text-slate-500">
                          Govt. {t.fee ? (t.fee.amount === 0 ? "free" : money(t.fee.amount, t.fee.currency)) : "fee on quote"}
                        </span>
                        <span className="font-heading text-[14px] font-bold text-midnight">{total !== null ? usd(total) : "On quote"}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* speed */}
            <div>
              <h2 className="font-heading text-[20px] font-bold text-midnight mb-4">2. Pick processing speed</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: "standard" as const, name: "Standard", text: `Typical ${c.processing || "timeline"}`, extra: "Included" },
                  ...(c.urgent
                    ? [{ id: "urgent" as const, name: "Urgent", text: "Same-day checking & filing, earliest appointment", extra: c.urgentFeeUsd !== null ? `+ ${usd(c.urgentFeeUsd)}` : "Quoted" }]
                    : []),
                ].map((s) => {
                  const on = speed === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSpeed(s.id)}
                      aria-pressed={on}
                      className={`text-left rounded-2xl border-2 p-5 cursor-pointer transition-colors bg-white ${on ? "border-accent shadow-[0_8px_24px_rgba(77,163,232,0.15)]" : "border-slate-200 hover:border-accent/40"}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-[15px] font-semibold text-midnight flex items-center gap-2">
                          {s.id === "urgent" ? "⚡" : <ClockIcon size={14} color="#4DA3E8" />} {s.name}
                        </span>
                        <span className="text-[12px] font-semibold text-accent">{s.extra}</span>
                      </div>
                      <p className="text-[13px] text-slate-500 mt-1 m-0">{s.text}</p>
                    </button>
                  );
                })}
              </div>
              {c.processingNote && <p className="text-[13px] text-slate-500 mt-3 mb-0"><strong className="text-midnight">Typical timing:</strong> {c.processingNote}</p>}
              <p className="text-[12px] text-slate-400 mt-2">Urgent speeds up our side of the work. The embassy&apos;s own decision time stays the same.</p>
            </div>

            {/* documents */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="font-heading text-[20px] font-bold text-midnight m-0">Documents you&apos;ll need</h2>
                <KindBadge kind={c.kind} />
              </div>
              <ul className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                {docs.map((d) => (
                  <li key={d} className="flex gap-2.5 text-[14px] text-ink leading-snug">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-accent-pale flex items-center justify-center mt-0.5">
                      <CheckIcon size={10} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
              {c.notes.length > 0 && (
                <div className="mt-5 rounded-xl bg-amber-50 border border-amber-100 p-4 space-y-1.5">
                  {c.notes.map((n) => (
                    <p key={n} className="text-[13px] text-amber-800 m-0">{n}</p>
                  ))}
                </div>
              )}
              <p className="text-[12px] text-slate-400 mt-4 mb-0">
                Requirements can change and some applicants are asked for more. We give you a personal checklist after reviewing your profile.
              </p>
              {sourceHosts.length > 0 && (
                <p className="text-[12px] text-slate-400 mt-2 mb-0">
                  Fees and rules checked against official sources{c.checkedOn ? ` (${c.checkedOn})` : ""}:{" "}
                  {c.sources.slice(0, 6).map((u, i) => (
                    <span key={u}>
                      {i > 0 && ", "}
                      <a href={u} target="_blank" rel="noopener noreferrer nofollow" className="text-accent-dark underline">
                        {(() => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } })()}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>

            {/* steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {VISA_STEPS.map((s, i) => (
                <div key={s.title} className="rounded-2xl bg-white border border-slate-200 p-5">
                  <div className="w-8 h-8 rounded-lg bg-accent-pale text-accent flex items-center justify-center font-heading font-bold text-[13px] mb-3">{i + 1}</div>
                  <div className="font-heading text-[14px] font-semibold text-midnight mb-1">{s.title}</div>
                  <p className="text-[13px] text-slate-500 leading-snug m-0">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* sticky price card */}
          <aside className="lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_16px_40px_rgba(11,22,40,0.08)] overflow-hidden">
              <div className="bg-midnight px-6 py-4 flex items-center gap-3">
                <Flag code={c.flag} name={c.name} size={28} />
                <div className="min-w-0">
                  <div className="font-heading text-[14px] font-semibold text-white truncate">{c.name}</div>
                  <div className="text-[12px] text-white/50 truncate">{typeName}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between gap-3 py-2 text-[14px]">
                  <span className="text-slate-500">Government visa fee</span>
                  <span className="text-right">
                    <span className="block font-medium text-midnight">
                      {type?.fee ? (type.fee.amount === 0 ? "Free" : money(type.fee.amount, type.fee.currency)) : "On quote"}
                    </span>
                    {type?.fee && type.fee.currency !== "USD" && govUsd !== null && type.fee.amount > 0 && (
                      <span className="block text-[11px] text-slate-400">≈ {usd(govUsd)}</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between gap-3 py-2 text-[14px]">
                  <span className="text-slate-500">VisaJet service fee</span>
                  <span className="font-medium text-midnight">{usd(c.serviceFeeUsd)}</span>
                </div>
                {speed === "urgent" && (
                  <div className="flex justify-between gap-3 py-2 text-[14px]">
                    <span className="text-slate-500">Urgent processing</span>
                    <span className="font-medium text-midnight">{c.urgentFeeUsd !== null ? usd(c.urgentFeeUsd) : "On quote"}</span>
                  </div>
                )}
                {type?.feeNote && (
                  <details className="mt-1 rounded-lg bg-amber-50/70 border border-amber-100 px-3 py-2 group">
                    <summary className="text-[12px] font-semibold text-amber-800 cursor-pointer list-none flex items-center justify-between">
                      Fee details &amp; extra charges
                      <span className="transition-transform group-open:rotate-180">▾</span>
                    </summary>
                    <p className="text-[12px] text-amber-900/80 leading-relaxed mt-2 mb-0">{type.feeNote}</p>
                  </details>
                )}
                <div className="flex justify-between items-end gap-3 pt-4 mt-3 border-t border-slate-100">
                  <span className="font-heading text-[14px] font-semibold text-midnight">Total per traveller</span>
                  <span className="text-right">
                    <span className="block font-heading text-[22px] font-bold text-midnight leading-none">{unitTotal !== null ? usd(unitTotal) : "On quote"}</span>
                    {unitTotal !== null && rates.PKR && <span className="block text-[12px] text-slate-400 mt-1">≈ {pkr(unitTotal * rates.PKR)}</span>}
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400 mt-2 mb-0">
                  {unitTotal === null
                    ? "Apply now and we'll confirm the exact amount before anything is paid."
                    : "Converted at today's exchange rate. The government fee is charged at the official rate on the day of filing."}
                </p>
                <button
                  type="button"
                  onClick={scrollToApply}
                  className="w-full mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white font-heading text-[15px] font-semibold py-3.5 border-none cursor-pointer shadow-[0_8px_24px_rgba(77,163,232,0.35)]"
                >
                  Apply now <ArrowIcon size={14} />
                </button>
                <a
                  href={`${CONTACT.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-2.5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 text-[#128C7E] font-heading text-[14px] font-semibold py-3 no-underline hover:bg-[#25D366]/5"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Ask on WhatsApp
                </a>
                <ul className="list-none p-0 m-0 mt-5 space-y-2">
                  {["Nothing charged until we confirm", "Expert check before filing", "Documents stored privately"].map((t) => (
                    <li key={t} className="flex items-center gap-2 text-[12px] text-slate-500">
                      <ShieldIcon size={13} color="#10B981" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ══════════ APPLY ══════════ */}
      <section id="apply" className="py-16 md:py-20 px-4 sm:px-6 md:px-9 bg-white scroll-mt-20">
        <div className="max-w-[760px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8">
              <VisaJetMark />
              <h2 className="font-heading text-[26px] sm:text-[32px] font-bold text-midnight mt-4 mb-2">
                Apply for your {c.name} visa
              </h2>
              <p className="text-slate-500 text-[14px] m-0">
                {typeName} · {speed === "urgent" ? "Urgent" : "Standard"} processing ·{" "}
                <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-accent bg-transparent border-none p-0 cursor-pointer underline text-[14px]">
                  change
                </button>
              </p>
            </div>
          </ScrollReveal>
          <div className="rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-[0_16px_40px_rgba(11,22,40,0.06)]">
            <VisaApplyForm key={passport} country={c} visaType={typeName} speed={speed} passport={passport} unitTotal={unitTotal} pkrRate={rates.PKR ?? null} />
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-16 md:py-20 px-4 sm:px-6 md:px-9 bg-surface">
        <div className="max-w-[860px] mx-auto">
          <h2 className="font-heading text-[26px] font-bold text-midnight mb-6 text-center">{c.name} visa FAQ</h2>
          <FaqList items={faq} />
        </div>
      </section>

      {/* ══════════ RELATED ══════════ */}
      {related.length > 0 && (
        <section className="py-16 md:py-20 px-4 sm:px-6 md:px-9 bg-white">
          <div className="max-w-[1240px] mx-auto">
            <div className="flex items-end justify-between gap-4 mb-7">
              <h2 className="font-heading text-[24px] font-bold text-midnight m-0">Travelling somewhere else too?</h2>
              <Link href="/visa#destinations" className="shrink-0 text-[14px] font-semibold text-accent no-underline">
                All countries →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((r) => (
                <DestinationCard key={r.slug} c={r} rates={rates} />
              ))}
            </div>
          </div>
        </section>
      )}
    </InnerLayout>
  );
}
