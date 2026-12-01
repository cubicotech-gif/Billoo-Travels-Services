"use client";

import InnerLayout from "@/components/InnerLayout";
import Licenses from "@/components/sections/Licenses";
import VisaSearch from "@/components/visa/VisaSearch";
import VisaDestinations from "@/components/visa/VisaDestinations";
import { FaqList, HoldingPicker, KindStamp, Leader, Overline, Rubber, VisaJetMark, useHoldings } from "@/components/visa/VisaParts";
import { CONTACT } from "@/lib/data";
import { KIND_INFO, SERVICE_FEE_USD, VISA_COMPARE, VISA_FAQ, VISA_STEPS, type Holding, type Rates, type RouteKind, type VisaCountry } from "@/lib/visa";

const PICK: Holding[] = ["US_VISA", "UK_VISA", "SCHENGEN_VISA", "CANADA_VISA", "AUSTRALIA_VISA", "JAPAN_VISA", "GCC_RESIDENCE"];

export default function VisaLanding({ countries, rates }: { countries: VisaCountry[]; rates: Rates }) {
  const [held, setHeld] = useHoldings();
  const unlocked = held.length
    ? countries.filter((c) => c.routes.some((r) => !r.main && r.requiresAny.some((h) => held.includes(h)))).length
    : 0;

  return (
    <InnerLayout>
      {/* ══════════ COVER ══════════ */}
      <section className="vj-cover relative overflow-hidden">
        {/* embossed globe watermark */}
        <svg className="absolute -right-40 -bottom-40 w-[620px] h-[620px] opacity-[0.07] pointer-events-none" viewBox="0 0 200 200" aria-hidden="true">
          <g fill="none" stroke="#c9a45c" strokeWidth="0.6">
            <circle cx="100" cy="100" r="96" />
            <ellipse cx="100" cy="100" rx="40" ry="96" />
            <ellipse cx="100" cy="100" rx="72" ry="96" />
            <path d="M4 100h192M14 55h172M14 145h172M38 22h124M38 178h124" />
          </g>
        </svg>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 md:px-9 pt-28 sm:pt-32 pb-14 sm:pb-20 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <VisaJetMark light size="lg" />
            <h1 className="f-serif text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.98] tracking-[-0.02em] mt-8 mb-6" style={{ color: "#f4efe4", fontWeight: 400 }}>
              Your visa,
              <br />
              sorted <em className="vj-foil not-italic f-serif" style={{ fontStyle: "italic" }}>— fast.</em>
            </h1>
            <p className="text-[16.5px] leading-relaxed max-w-[480px] mb-8" style={{ color: "rgba(244,239,228,0.7)" }}>
              Official fees, the exact documents, and a visa expert who checks every page before it reaches the embassy.
              {" "}{countries.length} countries, one flat USD {SERVICE_FEE_USD} service fee.
            </p>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 border-t pt-5 max-w-[560px]" style={{ borderColor: "rgba(201,164,92,0.3)" }}>
              {[
                ["Est.", "1969"],
                ["Agent ID", CONTACT.agentId],
                ["Countries", String(countries.length)],
                ["Service fee", `$${SERVICE_FEE_USD}`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="f-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "rgba(227,204,148,0.6)" }}>{k}</dt>
                  <dd className="f-serif text-[24px] m-0 vj-foil">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <span className="absolute -top-5 -left-3 z-10 hidden sm:block">
              <Rubber tone="ok" tilt={-9} className="text-[11px] bg-[#f4efe4]/90">Official fees · Dec 2026</Rubber>
            </span>
            <VisaSearch countries={countries} />
            <p className="f-mono text-[10.5px] leading-relaxed mt-4 m-0" style={{ color: "rgba(244,239,228,0.4)" }}>
              VisaJet is a service of Billoo Travels Services Pvt Ltd, a private licensed agency — not a government body.
              Visa decisions are made by the destination country.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ PASSPORT CHECK + DESTINATIONS ══════════ */}
      <section id="destinations" className="vj-paper py-16 md:py-24 px-4 sm:px-6 md:px-9">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-14 items-end mb-10">
            <div>
              <Overline n="01">Destinations</Overline>
              <h2 className="f-serif text-[40px] md:text-[52px] leading-[1.02] tracking-[-0.02em] mt-4 mb-0 font-normal">
                Where are you <em>headed?</em>
              </h2>
            </div>
            <div className="border-l-2 pl-5" style={{ borderColor: "var(--ink)" }}>
              <p className="text-[14.5px] m-0 mb-3" style={{ color: "var(--ink-2)" }}>
                <strong style={{ color: "var(--ink)" }}>Already hold one of these?</strong> Many countries open an eVisa or
                visa-free route for Pakistanis who do. Tick yours and we&apos;ll mark every country where it helps.
              </p>
              <HoldingPicker options={PICK} held={held} onChange={setHeld} />
              {held.length > 0 && (
                <p className="f-mono text-[12px] mt-3 mb-0" style={{ color: "var(--ok)" }}>
                  ✓ {unlocked} {unlocked === 1 ? "country has" : "countries have"} an easier route for you — look for the green stamp.
                </p>
              )}
            </div>
          </div>
          <VisaDestinations countries={countries} rates={rates} />
        </div>
      </section>

      {/* ══════════ ITINERARY: HOW IT WORKS ══════════ */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-9" style={{ background: "var(--paper-2)" }}>
        <div className="max-w-[1100px] mx-auto">
          <Overline n="02">How it works</Overline>
          <h2 className="f-serif text-[36px] md:text-[46px] leading-[1.05] tracking-[-0.02em] mt-4 mb-14 font-normal max-w-[640px]">
            Three stops. <em>We fly the rest.</em>
          </h2>
          <ol className="relative list-none p-0 m-0 grid md:grid-cols-3 gap-10 md:gap-6">
            <svg className="hidden md:block absolute left-0 right-0 top-[22px] w-full h-6 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 10" aria-hidden="true">
              <path d="M2 5 Q 25 -2 50 5 T 98 5" fill="none" stroke="var(--ink)" strokeWidth="0.35" strokeDasharray="1.2 1.4" vectorEffect="non-scaling-stroke" />
            </svg>
            {VISA_STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                <div className="relative z-10 w-11 h-11 rounded-full flex items-center justify-center f-mono text-[13px] font-semibold mb-6" style={{ background: "var(--paper-2)", border: "1.5px solid var(--ink)", color: "var(--ink)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="f-mono text-[10.5px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--ink-3)" }}>
                  {["Departure", "In transit", "Arrival"][i]}
                </div>
                <h3 className="f-serif text-[24px] font-medium leading-tight mb-3 mt-0">{s.title}</h3>
                <p className="text-[14.5px] leading-relaxed m-0" style={{ color: "var(--ink-2)" }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════ REFUSED vs APPROVED ══════════ */}
      <section className="vj-paper py-16 md:py-24 px-4 sm:px-6 md:px-9">
        <div className="max-w-[1100px] mx-auto">
          <Overline n="03">Why VisaJet</Overline>
          <h2 className="f-serif text-[36px] md:text-[46px] leading-[1.05] tracking-[-0.02em] mt-4 mb-12 font-normal max-w-[700px]">
            One missing page can cost you <em>the visa</em> — and the fee.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Filed alone", items: VISA_COMPARE.diy, stamp: <Rubber tone="no" tilt={-12} className="text-[22px]">Refused</Rubber>, mark: "✕", dim: true },
              { title: "Filed with VisaJet", items: VISA_COMPARE.us, stamp: <Rubber tone="ok" tilt={8} className="text-[22px]">Approved</Rubber>, mark: "✓", dim: false },
            ].map((col) => (
              <div key={col.title} className="relative p-7 sm:p-9" style={{ background: "#fbf8f1", border: "1px solid var(--rule)", boxShadow: "0 1px 0 var(--rule), 0 6px 0 -3px #fbf8f1, 0 6px 0 -2px var(--rule)" }}>
                <div className="f-mono text-[10.5px] uppercase tracking-[0.2em] mb-5 pb-3 border-b vj-rule" style={{ color: "var(--ink-3)" }}>
                  {col.title}
                </div>
                <ul className="list-none p-0 m-0 space-y-3.5">
                  {col.items.map((t) => (
                    <li key={t} className="flex gap-3 text-[15px]" style={{ color: col.dim ? "var(--ink-2)" : "var(--ink)" }}>
                      <span className="f-mono" style={{ color: col.dim ? "var(--no)" : "var(--ok)" }}>{col.mark}</span>
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="absolute right-5 -top-5 opacity-90 pointer-events-none">{col.stamp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ RECEIPT: WHAT YOU PAY ══════════ */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-9" style={{ background: "var(--paper-2)" }}>
        <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[1fr_420px] gap-12 items-start">
          <div>
            <Overline n="04">Clear pricing</Overline>
            <h2 className="f-serif text-[36px] md:text-[46px] leading-[1.05] tracking-[-0.02em] mt-4 mb-6 font-normal">
              Every rupee on the receipt, <em>before you apply.</em>
            </h2>
            <p className="text-[15px] leading-relaxed max-w-[520px] mb-8" style={{ color: "var(--ink-2)" }}>
              The government fee is the official one, in the country&apos;s own currency, passed on at cost. Our fee is the
              same for every visa. Visa-centre and biometric charges, where they exist, are listed separately on each
              country page.
            </p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {(Object.keys(KIND_INFO) as RouteKind[]).map((k) => (
                <div key={k} className="flex gap-3 items-start">
                  <KindStamp kind={k} tilt={-3} className="shrink-0 mt-0.5" />
                  <p className="text-[13.5px] leading-snug m-0" style={{ color: "var(--ink-2)" }}>{KIND_INFO[k].short}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="vj-receipt px-7 pt-7 shadow-[0_18px_40px_-24px_rgba(23,34,58,0.5)]">
            <div className="text-center mb-5">
              <VisaJetMark />
              <div className="f-mono text-[10.5px] uppercase tracking-[0.2em] mt-2" style={{ color: "var(--ink-3)" }}>
                Sample receipt · UK visitor visa
              </div>
            </div>
            <div className="border-t border-dashed vj-rule pt-3">
              <Leader label="Government fee (UK Home Office)" value="£135.00" />
              <Leader label="VisaJet service fee" value={`$${SERVICE_FEE_USD}.00`} />
              <Leader label="Urgent handling" value="optional" />
              <Leader label="Hidden charges" value="none" />
            </div>
            <div className="border-t-2 mt-3 pt-3" style={{ borderColor: "var(--ink)" }}>
              <Leader strong label="You pay" value="Govt. fee + $44" />
            </div>
            <p className="f-mono text-[10.5px] text-center mt-5 mb-0 uppercase tracking-[0.18em]" style={{ color: "var(--ink-3)" }}>
              Nothing charged until we confirm
            </p>
          </div>
        </div>
      </section>

      <Licenses tone="surface" />

      {/* ══════════ FAQ ══════════ */}
      <section className="vj-paper py-16 md:py-24 px-4 sm:px-6 md:px-9">
        <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[320px_1fr] gap-10">
          <div>
            <Overline n="05">Questions</Overline>
            <h2 className="f-serif text-[36px] leading-[1.05] tracking-[-0.02em] mt-4 font-normal">
              Asked often, <em>answered honestly.</em>
            </h2>
          </div>
          <FaqList items={VISA_FAQ} />
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="vj-cover px-4 sm:px-6 md:px-9 py-14">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="f-mono text-[10.5px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--gold-soft)" }}>Not sure which visa?</div>
            <p className="f-serif text-[28px] sm:text-[34px] leading-tight m-0" style={{ color: "#f4efe4" }}>
              Send your destination and dates. <em className="vj-foil">A visa expert replies on WhatsApp.</em>
            </p>
          </div>
          <a
            href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Hi VisaJet by Billoo, I need help with a visa.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="f-mono shrink-0 inline-flex items-center gap-3 px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] no-underline"
            style={{ background: "var(--gold)", color: "var(--cover-2)", borderRadius: 3 }}
          >
            Chat on WhatsApp →
          </a>
        </div>
      </section>
    </InnerLayout>
  );
}
