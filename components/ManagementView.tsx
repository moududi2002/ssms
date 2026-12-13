"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GROUPS, bn, type Person } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Modal, useHash } from "./ui";

const initials = (name: string) => name.replace("মোঃ ", "").trim().slice(0, 1);

function Node({ t, s, top, gold }: { t: string; s?: string; top?: boolean; gold?: boolean }) {
  return (
    <div className={`relative inline-block min-w-[150px] border-2 px-4 py-2 font-semibold ${top ? "border-brand bg-brand text-white" : gold ? "border-gold bg-white" : "border-brand bg-white"}`}>
      {t}{s && <small className={`block text-[12.5px] font-normal ${top ? "text-[#cfe0d4]" : "text-muted"}`}>{s}</small>}
    </div>
  );
}
const Line = () => <div className="mx-auto h-6 w-0.5 bg-[#9db8a6]" />;

function Organogram() {
  return (
    <div className="overflow-x-auto border border-line bg-white p-5 text-center">
      <div className="min-w-[640px]">
        <Node t="সাধারণ পরিষদ" s="General Assembly (৩২ সদস্য)" top />
        <Line />
        <div className="flex items-start justify-center gap-6">
          <Node t="উপদেষ্টা পরিষদ" s="Advisory Board" gold />
          <div><Node t="কার্যনির্বাহী কমিটি" s="Executive Committee (১১)" top /></div>
          <Node t="অডিট কমিটি" s="Audit Committee" gold />
        </div>
        <Line />
        <Node t="নির্বাহী পরিচালক" s="Executive Director" />
        <Line />
        <div className="mx-[8%] border-t-2 border-[#9db8a6]" />
        <div className="flex justify-center gap-3">
          {[["প্রোগ্রাম বিভাগ", "কর্জে হাসানাহ ও সেবা"], ["হিসাব ও অর্থ বিভাগ", "Accounts & Finance"], ["আইটি ও ডাটা বিভাগ", "Portal & SMS"], ["প্রশাসন বিভাগ", "Admin & HR"]].map(([a, b]) => (
            <div key={a} className="flex flex-col items-center"><div className="h-6 w-0.5 bg-[#9db8a6]" /><Node t={a} s={b} /></div>
          ))}
        </div>
        <Line />
        <Node t="শাখা ব্যবস্থাপক" s="Branch Managers" gold />
        <Line />
        <div className="flex justify-center gap-3">
          <Node t="মাঠকর্মী" s="Field Collectors" />
          <Node t="কেন্দ্র প্রধান" s="Center Leaders" />
          <Node t="উপকারভোগী সদস্য" s="Beneficiaries" />
        </div>
      </div>
    </div>
  );
}

