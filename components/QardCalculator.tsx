"use client";

import { useState } from "react";
import { bn, money } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";

/** সুদমুক্ত কিস্তি হিসাব — ঋণ ÷ সপ্তাহ, কোনো সুদ বা চার্জ যোগ হয় না */
export function QardCalculator() {
  const { t } = useLang();
  const [loan, setLoan] = useState(10000);
  const [weeks, setWeeks] = useState(40);
  const [saving, setSaving] = useState(50);
  const inst = Math.ceil(loan / weeks);
  const weekly = inst + saving;

  return (
    <div className="border border-t-4 border-line border-t-gold bg-white p-5 md:p-6">
      <h3 className="mb-1 text-[21px]"><T bn="কিস্তি ক্যালকুলেটর" en="Installment Calculator" /></h3>
      <p className="mb-4 text-sm text-muted"><T bn="কোনো সুদ বা সার্ভিস চার্জ যোগ হয় না — যত নেবেন, তত ফেরত।" en="No interest or charge — repay exactly what you borrow." /></p>

      <label className="label">{t("ঋণের পরিমাণ", "Loan amount")}: <span className="text-brand">{money(loan)}</span></label>
      <input type="range" min={2000} max={100000} step={1000} value={loan} onChange={(e) => setLoan(+e.target.value)} className="mb-4 w-full accent-brand" />

      <label className="label">{t("মেয়াদ (সপ্তাহ)", "Term (weeks)")}: <span className="text-brand">{bn(weeks)}</span></label>
      <input type="range" min={10} max={52} value={weeks} onChange={(e) => setWeeks(+e.target.value)} className="mb-4 w-full accent-brand" />

      <label className="label">{t("সাপ্তাহিক সঞ্চয়", "Weekly savings")}</label>
      <select value={saving} onChange={(e) => setSaving(+e.target.value)} className="input mb-4">
        {[20, 50, 100, 200].map((s) => <option key={s} value={s}>{money(s)}</option>)}
      </select>

      <table className="tbl">
        <tbody>
          <tr><th className="!bg-brand-soft !text-brand-dark">{t("সাপ্তাহিক কিস্তি", "Weekly installment")}</th><td className="num font-semibold">{money(inst)}</td></tr>
          <tr><th className="!bg-brand-soft !text-brand-dark">{t("সাপ্তাহিক সঞ্চয়", "Weekly savings")}</th><td className="num">{money(saving)}</td></tr>
          <tr><th className="!bg-brand-soft !text-brand-dark">{t("প্রতি সপ্তাহে মোট জমা", "Total per week")}</th><td className="num font-head text-lg text-brand">{money(weekly)}</td></tr>
          <tr><th className="!bg-brand-soft !text-brand-dark">{t("মোট ফেরত (ঋণ)", "Total repayment")}</th><td className="num">{money(loan)} <small className="text-muted">({t("সুদ ৳০", "interest ৳0")})</small></td></tr>
          <tr><th className="!bg-brand-soft !text-brand-dark">{t("মেয়াদ শেষে সঞ্চয়", "Savings at end")}</th><td className="num">{money(saving * weeks)}</td></tr>
        </tbody>
      </table>
    </div>
  );
}
