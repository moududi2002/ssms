import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT, ORG } from "@/lib/data";
import { T } from "@/lib/i18n";
import { Accordion, PageBanner } from "@/components/ui";
import { InnerLayout } from "@/components/Sidebar";

export const metadata: Metadata = { title: "আমাদের সম্পর্কে" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="আমাদের সম্পর্কে" titleEn="About Us" text="আমাদের প্রেক্ষাপট, ভিশন, মিশন ও লক্ষ্য-উদ্দেশ্য সম্পর্কে বিস্তারিত জানুন।" crumbs={[{ label: "আমাদের সম্পর্কে" }]} />
      <InnerLayout section="/about">
        <div className="mb-6 border border-line bg-white p-5 md:p-7">
          <h2 className="text-[24px]"><T bn="সোশ্যাল সলভেন্সি হিউম্যান সোসাইটি সম্পর্কে" en="About Social Solvency Human Society" /></h2>
          <p><b>{ORG.nameBn}</b> ({ORG.nameEn}) একটি অরাজনৈতিক, অলাভজনক ও মানবিক সেবামূলক সংগঠন। সুদমুক্ত কর্জে হাসানাহ, সাপ্তাহিক সঞ্চয় এবং শিক্ষা-স্বাস্থ্যসহ ১৫ দফা কর্মসূচির মাধ্যমে আমরা প্রান্তিক মানুষের স্বচ্ছলতা নিশ্চিত করতে কাজ করছি।</p>
          <p className="mb-0 text-sm text-muted">নিচের যেকোনো শিরোনামে ক্লিক করে বিস্তারিত দেখুন।</p>
        </div>

        <Accordion
          followHash
          defaultOpen="background"
          items={ABOUT.map((s) => ({
            id: s.id,
            title: <T bn={s.bn} en={s.en} />,
            sub: <>({s.en})</>,
            body: (
              <>
                {s.body.map((b, i) => <p key={i}>{b}</p>)}
                {s.list && <ul className="check-list !list-none !pl-0">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </>
            ),
          }))}
        />

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["অরাজনৈতিক", "কোনো রাজনৈতিক দলের সাথে সম্পৃক্ত নয়"],
            ["অলাভজনক", "সকল উদ্বৃত্ত সেবামূলক খাতে পুনঃবিনিয়োগ"],
            ["জবাবদিহিমূলক", "মাসিক হিসাব ও অডিট রিপোর্ট প্রকাশ"],
          ].map(([a, b]) => (
            <div key={a} className="border border-line border-t-[3px] border-t-brand bg-white p-4">
              <b className="font-head text-lg text-brand-dark">{a}</b>
              <p className="mb-0 text-sm text-muted">{b}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link href="/management" className="btn"><T bn="ব্যবস্থাপনা কাঠামো দেখুন" en="View Management" /></Link>
          <Link href="/programs" className="btn btn-line"><T bn="আমাদের কার্যক্রম" en="Our Programs" /></Link>
        </div>
      </InnerLayout>
    </>
  );
}
