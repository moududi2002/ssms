import type { Metadata } from "next";
import { FUNDS, ORG } from "@/lib/data";
import { T } from "@/lib/i18n";
import { PageBanner } from "@/components/ui";
import { DonateForm } from "@/components/DonateForm";

export const metadata: Metadata = { title: "দান করুন" };

export default function DonatePage() {
  return (
    <>
      <PageBanner title="দান করুন" titleEn="Donate" text="আপনার দান একটি পরিবারের সুদমুক্ত স্বচ্ছলতার পথ খুলে দিতে পারে।" crumbs={[{ href: "/join", label: "যুক্ত হোন" }, { label: "দান করুন" }]} />
      <section className="py-10 md:py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <DonateForm />
          <div>
            <div className="mb-6 border border-line bg-white">
              <h4 className="widget-title"><T bn="তহবিলসমূহ" en="Our Funds" /></h4>
              <ul className="p-4">
                {FUNDS.map((f) => (
                  <li key={f.id} className="flex justify-between border-b border-[#eee] py-2 last:border-0"><span><span className="mr-2 text-gold">›</span>{f.bn}</span><small className="text-muted">{f.en}</small></li>
                ))}
              </ul>
            </div>
            <div className="mb-6 border border-line bg-white">
              <h4 className="widget-title"><T bn="সরাসরি ব্যাংক / মোবাইল ব্যাংকিং" en="Direct Bank / Mobile Banking" /></h4>
              <div className="overflow-x-auto p-4">
                <table className="tbl text-sm">
                  <tbody>
                    <tr><th>ব্যাংক</th><td>(ব্যাংকের নাম আপডেট করুন)</td></tr>
                    <tr><th>হিসাবের নাম</th><td>{ORG.nameEn}</td></tr>
                    <tr><th>হিসাব নম্বর</th><td>XXXX-XXXX-XXXX</td></tr>
                    <tr><th>বিকাশ / নগদ (মার্চেন্ট)</th><td>{ORG.hotline}</td></tr>
                  </tbody>
                </table>
                <p className="mb-0 mt-3 text-sm text-muted">সরাসরি পাঠালে ট্রানজেকশন আইডিসহ হেল্পলাইনে জানান, যাতে আপনার দান রেকর্ডভুক্ত করা যায়।</p>
              </div>
            </div>
            <div className="border-l-4 border-gold bg-white p-4 text-[15px]">
              <b className="text-brand-dark">যাকাত দিতে চান?</b> দান ফরমে ‘যাকাত তহবিল’ নির্বাচন করুন। যাকাতের অর্থ শুধুমাত্র শরিয়াহসম্মত খাতে আলাদাভাবে ব্যয় করা হয়।
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
