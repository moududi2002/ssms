"use client";

/* ==========================================================
   ডেমো পোর্টাল স্টোর — ব্রাউজারের localStorage-এ সংরক্ষিত।
   প্রকৃত ব্যাকএন্ড (Laravel/Django/Next API) যুক্ত করলে
   শুধু এই ফাইলের ফাংশনগুলো API কলে বদলে দিলেই হবে।
   ========================================================== */

import { useSyncExternalStore } from "react";

export type Role = "donor" | "executive" | "beneficiary" | "collector" | "admin";

export const ROLES: { id: Role; bn: string; en: string }[] = [
  { id: "donor", bn: "দাতা / আজীবন সদস্য", en: "Donor / Life Member" },
  { id: "executive", bn: "কার্যনির্বাহী সদস্য", en: "Executive Member" },
  { id: "beneficiary", bn: "কর্জে হাসানাহ সদস্য", en: "Beneficiary Member" },
  { id: "collector", bn: "মাঠকর্মী (কালেকশন)", en: "Field Collector" },
  { id: "admin", bn: "অ্যাডমিন / হিসাবরক্ষক", en: "Admin / Accountant" },
];

export type User = {
  id: string; // mobile
  password: string;
  role: Role;
  name: string;
  memberId: string;
  memberType?: string;
  benId?: string;
  branch?: string;
  usage?: { projects: number; qard: number; reserve: number };
};

export type Branch = { id: string; name: string; centers: string[]; baseCollected: number; baseDisbursed: number };

export type Beneficiary = {
  id: string; name: string; phone: string; branch: string; center: string;
  loan: number; weeklyInst: number; weeklySaving: number; savings: number; paid: number; startDate: string;
};

export type EntryStatus = "pending" | "approved" | "rejected";
export type Entry = {
  id: string; date: string; benId: string; saving: number; inst: number;
  collector: string; status: EntryStatus; receiptNo?: string; verifiedBy?: string; verifiedAt?: string; note?: string;
};

export type Donation = { id: string; date: string; userId: string; amount: number; fund: string; method: string };

export type PortalState = {
  version: number;
  users: User[];
  branches: Branch[];
  beneficiaries: Beneficiary[];
  entries: Entry[];
  donations: Donation[];
  receiptSeq: number;
};

const KEY = "ssms_portal_v1";
const SESSION_KEY = "ssms_session";

