import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/lib/i18n";
import { PageBanner, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { QardCalculator } from "@/components/QardCalculator";
import type { IconName } from "@/lib/data";

export const metadata: Metadata = { title: "কর্জে হাসানাহ মডিউল" };

const ROLES: { icon: IconName; bn: string; en: string; sub: string; pills: [string, boolean?][] }[] = [
  { icon: "user", bn: "কর্জে হাসানাহ সদস্য", en: "Beneficiary Member", sub: "সাপ্তাহিক সঞ্চয়, কিস্তি ও বকেয়া স্থিতি", pills: [["আমার সঞ্চয়: ৳৫০০"], ["কিস্তি পরিশোধ: ৳১,০০০"], ["বকেয়া: ৳৪,০০০", true]] },
  { icon: "collect", bn: "মাঠকর্মী / ব্রাঞ্চ কালেকশন প্যানেল", en: "Field Collector", sub: "সাপ্তাহিক কালেকশন শিট ও ডিজিটাল এন্ট্রি", pills: [["কেন্দ্র নির্বাচন"], ["সদস্য তালিকা"], ["সঞ্চয় ও কিস্তি আদায় বাটন"]] },
  { icon: "wallet", bn: "দাতা ও নির্বাহী সদস্য", en: "Donors & Executive Board", sub: "ব্রাঞ্চভিত্তিক তহবিল আবর্তন ও ফান্ড ট্র্যাকিং", pills: [["মোট আদায়: ৳৮,৫০,০০০"], ["কর্জে হাসানাহ বিতরণ: ৳৬,৮০,০০০"]] },
  { icon: "shield", bn: "অ্যাডমিন / হিসাবরক্ষক প্যানেল", en: "Admin & Accountant", sub: "আদায় যাচাই, অনুমোদন ও রসিদ জেনারেশন", pills: [["কালেকশন ভেরিফাই (অনুমোদন)"], ["রসিদ ডাউনলোড"]] },
];

export default function QardPage() {
  return (
    <>
      <PageBanner title="কর্জে হাসানাহ: সাপ্তাহিক সঞ্চয় ও কিস্তি আদায় মডিউল" titleEn="Qard-e-Hasanah Weekly Savings & Installment Module" text="জানুয়ারি ২০২৭ থেকে বাস্তবায়নাধীন প্রকল্পের হিসাব কাঠামো" crumbs={[{ href: "/programs", label: "কার্যক্রম" }, { label: "কর্জে হাসানাহ" }]} />

      <section className="py-10 md:py-14">
        <div className="wrap">
          <h2 className="mb-4 border-b-2 border-brand pb-2 text-[22px]">১. <T bn="পোর্টালে প্রবেশ ও রোল-ভিত্তিক ভিউ" en="Portal Entry & Role-Based Views" /></h2>
          <div className="mb-4 flex items-center gap-3 border border-line bg-white p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand text-brand"><Icon name="user" /></span>
            <div><b>সদস্য পোর্টাল (Member Portal)</b><div className="text-sm text-muted">→ লগইন ও রোল নির্বাচন</div></div>
            <Link href="/portal" className="btn btn-sm ml-auto"><T bn="লগইন" en="Login" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ROLES.map((r) => (
              <div key={r.bn} className="flex gap-3.5 border border-line bg-white p-4">
                <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full bg-brand text-white"><Icon name={r.icon} /></span>
                <div>
                  <h3 className="m-0 text-[17px]">{r.bn}</h3>
                  <span className="block text-[13px] text-muted">({r.en})</span>
                  <p className="mb-2 mt-1 text-[15px]">{r.sub}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {r.pills.map(([p, red]) => <span key={p} className={`border px-2 text-[13px] ${red ? "border-[#efcfcc] bg-[#fbeceb] text-danger" : "border-[#cddccf] bg-brand-soft"}`}>{p}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mb-4 mt-12 border-b-2 border-brand pb-2 text-[22px]">২. <T bn="সাপ্তাহিক সঞ্চয় ও কিস্তি আদায় ফ্লো" en="Weekly Savings & Installment Workflow" /></h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["ব্রাঞ্চ ও কেন্দ্র নির্বাচন", "যেমন: আলমপুর ব্রাঞ্চ, কেন্দ্র-০১", <div key="a" className="space-y-1.5"><div className="input !py-1 text-sm">Branch ▾</div><div className="input !py-1 text-sm">Center ▾</div></div>],
              ["সাপ্তাহিক সঞ্চয় ও কিস্তি এন্ট্রি", "Weekly Entry", <div key="b" className="space-y-1 border border-line p-2 text-[13px]"><b>Digital Passbook</b><div className="input !py-0.5">সদস্য নাম</div><div className="input !py-0.5">সাপ্তাহিক সঞ্চয় (৳৫০)</div><div className="input !py-0.5">কিস্তি (৳২০০)</div></div>],
              ["অ্যাডমিন যাচাই ও অনুমোদন", "Admin Verification", <div key="c" className="py-2 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand text-brand"><Icon name="check" className="h-6 w-6" /></span><span className="mt-2 inline-block border border-[#cddccf] bg-brand-soft px-2 text-sm text-brand">অনুমোদিত (Approved)</span></div>],
              ["ডিজিটাল পাসবুক ও মূল ফান্ড ট্র্যাকিংয়ে আপডেট", "Passbook & Ledger", <ul key="d" className="list-disc pl-5 text-[13.5px]"><li>এসএমএস নোটিফিকেশন</li><li>ফান্ড রোটেশন লেজার আপডেট</li></ul>],
            ].map(([a, b, ui], n) => (
              <div key={n} className="relative border border-line bg-white p-4">
                <span className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold font-bold text-white">{["১", "২", "৩", "৪"][n]}</span>
                <b className="block text-brand-dark">{a}</b>
                <small className="mb-3 block text-muted">({b})</small>
                {ui}
                {n < 3 && <span className="absolute -right-[19px] top-[40%] hidden text-xl font-bold text-gold lg:block">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <SectionTitle pre="নিয়মাবলি" preEn="Rules" title="কর্জে হাসানাহ নীতিমালা (সংক্ষেপ)" titleEn="Qard-e-Hasanah Policy (Summary)" />
            <ul className="check-list">
              <li>ঋণের ওপর কোনো সুদ, প্রসেসিং ফি বা সার্ভিস চার্জ নেই।</li>
              <li>প্রতি সপ্তাহে কেন্দ্র সভায় কিস্তি ও সঞ্চয় জমা দিতে হবে।</li>
              <li>প্রথম ঋণ সর্বোচ্চ ৳২০,০০০; নিয়মিত পরিশোধে পরবর্তী ঋণসীমা বাড়ে।</li>
              <li>সঞ্চয়ের টাকা সদস্যের নিজস্ব; সদস্যপদ ত্যাগে ফেরতযোগ্য।</li>
              <li>প্রতিটি আদায় অ্যাডমিন যাচাইয়ের পর পাসবুকে যোগ হয় ও এসএমএস যায়।</li>
              <li>উপকারভোগীর সংবেদনশীল তথ্য গোপন রেখে শুধু শাখা ও প্রকল্প স্তরে হিসাব প্রকাশ করা হয়।</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/join" className="btn"><T bn="ঋণের জন্য আবেদন" en="Apply" /></Link>
              <Link href="/portal" className="btn btn-line"><T bn="ডেমো পোর্টাল দেখুন" en="Try demo portal" /></Link>
            </div>
          </div>
          <QardCalculator />
        </div>
      </section>
    </>
  );
}
