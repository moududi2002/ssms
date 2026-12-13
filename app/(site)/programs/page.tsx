import type { Metadata } from "next";
import Link from "next/link";
import { PROGRAMS, bn } from "@/lib/data";
import { T } from "@/lib/i18n";
import { PageBanner } from "@/components/ui";
import { ProgramCard } from "@/components/home";

export const metadata: Metadata = { title: "১৫ দফা কার্যক্রম" };

export default function ProgramsPage() {
  return (
    <>
      <PageBanner title="১৫ দফা কার্যক্রম" titleEn="Our 15-Point Programs" text="সুদমুক্ত ঋণ, সঞ্চয়, শিক্ষা, স্বাস্থ্য ও মানবিক সেবার সমন্বিত কর্মসূচি।" crumbs={[{ label: "কার্যক্রম" }]} />
      <section className="py-10 md:py-14">
        <div className="wrap">
          <div className="mb-8 border-l-4 border-gold bg-white p-5">
            <p className="m-0">আমাদের প্রতিটি কার্যক্রম সংগঠনের গঠনতন্ত্রে বর্ণিত ১৫ দফা লক্ষ্যের ওপর ভিত্তি করে পরিচালিত হয়। কর্মসূচিভিত্তিক দান করতে চাইলে দানের সময় সংশ্লিষ্ট তহবিল নির্বাচন করুন।</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p) => <ProgramCard key={p.no} p={p} />)}
          </div>
          <div className="mt-10 overflow-x-auto">
            <h2 className="text-2xl"><T bn="এক নজরে ১৫ দফা" en="15 points at a glance" /></h2>
            <table className="tbl">
              <thead><tr><th>দফা</th><th>কার্যক্রম</th><th>Program</th><th>বিবরণ</th></tr></thead>
              <tbody>
                {PROGRAMS.map((p) => (
                  <tr key={p.no}><td>{bn(String(p.no).padStart(2, "0"))}</td><td className="font-semibold">{p.bn}</td><td>{p.en}</td><td className="text-[14.5px]">{p.desc}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 text-center">
            <Link href="/donate" className="btn btn-gold"><T bn="কার্যক্রমে দান করুন" en="Support a program" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