/* ---------------- Seed data ---------------- */
function seed(): PortalState {
  const branches: Branch[] = [
    { id: "alampur", name: "আলমপুর ব্রাঞ্চ", centers: ["কেন্দ্র-০১", "কেন্দ্র-০২"], baseCollected: 352000, baseDisbursed: 280000 },
    { id: "savar", name: "সাভার ব্রাঞ্চ", centers: ["কেন্দ্র-০১", "কেন্দ্র-০২"], baseCollected: 298000, baseDisbursed: 240000 },
    { id: "joypurhat", name: "জয়পুরহাট সদর ব্রাঞ্চ", centers: ["কেন্দ্র-০১"], baseCollected: 185000, baseDisbursed: 129000 },
  ];
  const names = ["রহিমা খাতুন", "আব্দুল করিম", "সালমা বেগম", "মোঃ জসিম উদ্দিন", "নাসরিন আক্তার", "মোঃ বেলাল হোসেন", "শাহানা পারভীন", "মোঃ রুহুল আমিন", "ফাতেমা বেগম", "মোঃ সোহেল রানা", "আমেনা খাতুন", "মোঃ আলমগীর"];
  const places: [string, string][] = [["alampur", "কেন্দ্র-০১"], ["alampur", "কেন্দ্র-০১"], ["alampur", "কেন্দ্র-০১"], ["alampur", "কেন্দ্র-০১"], ["alampur", "কেন্দ্র-০২"], ["alampur", "কেন্দ্র-০২"], ["savar", "কেন্দ্র-০১"], ["savar", "কেন্দ্র-০১"], ["savar", "কেন্দ্র-০২"], ["joypurhat", "কেন্দ্র-০১"], ["joypurhat", "কেন্দ্র-০১"], ["joypurhat", "কেন্দ্র-০১"]];
  const loans = [5000, 10000, 8000, 15000, 6000, 12000, 10000, 20000, 7000, 9000, 5000, 11000];
  const beneficiaries: Beneficiary[] = names.map((name, i) => {
    const loan = loans[i];
    const weeklyInst = Math.round(loan / 25 / 10) * 10;
    const weeks = i === 0 ? 5 : 3 + (i % 6);
    return {
      id: "B-" + (1001 + i), name, phone: "0171" + String(1000000 + i * 7311).slice(0, 7), branch: places[i][0], center: places[i][1],
      loan, weeklyInst, weeklySaving: i === 0 ? 100 : 50, savings: i === 0 ? 500 : weeks * 50, paid: i === 0 ? 1000 : weeks * weeklyInst, startDate: "2026-11-01",
    };
  });
  // demo beneficiary (B-1001): loan 5000, paid 1000 → due 4000, savings 500 (ডিজাইন অনুযায়ী)
  beneficiaries[0].weeklyInst = 200;

  const entries: Entry[] = [];
  const weeks = ["2026-11-08", "2026-11-15", "2026-11-22", "2026-11-29", "2026-12-06"];
  weeks.forEach((d, i) => entries.push({ id: "E-" + (900 + i), date: d, benId: "B-1001", saving: 100, inst: 200, collector: "01711000003", status: "approved", receiptNo: "RCP-" + (5001 + i), verifiedBy: "হিসাবরক্ষক", verifiedAt: d }));
  // admin-এর জন্য অপেক্ষমাণ এন্ট্রি
  ["B-1002", "B-1003", "B-1004"].forEach((b, i) => {
    const ben = beneficiaries.find((x) => x.id === b)!;
    entries.push({ id: "E-" + (950 + i), date: "2026-12-13", benId: b, saving: ben.weeklySaving, inst: ben.weeklyInst, collector: "01711000003", status: "pending" });
  });

  const users: User[] = [
    { id: "01711000001", password: "123456", role: "donor", name: "মোঃ আনিসুর রহমান", memberId: "SSMS-2025-0048", memberType: "আজীবন ও দাতা সদস্য (Life & Donor Member)", usage: { projects: 18000, qard: 5000, reserve: 2500 } },
    { id: "01711000002", password: "123456", role: "beneficiary", name: "রহিমা খাতুন", memberId: "SSMS-QH-1001", memberType: "কর্জে হাসানাহ সদস্য", benId: "B-1001", branch: "alampur" },
    { id: "01711000003", password: "123456", role: "collector", name: "মোঃ তরিকুল ইসলাম", memberId: "SSMS-FC-012", memberType: "মাঠকর্মী", branch: "alampur" },
    { id: "01711000004", password: "123456", role: "admin", name: "মোঃ কামরুজ্জামান", memberId: "SSMS-AC-002", memberType: "হিসাবরক্ষক" },
    { id: "01711000005", password: "123456", role: "executive", name: "মোঃ আব্দুর রহমান", memberId: "SSMS-EC-001", memberType: "সভাপতি, কার্যনির্বাহী কমিটি" },
  ];

  const donations: Donation[] = [
    { id: "D-301", date: "2025-03-10", userId: "01711000001", amount: 10000, fund: "আজীবন সদস্য ফি", method: "ব্যাংক" },
    { id: "D-302", date: "2026-01-15", userId: "01711000001", amount: 5000, fund: "কর্জে হাসানাহ তহবিল", method: "বিকাশ" },
    { id: "D-303", date: "2026-03-20", userId: "01711000001", amount: 3500, fund: "যাকাত তহবিল", method: "বিকাশ" },
    { id: "D-304", date: "2026-06-25", userId: "01711000001", amount: 6600, fund: "সাধারণ তহবিল", method: "নগদ" },
    { id: "D-305", date: "2026-10-05", userId: "01711000001", amount: 400, fund: "শীতবস্ত্র তহবিল", method: "বিকাশ" },
  ];

  return { version: 1, users, branches, beneficiaries, entries, donations, receiptSeq: 5100 };
}

/* ---------------- External store ---------------- */
let state: PortalState | null = null;
const listeners = new Set<() => void>();

function load(): PortalState {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? (JSON.parse(raw) as PortalState) : seed();
  } catch {
    state = seed();
  }
  return state;
}

function emit() { listeners.forEach((l) => l()); }

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) { state = null; l(); }
    if (e.key === SESSION_KEY) l();
  };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

function update(fn: (s: PortalState) => PortalState) {
  state = fn(load());
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  emit();
}

export function usePortal(): PortalState | null {
  return useSyncExternalStore(subscribe, load, () => null);
}

/* ---------------- Session ---------------- */
function readSession(): string | null {
  try { return localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY); } catch { return null; }
}
export function useSessionUserId(): string | null {
  return useSyncExternalStore(subscribe, readSession, () => null);
}

export function login(id: string, password: string, role: Role, remember: boolean): { ok: true; user: User } | { ok: false; error: string } {
  const s = load();
  const user = s.users.find((u) => u.id === id.trim() || u.memberId.toLowerCase() === id.trim().toLowerCase());
  if (!user) return { ok: false, error: "এই মোবাইল নম্বর / সদস্য আইডি দিয়ে কোনো অ্যাকাউন্ট পাওয়া যায়নি।" };
  if (user.password !== password) return { ok: false, error: "পাসওয়ার্ড সঠিক নয়।" };
  if (user.role !== role) {
    const r = ROLES.find((x) => x.id === user.role)!;
    return { ok: false, error: `এই অ্যাকাউন্টের রোল “${r.bn}”। সঠিক রোল নির্বাচন করুন।` };
  }
  try {
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, user.id);
    (remember ? sessionStorage : localStorage).removeItem(SESSION_KEY);
  } catch {}
  emit();
  return { ok: true, user };
}

export function logout() {
  try { localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY); } catch {}
  emit();
}

export function resetPassword(id: string, newPass: string): boolean {
  const s = load();
  if (!s.users.some((u) => u.id === id)) return false;
  update((st) => ({ ...st, users: st.users.map((u) => (u.id === id ? { ...u, password: newPass } : u)) }));
  return true;
}

