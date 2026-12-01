"use client";

import { useRef, useState } from "react";
import { CONTACT } from "@/lib/data";
import { NATIONALITIES, pkr, usd, VISA_BRAND, type VisaCountry } from "@/lib/visa";
import { Leader, Rubber } from "@/components/visa/VisaParts";

interface Props {
  country: VisaCountry;
  /** visa type name, or the route name for a non-standard route */
  visaType: string;
  routeId: string;
  speed: "standard" | "urgent";
  passport: string;
  /** per-traveller total in USD, or null when not priced */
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

const STEPS = ["Applicant", "Documents", "Review"];
const lab = "f-mono block text-[10px] uppercase tracking-[0.18em] mb-1";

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
        body: JSON.stringify({ ...form, countrySlug: country.slug, visaType, routeId, speed, documents: docs }),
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
    const text = encodeURIComponent(`Hi ${VISA_BRAND.full}, I just applied for ${country.name} — ${visaType} (ref ${done.ref}). My name is ${form.fullName}.`);
    return (
      <div className="text-center py-4">
        <Rubber tone="ok" tilt={-6} thump className="text-[20px]">Received</Rubber>
        <p className="f-mono text-[12px] uppercase tracking-[0.2em] mt-6 mb-1" style={{ color: "var(--ink-3)" }}>Your reference</p>
        <p className="f-mono text-[30px] font-semibold m-0" style={{ color: "var(--ink)" }}>{done.ref}</p>
        <p className="text-[14.5px] max-w-[440px] mx-auto mt-4 mb-6" style={{ color: "var(--ink-2)" }}>
          A visa expert will review your file and message you on WhatsApp, usually the same working day.
        </p>
        <a
          href={`${CONTACT.whatsapp}?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          className="f-mono inline-flex items-center gap-3 px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] no-underline"
          style={{ background: "#1f6a50", color: "#fff", borderRadius: 3 }}
        >
          Continue on WhatsApp →
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* progress as form sections */}
      <ol className="list-none p-0 m-0 mb-8 grid grid-cols-3 border-b-2" style={{ borderColor: "var(--ink)" }}>
        {STEPS.map((s, i) => (
          <li
            key={s}
            className="f-mono pb-2 text-[11px] uppercase tracking-[0.16em]"
            style={{ color: i === step ? "var(--ink)" : "var(--ink-3)", fontWeight: i === step ? 600 : 400 }}
          >
            {i < step ? "✓" : `0${i + 1}`} · {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          <label className="sm:col-span-2 block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Full name — exactly as on passport</span>
            <input className="vj-field text-[16px]" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>WhatsApp / phone</span>
            <input className="vj-field text-[16px]" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="03xx xxxxxxx" inputMode="tel" autoComplete="tel" />
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Email</span>
            <input type="email" className="vj-field text-[16px]" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Passport</span>
            <select className="vj-field text-[16px]" value={form.nationality} onChange={(e) => set("nationality", e.target.value)}>
              {NATIONALITIES.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>City</span>
            <input className="vj-field text-[16px]" value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Karachi" />
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Planned travel date</span>
            <input type="date" className="vj-field text-[16px]" value={form.travelDate} onChange={(e) => set("travelDate", e.target.value)} />
          </label>
          <label className="block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Travellers</span>
            <select className="vj-field text-[16px]" value={form.travellers} onChange={(e) => set("travellers", e.target.value)}>
              {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2 block">
            <span className={lab} style={{ color: "var(--ink-3)" }}>Anything we should know? (optional)</span>
            <textarea rows={2} className="vj-field text-[15px] resize-y" value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Previous refusals, travel history, visas you already hold…" />
          </label>
        </div>
      )}

      {step === 1 && (
        <div>
          <p className="text-[14px] mt-0 mb-5" style={{ color: "var(--ink-2)" }}>
            Upload clear phone photos or PDFs, one at a time. Nothing ready yet? Skip — you can send documents on WhatsApp after applying.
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
          <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
            <label className="block">
              <span className={lab} style={{ color: "var(--ink-3)" }}>Which document?</span>
              <select className="vj-field text-[15px]" value={docLabel} onChange={(e) => setDocLabel(e.target.value)}>
                {docLabels.map((d) => (
                  <option key={d}>{d}</option>
                ))}
                <option>Other document</option>
              </select>
            </label>
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="f-mono px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] cursor-pointer disabled:opacity-50"
              style={{ border: "1.5px solid var(--ink)", background: "transparent", color: "var(--ink)", borderRadius: 3 }}
            >
              {uploading ? "Uploading…" : "+ Upload file"}
            </button>
          </div>
          {docs.length > 0 && (
            <ul className="list-none p-0 m-0 mt-6 border-t vj-rule">
              {docs.map((d, i) => (
                <li key={d.path} className="flex items-center gap-3 py-2.5 border-b border-dashed vj-rule">
                  <span className="f-mono text-[11px]" style={{ color: "var(--ok)" }}>✓</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[13.5px]" style={{ color: "var(--ink)" }}>{d.label}</span>
                    <span className="f-mono block text-[11px] truncate" style={{ color: "var(--ink-3)" }}>{d.name}</span>
                  </span>
                  <button type="button" onClick={() => setDocs((all) => all.filter((_, j) => j !== i))} className="f-mono text-[11px] bg-transparent border-none cursor-pointer underline" style={{ color: "var(--no)" }}>
                    remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="f-mono text-[11px] mt-5 mb-0" style={{ color: "var(--ink-3)" }}>
            🔒 Stored privately — only our visa team can open your documents.
          </p>
        </div>
      )}

      {step === 2 && (
        <div>
          <Leader label="Destination" value={country.name} />
          <Leader label="Visa" value={visaType} />
          <Leader label="Processing" value={speed === "urgent" ? "Urgent" : "Standard"} />
          <Leader label="Applicant" value={form.fullName} />
          <Leader label="Contact" value={form.phone} />
          <Leader label="Travellers" value={String(travellers)} />
          <Leader label="Documents uploaded" value={String(docs.length)} />
          <div className="border-t-2 mt-3 pt-2" style={{ borderColor: "var(--ink)" }}>
            <Leader strong label="Estimated total" value={total !== null ? `${usd(total)}${pkrRate ? ` ≈ ${pkr(total * pkrRate)}` : ""}` : "We'll send your quote"} />
          </div>
          <p className="text-[12.5px] leading-relaxed mt-4 mb-0" style={{ color: "var(--ink-3)" }}>
            Nothing is charged now. Our team confirms the final amount before filing. Billoo Travels is a private licensed
            agency, not a government body — the visa decision rests with the embassy.
          </p>
        </div>
      )}

      {error && <p className="mt-5 mb-0 text-[13.5px]" style={{ color: "var(--no)" }}>{error}</p>}

      <div className="flex items-center justify-between gap-3 mt-9">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="f-mono text-[12px] uppercase tracking-[0.16em] bg-transparent border-none cursor-pointer underline" style={{ color: "var(--ink-2)" }}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="f-mono px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] border-none cursor-pointer"
            style={{ background: "var(--ink)", color: "var(--paper)", borderRadius: 3 }}
          >
            {step === 1 && docs.length === 0 ? "Skip for now →" : "Continue →"}
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className="f-mono px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.16em] border-none cursor-pointer disabled:opacity-60"
            style={{ background: "var(--ok)", color: "#fff", borderRadius: 3 }}
          >
            {submitting ? "Sending…" : "Submit application →"}
          </button>
        )}
      </div>
    </div>
  );
}
