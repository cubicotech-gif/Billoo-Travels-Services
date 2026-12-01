"use client";

import { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import {
  APPLICATION_STATUSES,
  KIND_INFO,
  REGIONS,
  VISA_SEED_DEFAULTS,
  SERVICE_FEE_USD,
  flagUrl,
  money as fmtMoney,
  usd,
  type DocGroup,
  type VisaCountry,
  type VisaRoute,
  type VisaKind,
  type VisaType,
} from "@/lib/visa";

interface Application {
  id: string;
  ref: string;
  country_slug: string;
  country_name: string;
  visa_type: string;
  speed: string;
  nationality: string | null;
  full_name: string;
  phone: string;
  email: string;
  city: string | null;
  travel_date: string | null;
  travellers: number;
  notes: string | null;
  documents: { label: string; name: string; path: string }[];
  quoted_total: number | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
}

const statusTone: Record<string, string> = {
  new: "bg-blue-50 text-blue-600",
  "documents pending": "bg-amber-50 text-amber-600",
  "in review": "bg-violet-50 text-violet-600",
  submitted: "bg-sky-50 text-sky-600",
  approved: "bg-emerald-50 text-emerald-600",
  refused: "bg-red-50 text-red-600",
  cancelled: "bg-slate-100 text-slate-500",
};

const field = "w-full px-3 py-2 rounded-lg border border-slate-200 text-[13px] outline-none focus:border-[#4DA3E8]";
const lbl = "block text-[11px] font-semibold text-slate-500 mb-1";

// Grouped checklist as editable text:  "## Group"  then  "- Document :: detail"
function docsToText(groups: DocGroup[]) {
  return groups.map((g) => `## ${g.group}\n` + g.items.map((i) => `- ${i.name}${i.detail ? ` :: ${i.detail}` : ""}`).join("\n")).join("\n\n");
}
function textToDocs(text: string): DocGroup[] {
  const out: DocGroup[] = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("##")) {
      out.push({ group: line.replace(/^#+\s*/, ""), items: [] });
      continue;
    }
    if (!out.length) out.push({ group: "Documents", items: [] });
    const [name, ...rest] = line.replace(/^[-*•]\s*/, "").split(" :: ");
    const detail = rest.join(" :: ").trim();
    out[out.length - 1].items.push(detail ? { name: name.trim(), detail } : { name: name.trim() });
  }
  return out.filter((g) => g.items.length);
}
function parseRoutes(text: string): VisaRoute[] {
  if (!text.trim()) return [];
  const v = JSON.parse(text);
  if (!Array.isArray(v)) throw new Error("Routes must be a JSON list [ … ]");
  v.forEach((r, i) => {
    if (!r || typeof r.name !== "string" || typeof r.id !== "string") throw new Error(`Route ${i + 1}: needs "id" and "name"`);
    if (!Array.isArray(r.requiresAny)) r.requiresAny = [];
    if (!Array.isArray(r.conditions)) r.conditions = [];
    if (r.fee === undefined) r.fee = null;
  });
  if (v.length && v.filter((r) => r.main).length !== 1) throw new Error('Exactly one route needs "main": true');
  return v as VisaRoute[];
}

function waLink(phone: string, text: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "92" + digits.slice(1);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function AdminVisaPage() {
  const [tab, setTab] = useState<"applications" | "countries">("applications");

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1E293B]" style={{ fontFamily: "'Sora', sans-serif" }}>VisaJet</h1>
          <p className="text-sm text-slate-400 mt-1">Visa applications from /visa, and the countries, fees and documents shown there.</p>
        </div>
        <div className="flex bg-white rounded-lg border border-slate-200 p-1">
          {(["applications", "countries"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-[13px] font-semibold border-none cursor-pointer capitalize ${tab === t ? "bg-[#4DA3E8] text-white" : "bg-transparent text-slate-500"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {tab === "applications" ? <Applications /> : <Countries />}
    </AdminLayout>
  );
}

// ─────────────────────────── APPLICATIONS ───────────────────────────
function Applications() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableExists, setTableExists] = useState(true);
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState<Application | null>(null);
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/visa/applications")
      .then((r) => r.json())
      .then((d) => {
        setApps(d.applications || []);
        setTableExists(d.tableExists !== false);
      })
      .finally(() => setLoading(false));
  }, []);

  const shown = filter === "all" ? apps : apps.filter((a) => a.status === filter);

  async function patch(id: string, body: Record<string, unknown>) {
    const res = await fetch("/api/visa/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...body }),
    });
    if (!res.ok) {
      setMsg((await res.json()).error || "Save failed");
      return;
    }
    setApps((list) => list.map((a) => (a.id === id ? { ...a, ...body } : a)));
    setSel((s) => (s && s.id === id ? { ...s, ...body } : s));
    setMsg("Saved");
    setTimeout(() => setMsg(""), 2000);
  }

  if (loading) return <Spinner />;
  if (!tableExists) return <MigrationNote />;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-5 items-start">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="flex gap-1.5 p-3 border-b border-slate-100 overflow-x-auto">
          {["all", ...APPLICATION_STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-1 rounded-md text-[12px] font-semibold border-none cursor-pointer capitalize ${filter === s ? "bg-[#0B1628] text-white" : "bg-slate-50 text-slate-500"}`}
            >
              {s} {s === "all" ? `(${apps.length})` : `(${apps.filter((a) => a.status === s).length})`}
            </button>
          ))}
        </div>
        {shown.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">No applications here yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <th className="px-4 py-3 font-semibold">Ref</th>
                  <th className="px-4 py-3 font-semibold">Applicant</th>
                  <th className="px-4 py-3 font-semibold">Visa</th>
                  <th className="px-4 py-3 font-semibold">Docs</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((a) => (
                  <tr
                    key={a.id}
                    onClick={() => {
                      setSel(a);
                      setNotes(a.admin_notes || "");
                    }}
                    className={`border-b border-slate-50 cursor-pointer ${sel?.id === a.id ? "bg-[#EBF5FF]" : "hover:bg-slate-50/60"}`}
                  >
                    <td className="px-4 py-3 font-mono text-[12px]">{a.ref}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#1E293B]">{a.full_name}</div>
                      <div className="text-[11px] text-slate-400">{a.phone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div>{a.country_name}</div>
                      <div className="text-[11px] text-slate-400">{a.visa_type}{a.speed === "urgent" ? " · ⚡ urgent" : ""}</div>
                    </td>
                    <td className="px-4 py-3">{a.documents?.length || 0}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-semibold px-2 py-1 rounded-md capitalize ${statusTone[a.status] || "bg-slate-100"}`}>{a.status}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{new Date(a.created_at).toLocaleDateString("en-GB")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 xl:sticky xl:top-6">
        {!sel ? (
          <p className="text-sm text-slate-400 py-10 text-center">Select an application to see details.</p>
        ) : (
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <div className="font-mono text-[12px] text-slate-400">{sel.ref}</div>
                <div className="text-lg font-bold text-[#1E293B]">{sel.full_name}</div>
              </div>
              <select value={sel.status} onChange={(e) => patch(sel.id, { status: e.target.value })} className="px-2 py-1.5 rounded-lg border border-slate-200 text-[12px] capitalize">
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <dl className="text-[13px] space-y-1.5 mb-4">
              {[
                ["Visa", `${sel.country_name} — ${sel.visa_type}`],
                ["Speed", sel.speed],
                ["Passport", sel.nationality || "—"],
                ["Phone", sel.phone],
                ["Email", sel.email],
                ["City", sel.city || "—"],
                ["Travel date", sel.travel_date || "—"],
                ["Travellers", String(sel.travellers)],
                ["Quoted (est.)", sel.quoted_total !== null ? usd(Number(sel.quoted_total)) : "Needs quote"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-slate-400">{k}</dt>
                  <dd className="text-right text-[#1E293B] font-medium break-all">{v}</dd>
                </div>
              ))}
            </dl>
            {sel.notes && <p className="text-[13px] bg-slate-50 rounded-lg p-3 mb-4 whitespace-pre-wrap">{sel.notes}</p>}

            <div className="mb-4">
              <div className={lbl}>Documents ({sel.documents?.length || 0})</div>
              {sel.documents?.length ? (
                <ul className="space-y-1.5">
                  {sel.documents.map((d) => (
                    <li key={d.path}>
                      <a href={`/api/visa/document?path=${encodeURIComponent(d.path)}`} target="_blank" rel="noopener noreferrer" className="block text-[12px] text-[#2B7CC4] hover:underline">
                        {d.label} <span className="text-slate-400">({d.name})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[12px] text-slate-400">None uploaded — ask for them on WhatsApp.</p>
              )}
            </div>

            <div className="mb-3">
              <label className={lbl}>Internal notes</label>
              <textarea rows={3} className={field} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => patch(sel.id, { admin_notes: notes })} className="flex-1 bg-[#0B1628] text-white py-2 rounded-lg text-[13px] font-semibold border-none cursor-pointer">
                Save notes
              </button>
              <a
                href={waLink(sel.phone, `Assalam o Alaikum ${sel.full_name}, this is VisaJet by Billoo about your ${sel.country_name} visa application (${sel.ref}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-[#25D366] text-white py-2 rounded-lg text-[13px] font-semibold no-underline"
              >
                WhatsApp
              </a>
            </div>
            {msg && <p className="text-[12px] text-emerald-600 mt-2">{msg}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────── COUNTRIES ───────────────────────────
function Countries() {
  const [list, setList] = useState<VisaCountry[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableExists, setTableExists] = useState(true);
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<VisaCountry | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [docsText, setDocsText] = useState("");
  const [routesText, setRoutesText] = useState("");

  // load a country into the editor (also fills the free-text editors)
  function open(c: VisaCountry, fresh: boolean) {
    setEdit(c);
    setIsNew(fresh);
    setMsg(null);
    setDocsText(docsToText(c.docGroups || []));
    setRoutesText(c.routes?.length ? JSON.stringify(c.routes, null, 2) : "");
  }

  useEffect(() => {
    fetch("/api/visa/countries?all=1")
      .then((r) => r.json())
      .then((d) => {
        setList(d.countries || []);
        setTableExists(d.tableExists !== false);
      })
      .finally(() => setLoading(false));
  }, []);

  const shown = useMemo(() => list.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())), [list, q]);
  const unpriced = list.filter((c) => c.active && c.types.some((t) => !t.fee)).length;

  async function save() {
    if (!edit) return;
    let full: VisaCountry;
    try {
      full = { ...edit, docGroups: textToDocs(docsText), routes: parseRoutes(routesText) };
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Routes JSON is invalid" });
      return;
    }
    setSaving(true);
    setMsg(null);
    const res = await fetch("/api/visa/countries", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: full.slug, data: clean(full) }),
    });
    const d = await res.json();
    setSaving(false);
    if (!res.ok) {
      setMsg({ ok: false, text: d.error || "Save failed" });
      return;
    }
    const saved = clean(full);
    setEdit(saved);
    setList((l) => {
      const i = l.findIndex((c) => c.slug === saved.slug);
      return i >= 0 ? l.map((c) => (c.slug === saved.slug ? saved : c)) : [...l, saved];
    });
    setIsNew(false);
    setMsg({ ok: true, text: "Saved — live on the website within a few minutes." });
  }

  const upd = (patch: Partial<VisaCountry>) => setEdit((e) => (e ? { ...e, ...patch } : e));
  const updType = (i: number, patch: Partial<VisaType>) =>
    setEdit((e) => (e ? { ...e, types: e.types.map((t, j) => (j === i ? { ...t, ...patch } : t)) } : e));
  const num = (v: string) => (v.trim() === "" ? null : Math.max(0, Number(v.replace(/[^\d.]/g, "")) || 0));
  // lines are kept as typed while editing (so Enter works) and tidied on save
  const lines = (v: string) => v.split("\n");
  const clean = (c: VisaCountry): VisaCountry => ({
    ...c,
    documents: c.documents.map((l) => l.trim()).filter(Boolean),
    notes: c.notes.map((l) => l.trim()).filter(Boolean),
    sources: c.sources.map((l) => l.trim()).filter(Boolean),
  });

  if (loading) return <Spinner />;

  return (
    <div>
      {!tableExists && <MigrationNote />}
      {unpriced > 0 && (
        <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-[13px] text-amber-800">
          {unpriced} active {unpriced === 1 ? "country has" : "countries have"} visa types without a confirmed government fee — the website shows &quot;On quote&quot; for those. Every visa adds the USD service fee automatically.
        </div>
      )}
      <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-5 items-start">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-3 border-b border-slate-100 flex gap-2">
            <input className={field} placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
            <button
              onClick={() => {
                open({ ...VISA_SEED_DEFAULTS, slug: "", name: "", sort: (list.length + 1) * 10 }, true);
              }}
              className="shrink-0 px-3 rounded-lg bg-[#4DA3E8] text-white text-[12px] font-semibold border-none cursor-pointer"
            >
              + Add
            </button>
          </div>
          <ul className="max-h-[70vh] overflow-auto">
            {shown.map((c) => {
              const missing = c.types.some((t) => !t.fee);
              return (
                <li key={c.slug}>
                  <button
                    onClick={() => {
                      open(JSON.parse(JSON.stringify(c)), false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left border-none cursor-pointer border-b border-slate-50 ${edit?.slug === c.slug ? "bg-[#EBF5FF]" : "bg-white hover:bg-slate-50"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={flagUrl(c.flag, 40)} alt="" className="w-6 h-4 object-cover rounded-sm" />
                    <span className={`flex-1 text-[13px] ${c.active ? "text-[#1E293B]" : "text-slate-400 line-through"}`}>{c.name}</span>
                    {c.popular && <span className="text-[10px] text-[#4DA3E8] font-semibold">★</span>}
                    {missing && <span className="w-2 h-2 rounded-full bg-amber-400" title="Fees missing" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          {!edit ? (
            <p className="text-sm text-slate-400 py-10 text-center">Pick a country to edit its fees, processing time and documents.</p>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="lg:col-span-2">
                  <label className={lbl}>Country name</label>
                  <input className={field} value={edit.name} onChange={(e) => upd({ name: e.target.value })} />
                </div>
                <div>
                  <label className={lbl}>URL slug {isNew ? "" : "(fixed)"}</label>
                  <input
                    className={field}
                    value={edit.slug}
                    disabled={!isNew}
                    placeholder="e.g. portugal"
                    onChange={(e) => upd({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
                  />
                </div>
                <div>
                  <label className={lbl}>Flag code (2 letters)</label>
                  <input className={field} value={edit.flag} maxLength={2} onChange={(e) => upd({ flag: e.target.value.toLowerCase() })} />
                </div>
                <div>
                  <label className={lbl}>Region</label>
                  <select className={field} value={edit.region} onChange={(e) => upd({ region: e.target.value as VisaCountry["region"] })}>
                    {REGIONS.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lbl}>Visa kind</label>
                  <select className={field} value={edit.kind} onChange={(e) => upd({ kind: e.target.value as VisaKind })}>
                    {(Object.keys(KIND_INFO) as VisaKind[]).map((k) => <option key={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lbl}>Processing time</label>
                  <input className={field} value={edit.processing} onChange={(e) => upd({ processing: e.target.value })} placeholder="3–5 working days" />
                </div>
                <div className="sm:col-span-2 lg:col-span-4">
                  <label className={lbl}>Timing details (shown on the country page)</label>
                  <input className={field} value={edit.processingNote ?? ""} onChange={(e) => upd({ processingNote: e.target.value || undefined })} />
                </div>
                <div>
                  <label className={lbl}>Sort order</label>
                  <input className={field} type="number" value={edit.sort} onChange={(e) => upd({ sort: Number(e.target.value) || 0 })} />
                </div>
              </div>

              <div className="flex flex-wrap gap-5 text-[13px]">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={edit.active} onChange={(e) => upd({ active: e.target.checked })} /> Show on website</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={edit.popular} onChange={(e) => upd({ popular: e.target.checked })} /> Popular</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={edit.urgent} onChange={(e) => upd({ urgent: e.target.checked })} /> Offer urgent</label>
                <label className="flex items-center gap-2">
                  Service fee (USD)
                  <input className={`${field} w-[90px]`} value={edit.serviceFeeUsd} onChange={(e) => upd({ serviceFeeUsd: num(e.target.value) ?? SERVICE_FEE_USD })} />
                </label>
                {edit.urgent && (
                  <label className="flex items-center gap-2">
                    Urgent extra (USD)
                    <input className={`${field} w-[90px]`} value={edit.urgentFeeUsd ?? ""} placeholder="quote" onChange={(e) => upd({ urgentFeeUsd: num(e.target.value) })} />
                  </label>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[13px] font-bold text-[#1E293B]">Visa types & official government fees (per traveller)</div>
                  <button
                    onClick={() => upd({ types: [...edit.types, { name: "New visa type", purpose: "", fee: null }] })}
                    className="text-[12px] font-semibold text-[#2B7CC4] bg-transparent border-none cursor-pointer"
                  >
                    + Add type
                  </button>
                </div>
                <div className="space-y-3">
                  {edit.types.map((t, i) => (
                    <div key={i} className="rounded-lg border border-slate-200 p-3 grid grid-cols-2 lg:grid-cols-6 gap-2.5">
                      <div className="col-span-2">
                        <label className={lbl}>Name</label>
                        <input className={field} value={t.name} onChange={(e) => updType(i, { name: e.target.value })} />
                      </div>
                      <div className="col-span-2 lg:col-span-4">
                        <label className={lbl}>Who it&apos;s for</label>
                        <input className={field} value={t.purpose} onChange={(e) => updType(i, { purpose: e.target.value })} />
                      </div>
                      <div>
                        <label className={lbl}>Govt. fee (blank = quote)</label>
                        <input
                          className={field}
                          value={t.fee?.amount ?? ""}
                          placeholder="—"
                          onChange={(e) => {
                            const amount = num(e.target.value);
                            updType(i, { fee: amount === null ? null : { amount, currency: t.fee?.currency || "USD" } });
                          }}
                        />
                      </div>
                      <div>
                        <label className={lbl}>Currency</label>
                        <input
                          className={field}
                          value={t.fee?.currency ?? "USD"}
                          maxLength={3}
                          disabled={!t.fee}
                          onChange={(e) => t.fee && updType(i, { fee: { ...t.fee, currency: e.target.value.toUpperCase() } })}
                        />
                      </div>
                      <div>
                        <label className={lbl}>Validity</label>
                        <input className={field} value={t.validity ?? ""} onChange={(e) => updType(i, { validity: e.target.value || undefined })} />
                      </div>
                      <div>
                        <label className={lbl}>Stay</label>
                        <input className={field} value={t.stay ?? ""} onChange={(e) => updType(i, { stay: e.target.value || undefined })} />
                      </div>
                      <div>
                        <label className={lbl}>Entries</label>
                        <input className={field} value={t.entries ?? ""} onChange={(e) => updType(i, { entries: e.target.value || undefined })} />
                      </div>
                      <div className="col-span-2 lg:col-span-4">
                        <label className={lbl}>Fee note (extra charges, child rate…)</label>
                        <input className={field} value={t.feeNote ?? ""} onChange={(e) => updType(i, { feeNote: e.target.value || undefined })} />
                      </div>
                      <div className="col-span-2 flex items-end justify-between gap-2">
                        <span className="text-[12px] text-slate-500 pb-2">
                          {t.fee ? `${fmtMoney(t.fee.amount, t.fee.currency)} + ${usd(edit.serviceFeeUsd)}` : "Govt. fee on quote"}
                        </span>
                        {edit.types.length > 1 && (
                          <button
                            onClick={() => upd({ types: edit.types.filter((_, j) => j !== i) })}
                            className="text-[12px] text-red-500 bg-transparent border-none cursor-pointer pb-2"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="lg:col-span-2">
                  <label className={lbl}>
                    Documents checklist — start a group with <code>## Group name</code>, then one document per line as{" "}
                    <code>- Document :: details</code>
                  </label>
                  <textarea rows={14} className={`${field} font-mono text-[12px]`} value={docsText} onChange={(e) => setDocsText(e.target.value)} />
                </div>
                <div className="lg:col-span-2">
                  <label className={lbl}>
                    Ways in (routes) — JSON. One route has <code>&quot;main&quot;: true</code>. <code>requiresAny</code> codes: US_VISA,
                    UK_VISA, SCHENGEN_VISA, CANADA_VISA, AUSTRALIA_VISA, NZ_VISA, JAPAN_VISA, IRELAND_VISA, GCC_RESIDENCE,
                    US_RESIDENCE, UK_RESIDENCE, EU_RESIDENCE. Leave empty for a single standard route.
                  </label>
                  <textarea rows={12} className={`${field} font-mono text-[12px]`} value={routesText} onChange={(e) => setRoutesText(e.target.value)} />
                </div>
                <div>
                  <label className={lbl}>Fallback documents (one per line — used only if the checklist above is empty)</label>
                  <textarea rows={6} className={field} value={edit.documents.join("\n")} onChange={(e) => upd({ documents: lines(e.target.value) })} />
                </div>
                <div>
                  <label className={lbl}>Important notes (one per line — shown in a yellow box)</label>
                  <textarea rows={8} className={field} value={edit.notes.join("\n")} onChange={(e) => upd({ notes: lines(e.target.value) })} />
                </div>
                <div className="lg:col-span-2">
                  <label className={lbl}>Official sources (one link per line — shown on the page)</label>
                  <textarea rows={3} className={field} value={edit.sources.join("\n")} onChange={(e) => upd({ sources: lines(e.target.value) })} />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={save}
                  disabled={saving || !edit.name || !edit.slug || !tableExists}
                  className="px-6 py-2.5 rounded-lg bg-[#4DA3E8] text-white text-[13px] font-semibold border-none cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save country"}
                </button>
                {!isNew && edit.slug && (
                  <a href={`/visa/${edit.slug}`} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#2B7CC4]">
                    View page ↗
                  </a>
                )}
                {msg && <span className={`text-[12px] ${msg.ok ? "text-emerald-600" : "text-red-500"}`}>{msg.text}</span>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <div className="py-20 flex justify-center">
      <div className="w-8 h-8 border-2 border-[#4DA3E8] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function MigrationNote() {
  return (
    <div className="mb-5 p-5 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">
      The VisaJet tables don&apos;t exist yet. Run <code className="font-mono">supabase/migrations/014_visajet.sql</code> in the Supabase SQL
      editor, then refresh. Until then the website shows the built-in country list, and applications are saved to the CRM.
    </div>
  );
}
