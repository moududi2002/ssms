import type { Metadata } from "next";
import { TRANSPARENCY, bn, money } from "@/lib/data";
import { T } from "@/lib/i18n";
import { PageBanner } from "@/components/ui";
import { InnerLayout } from "@/components/Sidebar";

export const metadata: Metadata = { title: "স্বচ্ছতা ও তহবিল" };

const USAGE = [
  { bn: "কর্জে হাসানাহ (ঘূর্ণায়মান)", v: 62, c: "bg-brand" },
  { bn: "শিক্ষা ও স্বাস্থ্য", v: 14, c: "bg-leaf" },
  { bn: "ত্রাণ ও মানবিক সহায়তা", v: 11, c: "bg-gold" },
  { bn: "সংরক্ষিত তহবিল", v: 8, c: "bg-[#8aa192]" },
  { bn: "প্রশাসনিক ব্যয়", v: 5, c: "bg-[#c9c3ae]" },
];

export default function TransparencyPage() {
  const sum = (k: "income" | "qard" | "recovered" | "other") => TRANSPARENCY.reduce((a, r) => a + r[k], 0);
  return (
    <>
      <PageBanner title="স্বচ্ছতা ও তহবিল" titleEn="Transparency & Funds" text="প্রতিটি টাকার হিসাব — মাসভিত্তিক আয়, বিতরণ ও আদায়।" crumbs={[{ href: "/programs", label: "কার্যক্রম" }, { label: "স্বচ্ছতা" }]} />
      <InnerLayout section="/programs">
        <div className="mb-6 border border-line bg-white p-5 md:p-7">
          <h2 className="text-[24px]"><T bn="মাসিক আয়-ব্যয় বিবরণী" en="Monthly Statement" /></h2>
          <p className="text-sm text-muted">ডেমো তথ্য — প্রকৃত হিসাব প্রশাসনিক প্যানেল থেকে স্বয়ংক্রিয়ভাবে আসবে।</p>
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead><tr><th>মাস</th><th className="num">তহবিল সংগ্রহ</th><th className="num">কর্জে হাসানাহ বিতরণ</th><th className="num">কিস্তি আদায়</th><th className="num">অন্যান্য সেবা</th></tr></thead>
              <tbody>
                {TRANSPARENCY.map((r) => (
                  <tr key={r.month}><td>{r.month}</td><td className="num">{money(r.income)}</td><td className="num">{money(r.qard)}</td><td className="num">{money(r.recovered)}</td><td className="num">{money(r.other)}</td></tr>
                ))}
                <tr className="font-bold"><td className="!bg-cream">মোট</td><td className="num !bg-cream">{money(sum("income"))}</td><td className="num !bg-cream">{money(sum("qard"))}</td><td className="num !bg-cream">{money(sum("recovered"))}</td><td className="num !bg-cream">{money(sum("other"))}</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="border border-line bg-white p-5 md:p-7">
          <h2 className="text-[22px]"><T bn="তহবিল ব্যবহারের খাত" en="Fund Allocation" /></h2>
          <div className="mb-4 flex h-7 overflow-hidden border border-line">
            {USAGE.map((u) => <div key={u.bn} className={u.c} style={{ width: u.v + "%" }} title={`${u.bn} ${u.v}%`} />)}
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {USAGE.map((u) => (
              <li key={u.bn} className="flex items-center gap-2.5 text-[15px]"><span className={`h-3.5 w-3.5 ${u.c}`} />{u.bn}<b className="ml-auto text-brand">{bn(u.v)}%</b></li>
            ))}
          </ul>
        </div>
      </InnerLayout>
    </>
  );
}
