import type { Metadata } from "next";
import { ORG } from "@/lib/data";
import { T } from "@/lib/i18n";
import { PageBanner } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: "যোগাযোগ" };

export default function ContactPage() {
  const items = [
    { icon: "pin" as const, bn: "ঠিকানা", v: ORG.address },
    { icon: "phone" as const, bn: "হেল্পলাইন", v: ORG.hotline },
    { icon: "mail" as const, bn: "ইমেইল", v: ORG.email },
    { icon: "clock" as const, bn: "অফিস সময়", v: ORG.officeHours },
  ];
  return (
    <>
      <PageBanner title="যোগাযোগ" titleEn="Contact Us" text="যেকোনো প্রশ্ন, পরামর্শ বা সহায়তার জন্য আমাদের সাথে যোগাযোগ করুন।" crumbs={[{ label: "যোগাযোগ" }]} />
      <section className="py-10 md:py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="mb-6 border border-line bg-white">
              <h4 className="widget-title"><T bn="প্রধান কার্যালয়" en="Head Office" /></h4>
              <ul className="px-4">
                {items.map((i) => (
                  <li key={i.bn} className="flex gap-3.5 border-b border-[#eee] py-3.5 last:border-0">
                    <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full border-2 border-brand-soft text-brand"><Icon name={i.icon} /></span>
                    <span><b className="block text-brand-dark">{i.bn}</b>{i.v}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex h-[260px] items-center justify-center border border-line bg-[#e9e6da] p-6 text-center text-muted">
              <span><Icon name="pin" className="mx-auto mb-2 h-8 w-8 text-brand" />গুগল ম্যাপ এখানে বসবে<br /><small>(প্রকৃত ঠিকানা দেওয়ার পর embed কোড যোগ করুন)</small></span>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
