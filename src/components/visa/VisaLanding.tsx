"use client";

import InnerLayout from "@/components/InnerLayout";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GoogleReviews from "@/components/sections/GoogleReviews";
import Licenses from "@/components/sections/Licenses";
import VisaSearch from "@/components/visa/VisaSearch";
import VisaDestinations from "@/components/visa/VisaDestinations";
import { FaqList, Flag, HoldingPicker, VisaJetMark, useHoldings } from "@/components/visa/VisaParts";
import { CheckIcon, XIcon, ArrowIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { CONTACT } from "@/lib/data";
import { easierRoutesFor, KIND_INFO, SERVICE_FEE_USD, VISA_COMPARE, VISA_FAQ, VISA_STEPS, type Holding, type Rates, type VisaCountry, type VisaKind } from "@/lib/visa";

const PICK: Holding[] = ["US_VISA", "UK_VISA", "SCHENGEN_VISA", "CANADA_VISA", "AUSTRALIA_VISA", "JAPAN_VISA", "GCC_RESIDENCE", "UK_RESIDENCE", "EU_RESIDENCE"];

export default function VisaLanding({ countries, rates }: { countries: VisaCountry[]; rates: Rates }) {
  const [held, setHeld] = useHoldings();
  const unlocked = countries.filter((c) => easierRoutesFor(c.routes, held).length > 0).length;
  const floating = countries.filter((c) => c.popular).slice(0, 10);

  return (
    <InnerLayout>
      {/* ══════════ HERO — headline + search ══════════ */}
      <section className="relative overflow-hidden bg-midnight">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(77,163,232,0.22) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 10% 90%, rgba(43,124,196,0.25) 0%, transparent 60%), linear-gradient(160deg, #0B1628 0%, #0F1D35 55%, #152545 100%)",
          }}
        />
        {/* dotted flight-path */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.18]" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-20 560 C 260 380, 520 640, 760 360 S 1100 120, 1240 180" fill="none" stroke="#7EC8FF" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>

        <div className="relative z-10 max-w-[1080px] mx-auto px-4 sm:px-6 md:px-9 pt-28 sm:pt-32 pb-16 sm:pb-20 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full pl-1.5 pr-4 py-1.5 mb-6 backdrop-blur">
              <VisaJetMark light />
            </div>
            <h1 className="font-heading text-[34px] sm:text-5xl md:text-[58px] font-bold text-white leading-[1.08] tracking-tight mb-5">
              Your visa, sorted —{" "}
              <span className="font-display italic font-normal text-accent-soft">fast.</span>
            </h1>
            <p className="text-white/65 text-[15px] sm:text-[17px] max-w-[620px] mx-auto mb-9 leading-relaxed">
              eVisas, embassy visas and travel authorisations for {countries.length}+ countries. Tell us where you&apos;re
              going — our visa experts handle the forms, checks and appointments.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="max-w-[880px] mx-auto">
              <VisaSearch countries={countries} />
            </div>
            <p className="text-[11.5px] text-white/35 mt-4 max-w-[640px] mx-auto">
              VisaJet is a service of Billoo Travels Services Pvt Ltd, a private licensed travel agency — not a government
              body. Visa decisions are made by the destination country.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 mt-10">
              {[
                ["Since 1969", "trusted by families"],
                [`Agent ID ${CONTACT.agentId}`, "govt. licensed"],
                [`${countries.length}+ countries`, "one place"],
                ["WhatsApp", "real people, not bots"],
              ].map(([a, b]) => (
                <div key={a} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-400/15 flex items-center justify-center">
                    <CheckIcon size={11} color="#6EE7B7" />
                  </span>
                  <span className="text-[13px] text-white">
                    <strong className="font-heading font-semibold">{a}</strong> <span className="text-white/45">{b}</span>
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* popular flags strip */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {floating.map((c) => (
              <a
                key={c.slug}
                href={`/visa/${c.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 pl-1.5 pr-3 py-1 no-underline text-white/75 text-[12px] hover:bg-white/[0.12] hover:text-white transition-colors"
              >
                <Flag code={c.flag} name={c.name} size={20} />
                {c.name.replace(" (Europe)", "")}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DESTINATIONS ══════════ */}
      <section id="destinations" className="py-20 md:py-24 px-4 sm:px-6 md:px-9 bg-surface">
        <div className="max-w-[1240px] mx-auto">
          <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <SectionHeading label="Destinations" title="Where are you" highlight="headed?" />
            <p className="text-slate-500 text-[14px] max-w-[420px]">
              Prices are the official government fee plus our flat USD {SERVICE_FEE_USD} service fee, shown in USD and
              approximate PKR at today&apos;s exchange rate.
            </p>
          </div>
          <div className="mb-8 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
            <p className="font-heading text-[15px] font-semibold text-midnight m-0 mb-1">Already hold one of these?</p>
            <p className="text-[13.5px] text-slate-500 m-0 mb-4">
              Many countries open an eVisa or visa-free route for Pakistanis who do. Tick yours and we&apos;ll mark every
              country where it helps.
            </p>
            <HoldingPicker options={PICK} held={held} onChange={setHeld} />
            {held.length > 0 && (
              <p className="text-[13px] font-semibold text-emerald-600 mt-4 mb-0">
                ✓ {unlocked} {unlocked === 1 ? "country has" : "countries have"} an easier route for you — look for the green label.
              </p>
            )}
          </div>
          <VisaDestinations countries={countries} rates={rates} />
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section className="py-20 md:py-24 px-4 sm:px-6 md:px-9 bg-white">
        <div className="max-w-[1080px] mx-auto">
          <SectionHeading centered label="How it works" title="Three steps." highlight="We handle the rest." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {VISA_STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200 p-7 relative overflow-hidden">
                  <div className="absolute -top-4 -right-1 font-display italic text-[110px] leading-none text-accent/[0.08] select-none">
                    {i + 1}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-accent-pale text-accent flex items-center justify-center font-heading font-bold mb-5">
                    {i + 1}
                  </div>
                  <h3 className="font-heading text-[18px] font-semibold text-midnight mb-2">{s.title}</h3>
                  <p className="text-[14px] text-slate-500 leading-relaxed">{s.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DIY vs VISAJET ══════════ */}
      <section className="py-20 md:py-24 px-4 sm:px-6 md:px-9 bg-midnight relative overflow-hidden">
        <div className="absolute top-0 right-[10%] w-[420px] h-[420px] rounded-full blur-[100px] bg-accent/10" />
        <div className="relative max-w-[1080px] mx-auto">
          <SectionHeading centered light label="Why VisaJet" title="One mistake can cost you" highlight="the visa." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
            <ScrollReveal>
              <div className="h-full rounded-2xl bg-white/[0.04] border border-white/10 p-7">
                <div className="font-mono text-[11px] tracking-[1.5px] uppercase text-white/40 mb-5">Doing it yourself</div>
                <ul className="list-none p-0 m-0 space-y-3.5">
                  {VISA_COMPARE.diy.map((t) => (
                    <li key={t} className="flex gap-3 text-[14px] text-white/60">
                      <span className="w-5 h-5 shrink-0 rounded-full bg-red-400/15 flex items-center justify-center mt-0.5 text-red-300">
                        <XIcon size={10} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-accent/20 to-accent-dark/10 border border-accent/30 p-7">
                <div className="mb-5">
                  <VisaJetMark light />
                </div>
                <ul className="list-none p-0 m-0 space-y-3.5">
                  {VISA_COMPARE.us.map((t) => (
                    <li key={t} className="flex gap-3 text-[14px] text-white">
                      <span className="w-5 h-5 shrink-0 rounded-full bg-emerald-400/20 flex items-center justify-center mt-0.5">
                        <CheckIcon size={11} color="#6EE7B7" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <a href="#destinations" className="mt-7 inline-flex items-center gap-2 bg-white text-midnight px-5 py-3 rounded-xl font-heading text-[14px] font-semibold no-underline">
                  Start your application <ArrowIcon size={14} />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══════════ PRICING TRANSPARENCY + VISA KINDS ══════════ */}
      <section className="py-20 md:py-24 px-4 sm:px-6 md:px-9 bg-surface">
        <div className="max-w-[1080px] mx-auto">
          <SectionHeading centered label="Clear pricing" title="You see every rupee" highlight="before you apply." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {[
              { t: "Government fee", d: "The official visa fee set by the destination country, shown in its own currency and passed on at cost." },
              { t: `Service fee — USD ${SERVICE_FEE_USD}`, d: "One flat fee for every visa: document checks, form filling, appointment booking and support until the decision." },
              { t: "Urgent (optional)", d: "Your file jumps our queue — same-day checking and filing. It can't speed up the embassy itself." },
            ].map((x, i) => (
              <ScrollReveal key={x.t} delay={i * 0.06}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="font-heading text-[16px] font-semibold text-midnight mb-2">{x.t}</div>
                  <p className="text-[14px] text-slate-500 leading-relaxed m-0">{x.d}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(KIND_INFO) as VisaKind[]).map((k) => (
              <div key={k} className="rounded-xl bg-white border border-slate-200 p-4">
                <span className={`inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-md border mb-2 ${KIND_INFO[k].tone}`}>{KIND_INFO[k].label}</span>
                <p className="text-[13px] text-slate-500 leading-snug m-0">{KIND_INFO[k].short}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Licenses tone="surface-alt" />
      <GoogleReviews tone="light" />

      {/* ══════════ FAQ ══════════ */}
      <section className="py-20 md:py-24 px-4 sm:px-6 md:px-9 bg-white">
        <div className="max-w-[860px] mx-auto">
          <SectionHeading centered label="FAQ" title="Questions, answered" highlight="honestly." />
          <div className="mt-10">
            <FaqList items={VISA_FAQ} />
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="px-4 sm:px-6 md:px-9 pb-20 bg-white">
        <div className="max-w-[1080px] mx-auto rounded-3xl bg-gradient-to-br from-midnight to-midnight-light p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">Not sure which visa you need?</h2>
            <p className="text-white/60 text-[15px] m-0">Send us your destination and dates — a visa expert replies on WhatsApp.</p>
          </div>
          <a
            href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Hi VisaJet by Billoo, I need help with a visa.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-heading text-[15px] font-semibold no-underline"
          >
            <WhatsAppIcon className="w-5 h-5" /> Chat with a visa expert
          </a>
        </div>
      </section>
    </InnerLayout>
  );
}
