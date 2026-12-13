"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, NOTICES, ORG, bnDate } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { notifyHash, useHash, Widget } from "./ui";

/** ক্লাসিক ওয়ার্ডপ্রেস-স্টাইল সাইডবার: সেকশন লিংক, দান বক্স, সর্বশেষ নোটিশ, হেল্পলাইন */
export function Sidebar({ section }: { section?: string }) {
  const { t } = useLang();
  const path = usePathname();
  const hash = useHash();
  const group = NAV.find((n) => n.href === section);

  return (
    <aside>
      {group?.children && (
        <Widget title={group.bn} titleEn={group.en}>
          <ul>
            {group.children.map((c) => {
              const [p, h] = c.href.split("#");
              const on = p === path && (h ? h === hash : !hash);
              return (
                <li key={c.href}>
                  <Link href={c.href} onClick={notifyHash} className={`block border-b border-[#eee] py-2 last:border-0 ${on ? "font-semibold text-brand" : "text-[#333]"}`}>
                    <span className="mr-2 font-bold text-gold">›</span>{t(c.bn, c.en)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Widget>
      )}

      <div className="mb-6 bg-pattern p-5 text-center text-white">
        <h4 className="mb-1 text-lg !text-white"><T bn="আপনার দান, তাদের স্বচ্ছলতা" en="Your gift, their solvency" /></h4>
        <p className="mb-3 text-sm text-[#d7e3da]"><T bn="প্রতি ৳১ দানে প্রায় ৳৫.৬ সুদমুক্ত ঋণ তৈরি হয়।" en="Every ৳1 creates about ৳5.6 in interest-free loans." /></p>
        <Link href="/donate" className="btn btn-gold"><T bn="এখনই দান করুন" en="Donate Now" /></Link>
      </div>

      <Widget title="সর্বশেষ নোটিশ" titleEn="Latest Notices">
        <ul>
          {NOTICES.slice(0, 4).map((n) => (
            <li key={n.id} className="border-b border-[#eee] py-2 last:border-0">
              <Link href={`/notice#n${n.id}`} onClick={notifyHash} className="block text-[15px] font-semibold leading-snug text-[#222] hover:text-brand">{n.title}</Link>
              <small className="text-muted">{bnDate(n.date)}</small>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="সহায়তা প্রয়োজন?" titleEn="Need help?">
        <p className="mb-1 text-sm text-muted"><T bn="হেল্পলাইন" en="Helpline" /></p>
        <div className="font-head text-xl text-brand">{ORG.hotline}</div>
        <p className="mb-0 mt-1 text-sm text-muted">{ORG.officeHours}</p>
      </Widget>
    </aside>
  );
}

export function InnerLayout({ section, children }: { section?: string; children: React.ReactNode }) {
  return (
    <div className="wrap grid items-start gap-8 py-10 md:py-12 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0">{children}</div>
      <Sidebar section={section} />
    </div>
  );
}
