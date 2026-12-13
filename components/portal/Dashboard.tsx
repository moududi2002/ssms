"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { FUNDS, bn, bnDate, money, type IconName } from "@/lib/data";
import { LangSwitch, T, useLang } from "@/lib/i18n";
import {
  ROLES, addDonation, branchName, branchSummary, downloadReceipt, logout, resetDemo, resetPassword,
  submitCollection, usePortal, useSessionUserId, verifyEntries,
  type Entry, type PortalState, type Role, type User,
} from "@/lib/portal";
import { Icon } from "../Icon";
import { Logo } from "../SiteHeader";
import { Modal, useToast } from "../ui";

/* ================= Shared bits ================= */
type Tab = { id: string; bn: string; en: string; icon: IconName };

const TABS: Record<Role, Tab[]> = {
  donor: [
    { id: "overview", bn: "ড্যাশবোর্ড", en: "Dashboard", icon: "chart" },
    { id: "usage", bn: "আমার ফান্ড ব্যবহার", en: "My Fund Usage", icon: "wallet" },
    { id: "history", bn: "লেনদেনের ইতিহাস", en: "Transactions", icon: "file" },
    { id: "profile", bn: "প্রোফাইল", en: "Profile", icon: "user" },
  ],
  executive: [
    { id: "overview", bn: "তহবিল সারসংক্ষেপ", en: "Fund Summary", icon: "chart" },
    { id: "collections", bn: "অনুমোদিত আদায়", en: "Approved Collections", icon: "file" },
    { id: "profile", bn: "প্রোফাইল", en: "Profile", icon: "user" },
  ],
  beneficiary: [
    { id: "overview", bn: "আমার হিসাব", en: "My Account", icon: "chart" },
    { id: "passbook", bn: "ডিজিটাল পাসবুক", en: "Digital Passbook", icon: "book" },
    { id: "profile", bn: "প্রোফাইল", en: "Profile", icon: "user" },
  ],
  collector: [
    { id: "entry", bn: "সাপ্তাহিক কালেকশন শিট", en: "Collection Sheet", icon: "collect" },
    { id: "submissions", bn: "আমার জমাকৃত এন্ট্রি", en: "My Submissions", icon: "file" },
    { id: "profile", bn: "প্রোফাইল", en: "Profile", icon: "user" },
  ],
  admin: [
    { id: "verify", bn: "আদায় যাচাই ও অনুমোদন", en: "Verify Collections", icon: "check" },
    { id: "receipts", bn: "রসিদ ও আদায় ইতিহাস", en: "Receipts", icon: "file" },
    { id: "members", bn: "সদস্য তালিকা", en: "Members", icon: "users" },
    { id: "branches", bn: "শাখাভিত্তিক হিসাব", en: "Branch Summary", icon: "chart" },
    { id: "profile", bn: "প্রোফাইল ও সেটিংস", en: "Profile & Settings", icon: "user" },
  ],
};

function Stat({ label, value, tone = "green", sub }: { label: string; value: string; tone?: "green" | "gold" | "red"; sub?: React.ReactNode }) {
  const border = tone === "gold" ? "border-t-gold" : tone === "red" ? "border-t-danger" : "border-t-brand";
  const color = tone === "red" ? "text-danger" : "text-brand-dark";
  return (
    <div className={`border border-t-[3px] border-line ${border} bg-white p-4`}>
      <div className="text-sm text-muted">{label}</div>
      <div className={`font-head text-[24px] font-bold leading-tight ${color}`}>{value}</div>
      {sub && <div className="mt-1 text-[13px] text-muted">{sub}</div>}
    </div>
  );
}

function Badge({ s }: { s: Entry["status"] }) {
  const map = { pending: ["অপেক্ষমাণ", "border-[#eadbb0] bg-[#f7efd9] text-gold-dark"], approved: ["অনুমোদিত", "border-[#cddccf] bg-brand-soft text-brand"], rejected: ["বাতিল", "border-[#efcfcc] bg-[#fbeceb] text-danger"] } as const;
  const [l, c] = map[s];
  return <span className={`inline-block whitespace-nowrap border px-2 text-xs ${c}`}>{l}</span>;
}

