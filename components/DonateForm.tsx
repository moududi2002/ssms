"use client";

import { useState } from "react";
import { FUNDS, bn, money } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Field, Modal, useToast } from "./ui";

const AMOUNTS = [100, 500, 1000, 2000, 5000, 10000, 25000, 50000];
const METHODS = [
  { id: "bkash", bn: "বিকাশ", en: "bKash" },
  { id: "nagad", bn: "নগদ", en: "Nagad" },
  { id: "rocket", bn: "রকেট", en: "Rocket" },
  { id: "card", bn: "কার্ড", en: "Card" },
  { id: "bank", bn: "ব্যাংক", en: "Bank" },
  { id: "cash", bn: "নগদ অফিসে", en: "At Office" },
];

type Receipt = { trx: string; amount: number; fund: string; method: string; name: string; date: string; monthly: boolean };

export function DonateForm({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const toast = useToast();
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState("");
  const [fund, setFund] = useState("qard");
  const [monthly, setMonthly] = useState(false);
  const [method, setMethod] = useState("bkash");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fee, setFee] = useState(false);
  const [agree, setAgree] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const base = custom ? Number(custom) : amount;
  const total = fee ? Math.round(base * 1.0185) : base;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!base || base < 10) er.amount = t("সর্বনিম্ন ৳১০ দান করা যাবে", "Minimum ৳10");
    if (!compact && name.trim().length < 2) er.name = t("আপনার নাম লিখুন", "Enter your name");
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) er.phone = t("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01XXXXXXXXX)", "Enter valid 11-digit mobile");
    if (!agree) er.agree = t("শর্তাবলিতে সম্মতি দিন", "Please accept the terms");
    setErrors(er);
    if (Object.keys(er).length) return toast(t("ফরমের ভুলগুলো ঠিক করুন", "Please fix the form errors"), "err");

    setBusy(true);
    setTimeout(() => {
      const r: Receipt = {
        trx: "SSMS" + Date.now().toString().slice(-8),
        amount: total, fund, method, name: name || t("নাম প্রকাশে অনিচ্ছুক", "Anonymous"),
        date: new Date().toISOString(), monthly,
      };
      try {
        const list = JSON.parse(localStorage.getItem("ssms_donations") || "[]");
        list.unshift(r);
        localStorage.setItem("ssms_donations", JSON.stringify(list));
      } catch {}
      setBusy(false);
      setReceipt(r);
    }, 900);
  };

  const fundName = (id: string) => { const f = FUNDS.find((x) => x.id === id); return f ? t(f.bn, f.en) : id; };
  const methodName = (id: string) => { const m = METHODS.find((x) => x.id === id); return m ? t(m.bn, m.en) : id; };

  return (
    <>
      <form onSubmit={submit} noValidate className="border border-t-4 border-line border-t-gold bg-white p-5 md:p-6">
        <h3 className="mb-1 text-[22px]"><T bn="অনলাইনে দান করুন" en="Donate Online" /></h3>
        <p className="mb-4 text-sm text-muted"><T bn="ডেমো ফরম — কোনো প্রকৃত লেনদেন হবে না।" en="Demo form — no real payment is made." /></p>

        <div className="mb-3 flex border border-line text-[15px]">
          {[false, true].map((m) => (
            <button key={String(m)} type="button" onClick={() => setMonthly(m)} className={`flex-1 py-2 font-semibold ${monthly === m ? "bg-brand text-white" : "bg-cream text-[#444]"}`}>
              {m ? t("মাসিক দান", "Monthly") : t("এককালীন দান", "One-time")}
            </button>
          ))}
        </div>

        <label className="label"><T bn="পরিমাণ নির্বাচন করুন" en="Select amount" /></label>
        <div className={`mb-2.5 grid gap-2 ${compact ? "grid-cols-4" : "grid-cols-3 sm:grid-cols-4"}`}>
          {AMOUNTS.map((a) => (
            <button key={a} type="button" onClick={() => { setAmount(a); setCustom(""); }} className={`border py-2 text-[15px] font-semibold transition ${!custom && amount === a ? "border-brand bg-brand text-white" : "border-line bg-cream text-[#333] hover:border-brand"}`}>
              ৳{bn(a.toLocaleString("en-IN"))}
            </button>
          ))}
        </div>
        <Field label={t("অন্য পরিমাণ (৳)", "Other amount (৳)")} error={errors.amount}>
          <input type="number" min={10} inputMode="numeric" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder={t("নিজে লিখুন", "Type amount")} className={`input ${errors.amount ? "err" : ""}`} />
        </Field>

        <Field label={t("তহবিল", "Fund")}>
          <select value={fund} onChange={(e) => setFund(e.target.value)} className="input">
            {FUNDS.map((f) => <option key={f.id} value={f.id}>{t(f.bn, f.en)}</option>)}
          </select>
        </Field>

        <div className={compact ? "" : "grid gap-x-4 sm:grid-cols-2"}>
          {!compact && (
            <Field label={t("আপনার নাম", "Your name")} required error={errors.name}>
              <input value={name} onChange={(e) => setName(e.target.value)} className={`input ${errors.name ? "err" : ""}`} />
            </Field>
          )}
          <Field label={t("মোবাইল নম্বর", "Mobile number")} required error={errors.phone}>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" className={`input ${errors.phone ? "err" : ""}`} />
          </Field>
        </div>

        <label className="label"><T bn="পেমেন্ট মাধ্যম" en="Payment method" /></label>
        <div className="mb-3.5 grid grid-cols-3 gap-2">
          {METHODS.map((m) => (
            <button key={m.id} type="button" onClick={() => setMethod(m.id)} className={`border py-2 text-[14.5px] font-semibold ${method === m.id ? "border-brand bg-brand-soft text-brand shadow-[inset_0_0_0_1px_var(--color-brand)]" : "border-line bg-white text-[#444]"}`}>
              {t(m.bn, m.en)}
            </button>
          ))}
        </div>

        <label className="mb-1.5 flex items-start gap-2 text-sm"><input type="checkbox" checked={fee} onChange={(e) => setFee(e.target.checked)} className="mt-1.5 accent-brand" /> <T bn="গেটওয়ে চার্জ (১.৮৫%) আমি বহন করব" en="I'll cover the gateway fee (1.85%)" /></label>
        <label className="mb-1 flex items-start gap-2 text-sm"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1.5 accent-brand" /> <T bn="আমি শর্তাবলি, গোপনীয়তা ও রিফান্ড নীতিতে সম্মত" en="I agree to the terms, privacy and refund policy" /></label>
        {errors.agree && <div className="mb-2 text-[13px] text-danger">{errors.agree}</div>}

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div className="text-sm text-muted"><T bn="মোট" en="Total" /><b className="block font-head text-2xl text-brand">{money(total || 0)}</b></div>
          <button disabled={busy} className="btn btn-gold min-w-[150px]">{busy ? t("প্রসেস হচ্ছে…", "Processing…") : t("এখনই দান করুন", "Donate Now")}</button>
        </div>
      </form>

      <Modal
        open={!!receipt}
        onClose={() => setReceipt(null)}
        title={t("দান সফল হয়েছে (ডেমো)", "Donation successful (demo)")}
        footer={<><button className="btn btn-line btn-sm" onClick={() => window.print()}><T bn="প্রিন্ট" en="Print" /></button><button className="btn btn-sm" onClick={() => setReceipt(null)}><T bn="ঠিক আছে" en="OK" /></button></>}
      >
        {receipt && (
          <div>
            <div className="mb-4 border border-[#b5d3bb] bg-[#eaf4ec] px-4 py-3 text-[#174d27]">
              <T bn="জাযাকাল্লাহু খাইরান! আপনার দান গ্রহণ করা হয়েছে। নিশ্চিতকরণ এসএমএস পাঠানো হবে।" en="JazakAllahu khairan! Your donation is received. An SMS confirmation will follow." />
            </div>
            <table className="tbl">
              <tbody>
                <tr><th className="w-40">ট্রানজেকশন আইডি</th><td>{receipt.trx}</td></tr>
                <tr><th>দাতা</th><td>{receipt.name}</td></tr>
                <tr><th>পরিমাণ</th><td>{money(receipt.amount)} {receipt.monthly && "(মাসিক)"}</td></tr>
                <tr><th>তহবিল</th><td>{fundName(receipt.fund)}</td></tr>
                <tr><th>মাধ্যম</th><td>{methodName(receipt.method)}</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </>
  );
}
