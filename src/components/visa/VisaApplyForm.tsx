"use client";

import { useRef, useState } from "react";
import { CONTACT } from "@/lib/data";
import { NATIONALITIES, pkr, usd, VISA_BRAND, type VisaCountry } from "@/lib/visa";
import { ArrowIcon, CheckIcon, ShieldIcon } from "@/components/ui/Icons";

interface Props {
  country: VisaCountry;
  /** visa type name, or the route name for a non-standard route */
  visaType: string;
  routeId: string;
  speed: "standard" | "urgent";
  passport: string;
  /** per-traveller total in USD, or null when not priced yet */
  unitTotal: number | null;
  /** PKR per USD, for the approximate rupee amount */
  pkrRate: number | null;
  /** names from the document checklist, offered when uploading */
  docLabels: string[];
}

interface Doc {
  label: string;
  name: string;
  path: string;
}

const STEPS = ["Your details", "Documents", "Review"];

const input =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-[14px] text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/15";
const labelCls = "block font-heading text-[12px] font-semibold text-slate-600 mb-1.5";

export default function VisaApplyForm({ country, visaType, routeId, speed, passport, unitTotal, pkrRate, docLabels }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    travelDate: "",
    travellers: "1",
    nationality: NATIONALITIES.includes(passport) ? passport : "Pakistan",
    notes: "",
  });
  const [docs, setDocs] = useState<Doc[]>([]);
  const [docLabel, setDocLabel] = useState(docLabels[0] ?? "Passport bio page");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ ref: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const travellers = Math.max(1, parseInt(form.travellers) || 1);
  const total = unitTotal !== null ? unitTotal * travellers : null;

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function next() {
    setError("");
    if (step === 0) {
      if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
        setError("Please add your name, phone and email so our team can reach you.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError("That email address doesn't look right.");
        return;
      }
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/visa/upload", { method: "POST", body: fd });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Upload failed");
      setDocs((all) => [...all, { label: docLabel, name: file.name, path: d.path }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/visa/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          countrySlug: country.slug,
          visaType,
          routeId,
          speed,
          documents: docs,
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Something went wrong");
      setDone({ ref: d.ref });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    const text = encodeURIComponent(
      `Hi ${VISA_BRAND.full}, I just applied for a ${country.name} ${visaType} (ref ${done.ref}). My name is ${form.fullName}.`
    );
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
          <CheckIcon size={26} color="#10B981" />
        </div>
        <h3 className="font-heading text-xl font-bold text-midnight mb-1">Application received</h3>
        <p className="text-slate-500 text-[14px] mb-5">
          Your reference is <strong className="font-mono text-midnight">{done.ref}</strong>. A visa expert will review it and
          contact you on WhatsApp, usually within working hours today.
        </p>
        <a
          href={`${CONTACT.whatsapp}?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-heading text-[14px] font-semibold no-underline"
        >
          Continue on WhatsApp <ArrowIcon size={14} />
        </a>
        <p className="text-[12px] text-slate-400 mt-4">Missing a document? Send it on WhatsApp with your reference.</p>
      </div>
    );
  }

  return (
    <div>
      {/* progress */}
      <ol className="flex items-center gap-2 mb-6 list-none p-0">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-2 flex-1">
            <span
              className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-heading text-[12px] font-bold ${
                i < step ? "bg-emerald-500 text-white" : i === step ? "bg-accent text-white" : "bg-slate-100 text-slate-400"
              }`}
            >
              {i < step ? <CheckIcon size={13} color="#fff" /> : i + 1}
            </span>
            <span className={`text-[12px] font-heading font-medium hidden sm:inline ${i === step ? "text-midnight" : "text-slate-400"}`}>{s}</span>
            {i < STEPS.length - 1 && <span className="flex-1 h-px bg-slate-200" />}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="va-name">Full name (as on passport)</label>
            <input id="va-name" className={input} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
          </div>
          <div>
            <label className={labelCls} htmlFor="va-phone">WhatsApp / phone</label>
            <input id="va-phone" className={input} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="03xx xxxxxxx" inputMode="tel" autoComplete="tel" />
          </div>
          <div>
            <label className={labelCls} htmlFor="va-email">Email</label>
            <input id="va-email" type="email" className={input} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
          </div>
          <div>
            <label className={labelCls} htmlFor="va-nat">Passport</label>
            <select id="va-nat" className={input} value={form.nationality} onChange={(e) => set("nationality", e.target.value)}>
              {NATIONALITIES.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="va-city">City</label>
            <input id="va-city" className={input} value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Karachi" />
          </div>
          <div>
            <label className={labelCls} htmlFor="va-date">Planned travel date</label>
            <input id="va-date" type="date" className={input} value={form.travelDate} onChange={(e) => set("travelDate", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="va-trav">Travellers</label>
            <select id="va-trav" className={input} value={form.travellers} onChange={(e) => set("travellers", e.target.value)}>
              {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="va-notes">Anything we should know? (optional)</label>
            <textarea id="va-notes" rows={3} className={input} value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Previous refusals, travel history, who you're visiting…" />
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <p className="text-[13px] text-slate-500 mb-4">
            Upload clear photos or PDFs from your phone. Nothing ready yet? Skip this — you can send documents on WhatsApp after applying.
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.pdf,.heic"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
          <div className="grid sm:grid-cols-[1fr_auto] gap-3 items-end">
            <div>
              <label className={labelCls} htmlFor="va-doc">Which document?</label>
              <select id="va-doc" className={input} value={docLabel} onChange={(e) => setDocLabel(e.target.value)}>
                {docLabels.map((d) => (
                  <option key={d}>{d}</option>
                ))}
                <option>Other document</option>
              </select>
            </div>
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="px-5 py-3 rounded-xl text-[13px] font-semibold border border-accent/30 text-accent bg-white cursor-pointer hover:bg-accent-pale disabled:opacity-50"
            >
              {uploading ? "Uploading…" : "+ Upload file"}
            </button>
          </div>
          {docs.length > 0 && (
            <ul className="list-none p-0 m-0 mt-4 space-y-2">
              {docs.map((d, i) => (
                <li key={d.path} className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 px-4 py-3">
                  <span className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center bg-emerald-500">
                    <CheckIcon size={11} color="#fff" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[13px] text-ink leading-snug">{d.label}</span>
                    <span className="block text-[11px] text-emerald-600 truncate">{d.name}</span>
                  </span>
                  <button type="button" onClick={() => setDocs((all) => all.filter((_, j) => j !== i))} className="shrink-0 text-[12px] text-red-500 bg-transparent border-none cursor-pointer">
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="flex items-center gap-2 text-[12px] text-slate-400 mt-4">
            <ShieldIcon size={14} color="#94A3B8" /> Stored privately — only our visa team can open your documents.
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="rounded-xl bg-surface-alt p-5 text-[14px]">
          {[
            ["Destination", country.name],
            ["Visa", visaType],
            ["Processing", speed === "urgent" ? "Urgent" : "Standard"],
            ["Applicant", form.fullName],
            ["Contact", `${form.phone} · ${form.email}`],
            ["Travellers", String(travellers)],
            ["Documents uploaded", String(docs.length)],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-1.5">
              <span className="text-slate-500">{k}</span>
              <span className="text-right font-medium text-midnight">{v}</span>
            </div>
          ))}
          <div className="flex justify-between gap-4 pt-3 mt-2 border-t border-slate-200">
            <span className="font-heading font-semibold text-midnight">Estimated total</span>
            <span className="font-heading font-bold text-midnight">{total !== null ? `${usd(total)}${pkrRate ? ` (≈ ${pkr(total * pkrRate)})` : ""}` : "We'll send your quote"}</span>
          </div>
          <p className="text-[12px] text-slate-400 mt-3">
            Nothing is charged now. Our team confirms the final amount with you before filing. Billoo Travels is a private
            licensed agency, not a government body — the visa decision rests with the embassy.
          </p>
        </div>
      )}

      {error && <p className="mt-4 text-[13px] text-red-500">{error}</p>}

      <div className="flex items-center justify-between gap-3 mt-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="px-5 py-3 rounded-xl text-[14px] font-semibold text-slate-500 bg-transparent border border-slate-200 cursor-pointer hover:bg-slate-50">
            Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-midnight text-white font-heading text-[14px] font-semibold border-none cursor-pointer hover:bg-midnight-light">
            {step === 1 && docs.length === 0 ? "Skip for now" : "Continue"} <ArrowIcon size={14} />
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={submitting} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-dark text-white font-heading text-[14px] font-semibold border-none cursor-pointer disabled:opacity-60">
            {submitting ? "Sending…" : "Submit application"} <ArrowIcon size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