function Panel({ title, children, action }: { title: React.ReactNode; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="mb-6 border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <h3 className="m-0 text-[18px]">{title}</h3>{action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

const Empty = ({ children }: { children: React.ReactNode }) => <div className="border border-dashed border-line p-6 text-center text-muted">{children}</div>;

function BranchTable({ s }: { s: PortalState }) {
  const rows = branchSummary(s);
  const tot = rows.reduce((a, r) => ({ collected: a.collected + r.collected, disbursed: a.disbursed + r.disbursed, outstanding: a.outstanding + r.outstanding, savings: a.savings + r.savings, members: a.members + r.members }), { collected: 0, disbursed: 0, outstanding: 0, savings: 0, members: 0 });
  return (
    <div className="overflow-x-auto">
      <table className="tbl">
        <thead><tr><th>শাখা</th><th className="num">সদস্য</th><th className="num">মোট আদায়</th><th className="num">কর্জে হাসানাহ বিতরণ</th><th className="num">সদস্য সঞ্চয়</th><th className="num">বকেয়া</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}><td>{r.name}</td><td className="num">{bn(r.members)}</td><td className="num">{money(r.collected)}</td><td className="num">{money(r.disbursed)}</td><td className="num">{money(r.savings)}</td><td className="num text-danger">{money(r.outstanding)}</td></tr>
          ))}
          <tr className="font-bold"><td className="!bg-cream">মোট</td><td className="num !bg-cream">{bn(tot.members)}</td><td className="num !bg-cream">{money(tot.collected)}</td><td className="num !bg-cream">{money(tot.disbursed)}</td><td className="num !bg-cream">{money(tot.savings)}</td><td className="num !bg-cream text-danger">{money(tot.outstanding)}</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function Profile({ user }: { user: User }) {
  const { t } = useLang();
  const toast = useToast();
  const [a, setA] = useState(""); const [b, setB] = useState(""); const [c, setC] = useState("");
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (a !== user.password) return toast(t("বর্তমান পাসওয়ার্ড সঠিক নয়", "Current password is wrong"), "err");
    if (b.length < 6) return toast(t("নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের", "Min 6 characters"), "err");
    if (b !== c) return toast(t("দুটি পাসওয়ার্ড মিলছে না", "Passwords don't match"), "err");
    resetPassword(user.id, b); setA(""); setB(""); setC("");
    toast(t("পাসওয়ার্ড পরিবর্তন হয়েছে", "Password updated"));
  };
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title={<T bn="সদস্য তথ্য" en="Member info" />}>
        <table className="tbl text-[15px]"><tbody>
          <tr><th className="w-40">নাম</th><td>{user.name}</td></tr>
          <tr><th>সদস্য আইডি</th><td>{user.memberId}</td></tr>
          <tr><th>মোবাইল</th><td>{bn(user.id)}</td></tr>
          <tr><th>সদস্যপদ</th><td>{user.memberType}</td></tr>
          <tr><th>রোল</th><td>{ROLES.find((r) => r.id === user.role)?.bn}</td></tr>
        </tbody></table>
      </Panel>
      <Panel title={<T bn="পাসওয়ার্ড পরিবর্তন" en="Change password" />}>
        <form onSubmit={save}>
          <label className="label">বর্তমান পাসওয়ার্ড</label><input type="password" value={a} onChange={(e) => setA(e.target.value)} className="input mb-3" />
          <label className="label">নতুন পাসওয়ার্ড</label><input type="password" value={b} onChange={(e) => setB(e.target.value)} className="input mb-3" />
          <label className="label">আবার লিখুন</label><input type="password" value={c} onChange={(e) => setC(e.target.value)} className="input mb-4" />
          <button className="btn"><T bn="সেভ করুন" en="Save" /></button>
        </form>
      </Panel>
    </div>
  );
}

