import Link from "next/link";
import { FAQS, NOTICES, ORG, PROGRAMS, PROMISES, STATS, bnDay, bnMonShort } from "@/lib/data";
import { T } from "@/lib/i18n";
import { Accordion, SectionTitle } from "@/components/ui";
import { Counter, HeroSlider, ProgramCard } from "@/components/home";
import { DonateForm } from "@/components/DonateForm";
import { Logo } from "@/components/SiteHeader";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* প্রতিশ্রুতি স্ট্রিপ */}
      <div className="bg-gold text-white">
        <div className="wrap grid grid-cols-2 md:grid-cols-4">
          {PROMISES.map((p) => (
            <div key={p.bn} className="flex items-center justify-center gap-2 border-b border-r border-white/30 px-2 py-3.5 text-center font-semibold last:border-r-0 md:border-b-0">
              <Icon name="check" className="h-4 w-4" /> <T bn={p.bn} en={p.en} />
            </div>
          ))}
        </div>
      </div>

      {/* আমাদের সম্পর্কে */}
      <section className="bg-white py-12 md:py-[70px]">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div className="relative flex min-h-[360px] flex-col items-center justify-center border-8 border-white bg-brand p-8 text-center text-white shadow-[0_0_0_1px_var(--color-line)]">
            <Logo size={170} className="mb-5 border-[5px] border-white" />
            <q className="font-head text-[19px] text-[#f3e3b5]">দান নয়, সম্মানজনক সুযোগই পারে একটি পরিবারকে স্থায়ীভাবে স্বাবলম্বী করতে।</q>
            <div className="absolute -right-2 top-6 bg-gold px-4 py-3 text-center font-semibold leading-tight md:-right-3.5">
              <b className="block font-head text-[26px]">{ORG.established}</b><T bn="সাল থেকে" en="Since" />
            </div>
          </div>
          <div>
            <div className="text-[15px] font-semibold text-gold-dark"><T bn="আমাদের সম্পর্কে" en="About Us" /></div>
            <h2 className="mb-3 mt-1 text-[25px] md:text-[30px]"><T bn="সোশ্যাল সলভেন্সি হিউম্যান সোসাইটি — সুদমুক্ত স্বচ্ছল সমাজের প্রত্যয়" en="Social Solvency Human Society — towards an interest-free, solvent society" /></h2>
            <p>সমাজের অসচ্ছল, সুবিধাবঞ্চিত ও সুদের জালে আটকে পড়া মানুষদের পাশে দাঁড়াতে আমরা কর্জে হাসানাহ, সাপ্তাহিক সঞ্চয়, শিক্ষা, স্বাস্থ্য ও দুর্যোগকালীন সহায়তাসহ ১৫ দফা কর্মসূচি পরিচালনা করছি।</p>
            <ul className="check-list mb-6 mt-4">
              <li>সম্পূর্ণ সুদমুক্ত ও চার্জমুক্ত ঋণ সুবিধা</li>
              <li>শাখা ও কেন্দ্রভিত্তিক স্বচ্ছ মাঠ কার্যক্রম</li>
              <li>দাতাদের জন্য অনলাইন ফান্ড ট্র্যাকিং</li>
              <li>প্রতি মাসে আয়-ব্যয়ের হিসাব প্রকাশ</li>
            </ul>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/about" className="btn"><T bn="বিস্তারিত পড়ুন" en="Read More" /></Link>
              <Link href="/management" className="btn btn-line"><T bn="ব্যবস্থাপনা কমিটি" en="Management" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* পরিসংখ্যান */}
      <section className="bg-pattern py-12 text-white md:py-16">
        <div className="wrap">
          <SectionTitle light pre="আমাদের অর্জন" preEn="Our Impact" title="সংখ্যায় আমাদের পথচলা" titleEn="Our Journey in Numbers" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {STATS.map((s) => (
              <div key={s.bn} className="border border-white/15 bg-black/10 px-2.5 py-6 text-center">
                <div className="font-head text-[26px] font-bold leading-tight text-gold-light md:text-4xl"><Counter value={s.value} prefix={s.prefix} suffix={s.suffix} /></div>
                <div className="text-[15.5px] text-[#e2ebe4]"><T bn={s.bn} en={s.en} /></div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[#d7e3da]">
            <T bn="প্রতি ৳১ দানে প্রায় ৳৫.৬ সুদমুক্ত ঋণ তৈরি হয় (ফান্ড রোটেশন)।" en="Every ৳1 donated creates about ৳5.6 in interest-free loans (fund rotation)." />{" "}
            <Link href="/transparency" className="text-gold-light underline"><T bn="স্বচ্ছতা রিপোর্ট দেখুন" en="See transparency report" /></Link>
          </p>
        </div>
      </section>

      {/* কার্যক্রম */}
      <section className="py-12 md:py-[70px]">
        <div className="wrap">
          <SectionTitle pre="আমাদের কার্যক্রম" preEn="What We Do" title="১৫ দফা মানবিক কর্মসূচি" titleEn="15-Point Humanitarian Programs" text="সুদমুক্ত ঋণ থেকে শুরু করে শিক্ষা, স্বাস্থ্য, বিশুদ্ধ পানি — সমাজের প্রতিটি প্রয়োজনে আমরা পাশে আছি।" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.slice(0, 6).map((p) => <ProgramCard key={p.no} p={p} />)}
          </div>
          <div className="mt-8 text-center"><Link href="/programs" className="btn btn-line"><T bn="সকল ১৫টি কার্যক্রম দেখুন" en="View all 15 programs" /></Link></div>
        </div>
      </section>

      {/* কর্জে হাসানাহ */}
      <section className="bg-brand-soft py-12 md:py-[70px]">
        <div className="wrap">
          <SectionTitle pre="জানুয়ারি ২০২৭ থেকে বাস্তবায়নাধীন" preEn="Implementation from January 2027" title="কর্জে হাসানাহ: সাপ্তাহিক সঞ্চয় ও কিস্তি আদায়" titleEn="Qard-e-Hasanah: Weekly Savings & Installments" />
          <div className="grid border border-line bg-white md:grid-cols-2">
            <div className="p-6 md:p-9">
              <h3 className="text-[21px]"><T bn="কীভাবে কাজ করে" en="How it works" /></h3>
              <ol className="mt-2">
                {[
                  ["ব্রাঞ্চ ও কেন্দ্র নির্বাচন", "মাঠকর্মী নির্দিষ্ট শাখা ও কেন্দ্র বেছে নেন (যেমন: আলমপুর ব্রাঞ্চ, কেন্দ্র-০১)।"],
                  ["সাপ্তাহিক সঞ্চয় ও কিস্তি এন্ট্রি", "কেন্দ্র সভায় প্রত্যেক সদস্যের সঞ্চয় ও কিস্তি ডিজিটালি এন্ট্রি করা হয়।"],
                  ["অ্যাডমিন যাচাই ও অনুমোদন", "হিসাবরক্ষক আদায় যাচাই করে অনুমোদন দেন ও রসিদ তৈরি হয়।"],
                  ["ডিজিটাল পাসবুক আপডেট", "সদস্যের পাসবুক হালনাগাদ হয়, এসএমএস যায় ও ফান্ড রোটেশন লেজার আপডেট হয়।"],
                ].map(([b, d], n) => (
                  <li key={b} className="relative border-b border-dashed border-[#ddd5bf] py-2.5 pl-12 last:border-0">
                    <span className="absolute left-0 top-3 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-brand font-bold text-white">{["১", "২", "৩", "৪"][n]}</span>
                    <b className="block text-brand-dark">{b}</b><span className="text-[15px] text-[#555]">{d}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t border-line bg-cream p-6 md:border-l md:border-t-0 md:p-9">
              <h3 className="text-[21px]"><T bn="রোল-ভিত্তিক পোর্টাল" en="Role-based portal" /></h3>
              <ul className="mt-3 space-y-3">
                {[
                  ["user", "কর্জে হাসানাহ সদস্য", "সাপ্তাহিক সঞ্চয়, কিস্তি ও বকেয়া স্থিতি"],
                  ["collect", "মাঠকর্মী / কালেকশন প্যানেল", "সাপ্তাহিক কালেকশন শিট ও ডিজিটাল এন্ট্রি"],
                  ["wallet", "দাতা ও নির্বাহী সদস্য", "শাখাভিত্তিক তহবিল ও ফান্ড ট্র্যাকিং"],
                  ["shield", "অ্যাডমিন / হিসাবরক্ষক", "আদায় যাচাই, অনুমোদন ও রসিদ"],
                ].map(([ic, a, b]) => (
                  <li key={a} className="flex gap-3">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand text-white"><Icon name={ic as "user"} /></span>
                    <span><b className="block text-[#222]">{a}</b><span className="text-sm text-muted">{b}</span></span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link href="/qard-hasanah" className="btn"><T bn="মডিউল বিস্তারিত" en="Module details" /></Link>
                <Link href="/portal" className="btn btn-gold"><T bn="পোর্টালে লগইন" en="Portal login" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* নোটিশ + দান */}
      <section className="bg-white py-12 md:py-[70px]">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_440px]">
          <div>
            <div className="mb-4 flex items-end justify-between border-b-2 border-brand pb-2">
              <h2 className="m-0 text-2xl"><T bn="নোটিশ বোর্ড" en="Notice Board" /></h2>
              <Link href="/notice" className="text-sm font-semibold"><T bn="সব নোটিশ →" en="All notices →" /></Link>
            </div>
            <ul>
              {NOTICES.slice(0, 5).map((n) => (
                <li key={n.id} className="flex items-start gap-3.5 border-b border-[#eee] py-3">
                  <div className="min-w-[58px] border border-brand text-center leading-tight">
                    <b className="block bg-brand py-1 font-head text-xl text-white">{bnDay(n.date)}</b>
                    <span className="block py-0.5 text-xs">{bnMonShort(n.date)}</span>
                  </div>
                  <div>
                    <span className={`mr-1.5 inline-block border px-2 text-xs ${n.cat === "জরুরি" ? "border-[#efcfcc] bg-[#fbeceb] text-danger" : "border-[#cddccf] bg-brand-soft text-brand"}`}>{n.cat}</span>
                    <Link href={`/notice#n${n.id}`} className="font-semibold text-[#222] hover:text-brand">{n.title}</Link>
                    <p className="mt-0.5 line-clamp-1 text-sm text-muted">{n.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {([
                ["lock", "সদস্য পোর্টাল", "Member Portal", "/portal"],
                ["file", "সদস্য ফরম", "Membership Form", "/join"],
                ["chart", "স্বচ্ছতা রিপোর্ট", "Transparency", "/transparency"],
                ["sitemap", "সাংগঠনিক কাঠামো", "Organogram", "/management#organogram"],
              ] as const).map(([ic, b, e, href]) => (
                <Link key={href} href={href} className="flex items-center gap-3 border border-line bg-cream px-4 py-3.5 text-[#222] transition hover:border-brand hover:bg-white hover:text-brand">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand text-white"><Icon name={ic} /></span>
                  <b className="text-[15.5px]"><T bn={b} en={e} /></b>
                </Link>
              ))}
            </div>
            <div className="mt-6 border-l-4 border-gold bg-brand-soft p-4 text-[15px]">
              <b className="text-brand-dark"><T bn="সরাসরি দান:" en="Direct giving:" /></b> <T bn="বিকাশ / নগদ মার্চেন্ট নম্বর ও ব্যাংক হিসাবের তথ্য দান পাতায় দেওয়া আছে।" en="bKash / Nagad merchant numbers and bank details are on the donate page." />{" "}
              <Link href="/donate" className="font-semibold"><T bn="বিস্তারিত →" en="Details →" /></Link>
            </div>
          </div>
          <DonateForm compact />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-[70px]">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <div>
            <div className="text-[15px] font-semibold text-gold-dark"><T bn="সাধারণ জিজ্ঞাসা" en="FAQ" /></div>
            <h2 className="mb-3 mt-1 text-[25px] md:text-[30px]"><T bn="আপনার প্রশ্ন, আমাদের উত্তর" en="Your questions, our answers" /></h2>
            <p className="text-muted">ফোন করার আগে নিচের প্রশ্নোত্তরগুলো দেখে নিন। আরও জানতে যোগাযোগ পাতা থেকে বার্তা পাঠান।</p>
            <div className="mt-5 border-l-4 border-gold bg-white p-4">
              <b className="text-brand-dark"><T bn="হেল্পলাইন" en="Helpline" /></b>
              <div className="font-head text-xl">{ORG.hotline}</div>
              <small className="text-muted">{ORG.officeHours}</small>
            </div>
          </div>
          <Accordion defaultOpen="f0" items={FAQS.map((f, i) => ({ id: "f" + i, title: f.q, body: <p className="m-0">{f.a}</p> }))} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-pattern py-11 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="mb-1 text-[26px] !text-white md:text-[28px]"><T bn="আজই আমাদের সাথে যুক্ত হোন" en="Join us today" /></h2>
            <p className="m-0 text-[#d7e3da]"><T bn="সাধারণ, আজীবন বা দাতা সদস্য হিসেবে একটি স্বচ্ছল সমাজ গড়ার অংশীদার হোন।" en="Become a general, life or donor member and help build a solvent society." /></p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/join" className="btn btn-gold"><T bn="সদস্য হোন" en="Become a Member" /></Link>
            <Link href="/join#volunteer" className="btn btn-white"><T bn="স্বেচ্ছাসেবক হোন" en="Volunteer" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