export function ManagementView() {
  const { t } = useLang();
  const hash = useHash();
  const [active, setActive] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [person, setPerson] = useState<Person | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const matched = !!hash && GROUPS.some((g) => g.id === hash);
  const [seen, setSeen] = useState("");
  if (matched && hash !== seen) { setSeen(hash); setActive(hash); }
  useEffect(() => {
    if (matched) setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }, [hash, matched]);

  const group = GROUPS.find((g) => g.id === active);
  const people = useMemo(() => (group?.people ?? []).filter((p) => !q || p.name.includes(q) || p.role.includes(q) || (p.area ?? "").includes(q)), [group, q]);

  const choose = (id: string) => {
    setActive(id); setQ("");
    history.replaceState(null, "", "#" + id);
    setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <>
      <div className="mb-2 border border-line bg-white p-5 md:p-6">
        <h2 className="mb-0.5 text-[24px]"><T bn="ব্যবস্থাপনা কাঠামো" en="Management Structure" /> <span className="font-body text-base font-normal text-muted">(Management)</span></h2>
        <p className="mb-4 text-muted"><T bn="কমিটি ও সাংগঠনিক কাঠামোর বিস্তারিত তালিকা" en="Committees and organizational structure" /></p>
        <div className="grid gap-3">
          {GROUPS.map((g) => (
            <button key={g.id} onClick={() => choose(g.id)} className={`flex w-full items-center gap-4 border bg-white px-4 py-3.5 text-left transition ${active === g.id ? "border-brand shadow-[inset_4px_0_0_var(--color-gold)]" : "border-line hover:border-brand"}`}>
              <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full bg-brand text-white"><Icon name={g.icon} /></span>
              <span>
                <b className="block text-[17px] text-[#222]">{g.en} ({g.bn})</b>
                <small className="text-sm text-muted">{g.people ? `[${bn(g.people.length)} জন] ${g.sub}` : g.sub}</small>
              </span>
              <span className={`ml-auto text-2xl text-[#999] transition-transform ${active === g.id ? "rotate-90 text-brand" : ""}`}>›</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={panel} className="scroll-mt-16 pt-4">
        {!group && <div className="border border-dashed border-line bg-white p-8 text-center text-muted"><T bn="উপরের যেকোনো অপশনে ক্লিক করলে সংশ্লিষ্ট কমিটির বায়োডাটা, ডিরেক্টরি বা চার্ট এখানে দেখা যাবে।" en="Select an option above to view biodata, directory or chart." /></div>}

        {group && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand pb-2">
              <h3 className="m-0 text-[22px]">{t(group.bn, group.en)}</h3>
              {group.people && (
                <div className="flex flex-wrap items-center gap-2">
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("নাম / পদ / এলাকা খুঁজুন", "Search name / role / area")} className="input !w-56 !py-1.5" />
                  <div className="flex border border-line">
                    {(["grid", "table"] as const).map((v) => (
                      <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 text-sm font-semibold ${view === v ? "bg-brand text-white" : "bg-white"}`}>{v === "grid" ? t("কার্ড", "Cards") : t("তালিকা", "Table")}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {group.id === "organogram" && <Organogram />}

            {group.people && people.length === 0 && <div className="border border-dashed border-line bg-white p-8 text-center text-muted"><T bn="কোনো ফলাফল পাওয়া যায়নি" en="No results found" /></div>}

            {group.people && people.length > 0 && view === "grid" && (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {people.map((p, i) => (
                  <button key={i} onClick={() => setPerson(p)} className="border border-line bg-white px-3 pb-4 pt-5 text-center transition hover:border-brand">
                    <div className="mx-auto mb-3 flex h-[86px] w-[86px] items-center justify-center rounded-full border-[3px] border-white bg-brand-soft font-head text-3xl font-bold text-brand shadow-[0_0_0_1px_var(--color-line)]">{initials(p.name)}</div>
                    <b className="block text-[15.5px] text-[#222]">{p.name}</b>
                    <span className="block text-sm text-gold-dark">{p.role}</span>
                    <small className="block text-[13px] text-muted">{p.area}</small>
                  </button>
                ))}
              </div>
            )}

            {group.people && people.length > 0 && view === "table" && (
              <div className="overflow-x-auto">
                <table className="tbl">
                  <thead><tr><th>ক্রম</th><th>নাম</th><th>পদবি</th><th>এলাকা</th><th>মোবাইল</th><th></th></tr></thead>
                  <tbody>
                    {people.map((p, i) => (
                      <tr key={i}><td>{bn(i + 1)}</td><td>{p.name}</td><td>{p.role}</td><td>{p.area}</td><td>{p.phone}</td><td><button className="btn btn-line btn-sm" onClick={() => setPerson(p)}><T bn="বায়োডাটা" en="Bio" /></button></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      <Modal open={!!person} onClose={() => setPerson(null)} title={t("জীবনবৃত্তান্ত", "Bio-data")}>
        {person && (
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="mx-auto flex h-28 w-28 flex-none items-center justify-center rounded-full bg-brand font-head text-4xl text-white">{initials(person.name)}</div>
            <div className="flex-1">
              <h3 className="mb-0 text-xl">{person.name}</h3>
              <div className="mb-3 text-gold-dark">{person.role}</div>
              <table className="tbl mb-3 text-sm">
                <tbody>
                  <tr><th className="w-28">এলাকা</th><td>{person.area}</td></tr>
                  <tr><th>মোবাইল</th><td>{person.phone}</td></tr>
                  <tr><th>সদস্যপদ</th><td>{group ? group.bn : ""}</td></tr>
                </tbody>
              </table>
              <p className="mb-0 text-[15px]">{person.bio}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