/* ================= Donor ================= */
function DonorView({ s, user, tab }: { s: PortalState; user: User; tab: string }) {
  const { t } = useLang();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState("1000");
  const [fund, setFund] = useState(FUNDS[1].bn);
  const [method, setMethod] = useState("বিকাশ");
  const mine = s.donations.filter((d) => d.userId === user.id);
  const total = mine.reduce((a, d) => a + d.amount, 0);
  const year = mine.filter((d) => d.date.startsWith("2026")).reduce((a, d) => a + d.amount, 0);
  const u = user.usage ?? { projects: 0, qard: 0, reserve: 0 };
  const usage = [
    { bn: "আয়বর্ধক খাতে বিনিয়োগ", en: "Invested in Halal Projects", note: "→ মুরগির খামার প্রকল্প – আলমপুর শাখা", v: u.projects, icon: "chart" as const },
    { bn: "মানবিক ও কর্জে হাসানাহ", en: "Qard-e-Hasanah Disbursed", note: "→ ক্ষুদ্র ব্যবসায়ী সহায়তা – সাভার শাখা", v: u.qard, icon: "hand" as const },
    { bn: "অব্যবহৃত / রিজার্ভ তহবিল", en: "Reserved Fund", note: "→ পরবর্তী প্রকল্পের জন্য সংরক্ষিত", v: u.reserve, icon: "wallet" as const },
  ];
  const sumU = usage.reduce((a, x) => a + x.v, 0) || 1;

  const give = () => {
    const n = Number(amt);
    if (!n || n < 10) return toast(t("সর্বনিম্ন ৳১০", "Minimum ৳10"), "err");
    addDonation(user.id, n, fund, method);
    setOpen(false);
    toast(t(`${money(n)} দান যোগ হয়েছে (ডেমো)। ফান্ড ব্যবহার হালনাগাদ হয়েছে।`, "Donation added (demo)."));
  };

  const History = (
    <div className="overflow-x-auto">
      <table className="tbl">
        <thead><tr><th>তারিখ</th><th>বিবরণ / তহবিল</th><th>মাধ্যম</th><th className="num">পরিমাণ</th></tr></thead>
        <tbody>{mine.map((d) => <tr key={d.id}><td className="whitespace-nowrap">{bnDate(d.date)}</td><td>{d.fund}</td><td>{d.method}</td><td className="num">{money(d.amount)}</td></tr>)}</tbody>
      </table>
    </div>
  );

  const UsageBlock = (
    <ul>
      {usage.map((x) => (
        <li key={x.bn} className="border-b border-[#eee] py-3 last:border-0">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brand-soft text-brand"><Icon name={x.icon} className="h-4 w-4" /></span>
            <div className="flex-1">
              <div className="flex justify-between gap-2"><b>{x.bn}</b><b className="text-brand">{money(x.v)}</b></div>
              <small className="block text-muted">({x.en}) {x.note}</small>
              <div className="mt-1.5 h-2 bg-[#eee]"><div className="h-2 bg-brand" style={{ width: (x.v / sumU) * 100 + "%" }} /></div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {tab === "overview" && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <Stat label="মোট জমার পরিমাণ" value={money(total)} sub={<button className="font-semibold text-brand" onClick={() => setOpen(true)}>+ নতুন দান করুন</button>} />
            <Stat label="এ বছরের দান (২০২৬)" value={money(year)} tone="gold" sub="রসিদ দেখুন: লেনদেনের ইতিহাস" />
            <Stat label="সদস্যপদ" value="আজীবন" sub={user.memberId} />
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title={<T bn="আমার তহবিল ব্যবহার ট্র্যাকিং" en="My Fund Usage" />}>{UsageBlock}</Panel>
            <Panel title={<T bn="সাম্প্রতিক লেনদেন" en="Recent Transactions" />}>{History}</Panel>
          </div>
        </>
      )}
      {tab === "usage" && <Panel title={<T bn="আমার তহবিল ব্যবহার ট্র্যাকিং" en="My Fund Usage" />} action={<button className="btn btn-gold btn-sm" onClick={() => setOpen(true)}>+ নতুন দান</button>}>{UsageBlock}<p className="mb-0 mt-3 text-[13.5px] text-muted">গোপনীয়তার স্বার্থে উপকারভোগীর ব্যক্তিগত তথ্য প্রকাশ না করে শুধু শাখা ও প্রকল্প স্তরে ট্র্যাকিং দেখানো হয়।</p></Panel>}
      {tab === "history" && <Panel title={<T bn="লেনদেনের ইতিহাস" en="Transaction History" />} action={<button className="btn btn-line btn-sm" onClick={() => window.print()}>প্রিন্ট</button>}>{History}</Panel>}

      <Modal open={open} onClose={() => setOpen(false)} title="নতুন দান (ডেমো)" footer={<button className="btn btn-gold btn-sm" onClick={give}>দান নিশ্চিত করুন</button>}>
        <label className="label">পরিমাণ (৳)</label>
        <input type="number" value={amt} onChange={(e) => setAmt(e.target.value)} className="input mb-3" />
        <label className="label">তহবিল</label>
        <select value={fund} onChange={(e) => setFund(e.target.value)} className="input mb-3">{FUNDS.map((f) => <option key={f.id}>{f.bn}</option>)}</select>
        <label className="label">মাধ্যম</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)} className="input">{["বিকাশ", "নগদ", "রকেট", "কার্ড", "ব্যাংক"].map((m) => <option key={m}>{m}</option>)}</select>
        <p className="mb-0 mt-3 text-sm text-muted">দানের ৭০% আয়বর্ধক প্রকল্পে, ২০% কর্জে হাসানাহতে ও ১০% রিজার্ভে বরাদ্দ হবে (ডেমো নিয়ম)।</p>
      </Modal>
    </>
  );
}