export function resetDemo() {
  state = seed();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  emit();
}

/* ---------------- Actions ---------------- */
const today = () => new Date().toISOString().slice(0, 10);

export function submitCollection(collector: string, rows: { benId: string; saving: number; inst: number }[]) {
  update((s) => {
    const base = s.entries.length + 1000;
    const add: Entry[] = rows.map((r, i) => ({ id: "E-" + (base + i), date: today(), benId: r.benId, saving: r.saving, inst: r.inst, collector, status: "pending" }));
    return { ...s, entries: [...add, ...s.entries] };
  });
}

export function verifyEntries(ids: string[], approve: boolean, by: string) {
  update((s) => {
    let seq = s.receiptSeq;
    const bens = s.beneficiaries.map((b) => ({ ...b }));
    const entries = s.entries.map((e) => {
      if (!ids.includes(e.id) || e.status !== "pending") return e;
      if (!approve) return { ...e, status: "rejected" as const, verifiedBy: by, verifiedAt: today() };
      seq += 1;
      const b = bens.find((x) => x.id === e.benId);
      if (b) { b.savings += e.saving; b.paid = Math.min(b.loan, b.paid + e.inst); }
      return { ...e, status: "approved" as const, receiptNo: "RCP-" + seq, verifiedBy: by, verifiedAt: today() };
    });
    return { ...s, entries, beneficiaries: bens, receiptSeq: seq };
  });
}

export function addDonation(userId: string, amount: number, fund: string, method: string) {
  update((s) => ({
    ...s,
    donations: [{ id: "D-" + (400 + s.donations.length), date: today(), userId, amount, fund, method }, ...s.donations],
    users: s.users.map((u) => u.id === userId && u.usage
      ? { ...u, usage: { projects: u.usage.projects + Math.round(amount * 0.7), qard: u.usage.qard + Math.round(amount * 0.2), reserve: u.usage.reserve + (amount - Math.round(amount * 0.7) - Math.round(amount * 0.2)) } }
      : u),
  }));
}

/* ---------------- Selectors ---------------- */
export function branchSummary(s: PortalState) {
  return s.branches.map((b) => {
    const bens = s.beneficiaries.filter((x) => x.branch === b.id);
    const benIds = new Set(bens.map((x) => x.id));
    const approved = s.entries.filter((e) => e.status === "approved" && benIds.has(e.benId));
    const collected = b.baseCollected + approved.reduce((a, e) => a + e.saving + e.inst, 0);
    const disbursed = b.baseDisbursed + bens.reduce((a, x) => a + x.loan, 0);
    const outstanding = bens.reduce((a, x) => a + (x.loan - x.paid), 0);
    const savings = bens.reduce((a, x) => a + x.savings, 0);
    return { ...b, members: bens.length, collected, disbursed, outstanding, savings };
  });
}

export const branchName = (s: PortalState, id: string) => s.branches.find((b) => b.id === id)?.name ?? id;

/** রসিদ HTML ফাইল ডাউনলোড */
export function downloadReceipt(s: PortalState, e: Entry) {
  const b = s.beneficiaries.find((x) => x.id === e.benId);
  const html = `<!doctype html><html lang="bn"><head><meta charset="utf-8"><title>${e.receiptNo}</title>
<style>body{font-family:'Hind Siliguri',Arial,sans-serif;max-width:560px;margin:30px auto;color:#222}h1{color:#1d5230;margin:0;font-size:22px}
.h{border-bottom:3px solid #d9a42a;padding-bottom:10px;margin-bottom:16px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ccc;padding:8px;text-align:left}th{background:#eaf1e8;width:40%}
.t{font-size:20px;font-weight:bold;color:#1d5230}.f{margin-top:30px;font-size:13px;color:#666;display:flex;justify-content:space-between}</style></head><body>
<div class="h"><h1>Social Solvency Human Society</h1><div>সামাজিক স্বচ্ছলতামূলক মানবিক সোসাইটি — আদায় রসিদ</div></div>
<table><tr><th>রসিদ নং</th><td>${e.receiptNo}</td></tr><tr><th>তারিখ</th><td>${e.date}</td></tr>
<tr><th>সদস্য</th><td>${b?.name ?? ""} (${e.benId})</td></tr><tr><th>শাখা / কেন্দ্র</th><td>${b ? branchName(s, b.branch) + " / " + b.center : ""}</td></tr>
<tr><th>সাপ্তাহিক সঞ্চয়</th><td>৳${e.saving}</td></tr><tr><th>কিস্তি</th><td>৳${e.inst}</td></tr><tr><th>মোট</th><td class="t">৳${e.saving + e.inst}</td></tr>
<tr><th>যাচাইকারী</th><td>${e.verifiedBy ?? ""} (${e.verifiedAt ?? ""})</td></tr></table>
<div class="f"><span>এটি কম্পিউটার-জেনারেটেড রসিদ (ডেমো)</span><span>socialsolvency.org</span></div></body></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${e.receiptNo}.html`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