/* ================= Executive ================= */
function ExecutiveView({ s, tab }: { s: PortalState; tab: string }) {
  const rows = branchSummary(s);
  const collected = rows.reduce((a, r) => a + r.collected, 0);
  const disbursed = rows.reduce((a, r) => a + r.disbursed, 0);
  const outstanding = rows.reduce((a, r) => a + r.outstanding, 0);
  const approved = s.entries.filter((e) => e.status === "approved");
  if (tab === "collections") return <Panel title="অনুমোদিত আদায় (সর্বশেষ)"><EntryTable s={s} entries={approved} showReceipt /></Panel>;
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="মোট আদায়" value={money(collected)} />
        <Stat label="কর্জে হাসানাহ বিতরণ" value={money(disbursed)} tone="gold" />
        <Stat label="মোট বকেয়া" value={money(outstanding)} tone="red" />
        <Stat label="অপেক্ষমাণ যাচাই" value={bn(s.entries.filter((e) => e.status === "pending").length) + "টি"} />
      </div>
      <Panel title="ব্রাঞ্চভিত্তিক তহবিল আবর্তন ও ফান্ড ট্র্যাকিং"><BranchTable s={s} /></Panel>
    </>
  );
}

/* ================= Entry table (shared) ================= */
function EntryTable({ s, entries: raw, showReceipt = false, select }: { s: PortalState; entries: Entry[]; showReceipt?: boolean; select?: { ids: string[]; set: (ids: string[]) => void } }) {
  if (!raw.length) return <Empty>কোনো এন্ট্রি নেই</Empty>;
  const entries = [...raw].sort((a, b) => b.date.localeCompare(a.date)); // নতুন এন্ট্রি উপরে
  const ben = (id: string) => s.beneficiaries.find((b) => b.id === id);
  const all = select && entries.every((e) => select.ids.includes(e.id));
  return (
    <div className="overflow-x-auto">
      <table className="tbl">
        <thead><tr>
          {select && <th className="w-8"><input type="checkbox" aria-label="সব নির্বাচন" checked={!!all} onChange={() => select.set(all ? [] : entries.map((e) => e.id))} /></th>}
          <th>তারিখ</th><th>সদস্য</th><th>শাখা / কেন্দ্র</th><th className="num">সঞ্চয়</th><th className="num">কিস্তি</th><th className="num">মোট</th><th>স্ট্যাটাস</th>{showReceipt && <th>রসিদ</th>}
        </tr></thead>
        <tbody>
          {entries.map((e) => {
            const b = ben(e.benId);
            return (
              <tr key={e.id}>
                {select && <td><input type="checkbox" aria-label="নির্বাচন" checked={select.ids.includes(e.id)} onChange={() => select.set(select.ids.includes(e.id) ? select.ids.filter((x) => x !== e.id) : [...select.ids, e.id])} /></td>}
                <td className="whitespace-nowrap">{bnDate(e.date)}</td>
                <td>{b?.name}<small className="block text-muted">{e.benId}</small></td>
                <td className="text-sm">{b ? branchName(s, b.branch) : ""}<small className="block text-muted">{b?.center}</small></td>
                <td className="num">{money(e.saving)}</td><td className="num">{money(e.inst)}</td><td className="num font-semibold">{money(e.saving + e.inst)}</td>
                <td><Badge s={e.status} /></td>
                {showReceipt && <td className="whitespace-nowrap">{e.receiptNo ? <button className="btn btn-line btn-sm" onClick={() => downloadReceipt(s, e)}>⬇ {e.receiptNo}</button> : "—"}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ================= Beneficiary ================= */
function BeneficiaryView({ s, user, tab }: { s: PortalState; user: User; tab: string }) {
  const b = s.beneficiaries.find((x) => x.id === user.benId);
  if (!b) return <Empty>সদস্য তথ্য পাওয়া যায়নি</Empty>;
  const entries = s.entries.filter((e) => e.benId === b.id);
  const due = b.loan - b.paid;
  const pct = Math.round((b.paid / b.loan) * 100);
  const weeksLeft = Math.ceil(due / b.weeklyInst);
  const pending = entries.filter((e) => e.status === "pending");

  const Passbook = (
    <EntryTable s={s} entries={entries} showReceipt />
  );

  if (tab === "passbook") return <Panel title="ডিজিটাল পাসবুক" action={<button className="btn btn-line btn-sm" onClick={() => window.print()}>প্রিন্ট</button>}>{Passbook}</Panel>;
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="আমার সঞ্চয়" value={money(b.savings)} sub={`সাপ্তাহিক ${money(b.weeklySaving)}`} />
        <Stat label="কিস্তি পরিশোধ" value={money(b.paid)} tone="gold" sub={`সাপ্তাহিক কিস্তি ${money(b.weeklyInst)}`} />
        <Stat label="বকেয়া" value={money(due)} tone="red" sub={due > 0 ? `আনুমানিক ${bn(weeksLeft)} সপ্তাহ বাকি` : "সম্পূর্ণ পরিশোধিত"} />
        <Stat label="মোট কর্জে হাসানাহ" value={money(b.loan)} sub="সুদ ৳০ · সার্ভিস চার্জ ৳০" />
      </div>
      {pending.length > 0 && <div className="mb-4 border border-[#eadbb0] bg-[#fbf6e8] px-4 py-2.5 text-[15px] text-[#6b531a]">{bn(pending.length)}টি জমা অ্যাডমিন যাচাইয়ের অপেক্ষায় আছে। অনুমোদনের পর পাসবুকে যোগ হবে।</div>}
      <Panel title="ঋণ পরিশোধের অগ্রগতি">
        <div className="mb-1 flex justify-between text-sm"><span>পরিশোধিত {bn(pct)}%</span><span>{money(b.paid)} / {money(b.loan)}</span></div>
        <div className="h-4 border border-line bg-[#f2f0e8]"><div className="h-full bg-brand transition-all" style={{ width: pct + "%" }} /></div>
        <p className="mb-0 mt-3 text-sm text-muted">শাখা: {branchName(s, b.branch)} · {b.center} · সদস্য আইডি: {b.id}</p>
      </Panel>
      <Panel title="সাম্প্রতিক জমা">{Passbook}</Panel>
    </>
  );
}

/* ================= Collector ================= */
function CollectorView({ s, user, tab }: { s: PortalState; user: User; tab: string }) {
  const [branch, setBranch] = useState(user.branch ?? s.branches[0].id);
  const centers = useMemo(() => s.branches.find((b) => b.id === branch)?.centers ?? [], [s, branch]);
  const [centerPick, setCenter] = useState("");
  const center = centers.includes(centerPick) ? centerPick : centers[0] ?? "";
  const mine = s.entries.filter((e) => e.collector === user.id);

  if (tab === "submissions") return <Panel title="আমার জমাকৃত এন্ট্রি"><EntryTable s={s} entries={mine} /></Panel>;

  return (
    <>
      <Panel title="১. ব্রাঞ্চ ও কেন্দ্র নির্বাচন">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">ব্রাঞ্চ (Branch)</label><select value={branch} onChange={(e) => setBranch(e.target.value)} className="input">{s.branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
          <div><label className="label">কেন্দ্র (Center)</label><select value={center} onChange={(e) => setCenter(e.target.value)} className="input">{centers.map((c) => <option key={c}>{c}</option>)}</select></div>
        </div>
      </Panel>
      {/* key বদলালে শিট নতুন করে ডিফল্ট মান নিয়ে মাউন্ট হয় */}
      <CollectionSheet key={`${branch}|${center}|${s.entries.length}`} s={s} user={user} branch={branch} center={center} />
    </>
  );
}

function CollectionSheet({ s, user, branch, center }: { s: PortalState; user: User; branch: string; center: string }) {
  const toast = useToast();
  const members = s.beneficiaries.filter((b) => b.branch === branch && b.center === center);
  const [rows, setRows] = useState<Record<string, { on: boolean; saving: string; inst: string }>>(() => {
    const r: Record<string, { on: boolean; saving: string; inst: string }> = {};
    members.forEach((m) => { r[m.id] = { on: true, saving: String(m.weeklySaving), inst: String(Math.min(m.weeklyInst, m.loan - m.paid)) }; });
    return r;
  });
  const [confirm, setConfirm] = useState(false);

  const selected = members.filter((m) => rows[m.id]?.on);
  const total = selected.reduce((a, m) => a + (Number(rows[m.id].saving) || 0) + (Number(rows[m.id].inst) || 0), 0);

  const doSubmit = () => {
    const payload = selected.map((m) => ({ benId: m.id, saving: Number(rows[m.id].saving) || 0, inst: Number(rows[m.id].inst) || 0 })).filter((r) => r.saving + r.inst > 0);
    if (!payload.length) return toast("কমপক্ষে একজন সদস্যের আদায় দিন", "err");
    submitCollection(user.id, payload);
    setConfirm(false);
    toast(`${bn(payload.length)}টি এন্ট্রি জমা হয়েছে — অ্যাডমিন যাচাইয়ের অপেক্ষায়`);
  };

  return (
    <>
      <Panel title="২. সাপ্তাহিক সঞ্চয় ও কিস্তি এন্ট্রি" action={<span className="text-sm text-muted">সদস্য: {bn(members.length)} জন</span>}>
        {!members.length ? <Empty>এই কেন্দ্রে কোনো সদস্য নেই</Empty> : (
          <>
            <div className="overflow-x-auto">
              <table className="tbl">
                <thead><tr><th className="w-8">✓</th><th>সদস্য</th><th className="num">বকেয়া</th><th>সঞ্চয় (৳)</th><th>কিস্তি (৳)</th></tr></thead>
                <tbody>
                  {members.map((m) => {
                    const r = rows[m.id];
                    if (!r) return null;
                    const set = (k: "saving" | "inst" | "on", v: string | boolean) => setRows({ ...rows, [m.id]: { ...r, [k]: v } });
                    return (
                      <tr key={m.id} className={r.on ? "" : "opacity-50"}>
                        <td><input type="checkbox" aria-label="উপস্থিত" checked={r.on} onChange={(e) => set("on", e.target.checked)} /></td>
                        <td>{m.name}<small className="block text-muted">{m.id}</small></td>
                        <td className="num text-danger">{money(m.loan - m.paid)}</td>
                        <td><input type="number" min={0} disabled={!r.on} value={r.saving} onChange={(e) => set("saving", e.target.value)} className="input !w-24 !py-1" /></td>
                        <td><input type="number" min={0} disabled={!r.on} value={r.inst} onChange={(e) => set("inst", e.target.value)} className="input !w-24 !py-1" /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <div>নির্বাচিত: <b>{bn(selected.length)} জন</b> · মোট আদায়: <b className="font-head text-xl text-brand">{money(total)}</b></div>
              <button className="btn btn-gold" disabled={!selected.length} onClick={() => setConfirm(true)}>সাবমিট করুন</button>
            </div>
          </>
        )}
      </Panel>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="জমা নিশ্চিত করুন" footer={<><button className="btn btn-line btn-sm" onClick={() => setConfirm(false)}>বাতিল</button><button className="btn btn-sm" onClick={doSubmit}>নিশ্চিত করুন</button></>}>
        <p>{branchName(s, branch)} · {center}</p>
        <p className="m-0">{bn(selected.length)} জন সদস্যের মোট <b>{money(total)}</b> আদায় অ্যাডমিন যাচাইয়ের জন্য পাঠানো হবে।</p>
      </Modal>
    </>
  );
}

/* ================= Admin ================= */
function AdminView({ s, user, tab }: { s: PortalState; user: User; tab: string }) {
  const toast = useToast();
  const [ids, setIds] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const pending = s.entries.filter((e) => e.status === "pending");
  const done = s.entries.filter((e) => e.status !== "pending");
  const pendingTotal = pending.reduce((a, e) => a + e.saving + e.inst, 0);
  const sel = ids.filter((id) => pending.some((p) => p.id === id));

  const act = (approve: boolean) => {
    if (!sel.length) return toast("প্রথমে এন্ট্রি নির্বাচন করুন", "err");
    verifyEntries(sel, approve, user.name);
    toast(approve ? `${bn(sel.length)}টি আদায় অনুমোদিত — পাসবুক আপডেট ও এসএমএস (ডেমো) পাঠানো হয়েছে` : `${bn(sel.length)}টি এন্ট্রি বাতিল করা হয়েছে`, approve ? "ok" : "info");
    setIds([]);
  };

  if (tab === "receipts") return <Panel title="রসিদ ও আদায় ইতিহাস"><EntryTable s={s} entries={done} showReceipt /></Panel>;
  if (tab === "branches") return <Panel title="শাখাভিত্তিক হিসাব"><BranchTable s={s} /></Panel>;
  if (tab === "members") {
    const list = s.beneficiaries.filter((b) => !q || b.name.includes(q) || b.id.includes(q));
    return (
      <Panel title="কর্জে হাসানাহ সদস্য তালিকা" action={<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম / আইডি" className="input !w-48 !py-1" />}>
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead><tr><th>আইডি</th><th>নাম</th><th>শাখা / কেন্দ্র</th><th className="num">ঋণ</th><th className="num">পরিশোধ</th><th className="num">বকেয়া</th><th className="num">সঞ্চয়</th></tr></thead>
            <tbody>{list.map((b) => <tr key={b.id}><td>{b.id}</td><td>{b.name}</td><td className="text-sm">{branchName(s, b.branch)} · {b.center}</td><td className="num">{money(b.loan)}</td><td className="num">{money(b.paid)}</td><td className="num text-danger">{money(b.loan - b.paid)}</td><td className="num">{money(b.savings)}</td></tr>)}</tbody>
          </table>
        </div>
      </Panel>
    );
  }
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="অপেক্ষমাণ এন্ট্রি" value={bn(pending.length) + "টি"} tone="gold" />
        <Stat label="অপেক্ষমাণ আদায়ের পরিমাণ" value={money(pendingTotal)} />
        <Stat label="মোট অনুমোদিত রসিদ" value={bn(s.entries.filter((e) => e.status === "approved").length) + "টি"} />
      </div>
      <Panel
        title="৩. অ্যাডমিন যাচাই ও অনুমোদন"
        action={<div className="flex gap-2"><button className="btn btn-red btn-sm" disabled={!sel.length} onClick={() => act(false)}>বাতিল</button><button className="btn btn-sm" disabled={!sel.length} onClick={() => act(true)}>✓ অনুমোদন ({bn(sel.length)})</button></div>}
      >
        {pending.length ? <EntryTable s={s} entries={pending} select={{ ids: sel, set: setIds }} /> : <Empty>যাচাইয়ের জন্য কোনো এন্ট্রি অপেক্ষমাণ নেই। মাঠকর্মী অ্যাকাউন্ট থেকে নতুন কালেকশন জমা দিয়ে দেখুন।</Empty>}
      </Panel>
    </>
  );
}

/* ================= Shell ================= */
const noopSub = () => () => {};
export function Dashboard() {
  const { t } = useLang();
  const router = useRouter();
  const toast = useToast();
  const s = usePortal();
  const uid = useSessionUserId();
  const ready = useSyncExternalStore(noopSub, () => true, () => false);
  const [tabPick, setTab] = useState("");
  const [resetOpen, setResetOpen] = useState(false);

  const user = s?.users.find((u) => u.id === uid) ?? null;

  useEffect(() => {
    if (ready && !uid) router.replace("/portal");
  }, [ready, uid, router]);


  if (!ready || !s || !user) {
    return <div className="flex min-h-screen items-center justify-center bg-cream text-muted"><T bn="লোড হচ্ছে…" en="Loading…" /></div>;
  }

  const tabs = TABS[user.role];
  const tab = tabs.some((x) => x.id === tabPick) ? tabPick : tabs[0].id;
  const role = ROLES.find((r) => r.id === user.role)!;
  const pendingCount = s.entries.filter((e) => e.status === "pending").length;
  const doLogout = () => { logout(); toast(t("লগআউট সম্পন্ন", "Logged out"), "info"); router.replace("/portal"); };

  return (
    <div className="min-h-screen bg-cream">
      {/* Portal header */}
      <header className="no-print border-b-[3px] border-gold bg-brand text-white">
        <div className="mx-auto flex max-w-[1300px] items-center gap-3 px-4 py-2.5">
          <Link href="/" className="flex items-center gap-2.5 text-white hover:text-white">
            <Logo size={44} />
            <span className="hidden leading-tight sm:block"><b className="block font-head">Social Solvency Human Society</b><small className="text-[#cfe0d4]">সদস্য পোর্টাল</small></span>
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <LangSwitch dark />
            <div className="hidden text-right leading-tight md:block"><b className="block text-[15px]">{user.name}</b><small className="text-[#cfe0d4]">{t(role.bn, role.en)}</small></div>
            <button onClick={doLogout} className="inline-flex items-center gap-1.5 border border-white/40 px-3 py-1 text-sm hover:bg-white hover:text-brand"><Icon name="logout" className="h-4 w-4" /> <T bn="লগআউট" en="Logout" /></button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1300px] gap-6 px-4 py-6 lg:grid-cols-[250px_1fr]">
        <aside className="no-print">
          <div className="mb-4 hidden border border-line bg-white p-4 text-center lg:block">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-brand font-head text-2xl text-white">{user.name.replace("মোঃ ", "").slice(0, 1)}</div>
            <b className="block">{user.name}</b>
            <small className="block text-muted">ID: {user.memberId}</small>
            <span className="mt-1.5 inline-block border border-[#cddccf] bg-brand-soft px-2 text-xs text-brand">{user.memberType}</span>
          </div>
          <nav className="flex gap-1 overflow-x-auto border border-line bg-white lg:block lg:overflow-visible">
            {tabs.map((x) => (
              <button key={x.id} onClick={() => setTab(x.id)} className={`flex flex-none items-center gap-2.5 whitespace-nowrap px-4 py-2.5 text-left text-[15px] lg:w-full lg:border-b lg:border-[#eee] ${tab === x.id ? "bg-brand text-white lg:shadow-[inset_4px_0_0_var(--color-gold)]" : "text-[#333] hover:bg-brand-soft"}`}>
                <Icon name={x.icon} className="h-4 w-4" /> {t(x.bn, x.en)}
                {x.id === "verify" && pendingCount > 0 && <span className="ml-auto rounded-full bg-gold px-2 text-xs text-white">{bn(pendingCount)}</span>}
              </button>
            ))}
          </nav>
          <div className="mt-4 hidden border border-line bg-white p-3 text-[13px] text-muted lg:block">
            <b className="text-brand-dark">ডেমো মোড</b> — সব তথ্য এই ব্রাউজারে সংরক্ষিত।
            <button onClick={() => setResetOpen(true)} className="mt-2 block font-semibold text-danger">ডেমো ডাটা রিসেট</button>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-brand pb-2">
            <div>
              <small className="text-muted">{t(role.bn, role.en)}</small>
              <h1 className="m-0 text-[24px]">{t(tabs.find((x) => x.id === tab)?.bn ?? "", tabs.find((x) => x.id === tab)?.en)}</h1>
            </div>
            <span className="text-sm text-muted lg:hidden">{user.name}</span>
          </div>

          {tab === "profile" ? (
            <>
              <Profile user={user} />
              {user.role === "admin" && (
                <Panel title="সিস্টেম সেটিংস (ডেমো)">
                  <p>ডেমো ডাটা রিসেট করলে সব এন্ট্রি, অনুমোদন, দান ও পাসওয়ার্ড প্রাথমিক অবস্থায় ফিরে যাবে।</p>
                  <button className="btn btn-red" onClick={() => setResetOpen(true)}>ডেমো ডাটা রিসেট</button>
                </Panel>
              )}
            </>
          ) : (
            <>
              {user.role === "donor" && <DonorView s={s} user={user} tab={tab} />}
              {user.role === "executive" && <ExecutiveView s={s} tab={tab} />}
              {user.role === "beneficiary" && <BeneficiaryView s={s} user={user} tab={tab} />}
              {user.role === "collector" && <CollectorView s={s} user={user} tab={tab} />}
              {user.role === "admin" && <AdminView s={s} user={user} tab={tab} />}
            </>
          )}
        </main>
      </div>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="ডেমো ডাটা রিসেট" footer={<><button className="btn btn-line btn-sm" onClick={() => setResetOpen(false)}>বাতিল</button><button className="btn btn-red btn-sm" onClick={() => { resetDemo(); setResetOpen(false); toast("ডেমো ডাটা রিসেট হয়েছে", "info"); }}>রিসেট করুন</button></>}>
        সব ডেমো এন্ট্রি, অনুমোদন, দান ও পরিবর্তিত পাসওয়ার্ড মুছে প্রাথমিক অবস্থায় ফিরবে। আপনি কি নিশ্চিত?
      </Modal>
    </div>
  );
}
