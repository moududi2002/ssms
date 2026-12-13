"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { bn, money, type Program } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";

/* ---------------- Hero slider ---------------- */
const SLIDES = [
  {
    kicker: "কর্জে হাসানাহ কর্মসূচি", kickerEn: "Qard-e-Hasanah Program",
    title: <>১০০% <span className="text-gold-light">সুদমুক্ত</span> কর্জে হাসানাহ</>,
    titleEn: <>100% <span className="text-gold-light">Interest-Free</span> Loans</>,
    text: "কোনো সুদ নেই, কোনো ফি নেই, কোনো সার্ভিস চার্জ নেই। সকল ধর্ম-বর্ণের অসচ্ছল মানুষের স্বাবলম্বী হওয়ার সুযোগ।",
    textEn: "No interest, no fees, no service charge. A chance for people of all faiths to become self-reliant.",
    a: { href: "/qard-hasanah", bn: "বিস্তারিত জানুন", en: "Learn More" }, b: { href: "/donate", bn: "দান করুন", en: "Donate" },
  },
  {
    kicker: "জানুয়ারি ২০২৭ থেকে", kickerEn: "From January 2027",
    title: <>সাপ্তাহিক সঞ্চয় ও <span className="text-gold-light">ডিজিটাল পাসবুক</span></>,
    titleEn: <>Weekly Savings & <span className="text-gold-light">Digital Passbook</span></>,
    text: "শাখা ও কেন্দ্রভিত্তিক সাপ্তাহিক আদায়, অ্যাডমিন যাচাই এবং প্রতিটি জমার এসএমএস নিশ্চিতকরণ।",
    textEn: "Branch & center based weekly collection, admin verification and SMS confirmation for every deposit.",
    a: { href: "/portal", bn: "সদস্য পোর্টাল", en: "Member Portal" }, b: { href: "/join", bn: "সদস্য হোন", en: "Become a Member" },
  },
  {
    kicker: "শতভাগ স্বচ্ছতা", kickerEn: "Full Transparency",
    title: <>আপনার দানের <span className="text-gold-light">প্রতিটি টাকার</span> হিসাব</>,
    titleEn: <>Track <span className="text-gold-light">every taka</span> you give</>,
    text: "দাতা সদস্যরা পোর্টালে লগইন করে দেখতে পারবেন কোন প্রকল্পে, কোন শাখায় তাঁদের অর্থ ব্যয় হয়েছে।",
    textEn: "Donor members can log in and see exactly which project and branch their money went to.",
    a: { href: "/transparency", bn: "স্বচ্ছতা রিপোর্ট", en: "Transparency" }, b: { href: "/donate", bn: "দান করুন", en: "Donate" },
  },
];

export function HeroSlider() {
  const { t, lang } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500);
    return () => clearInterval(id);
  }, [paused]);
  const s = SLIDES[i];

  return (
    <section className="bg-pattern relative overflow-hidden text-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div key={i} className="wrap grid min-h-[360px] animate-fade items-center gap-10 pb-16 pt-12 md:min-h-[430px] lg:grid-cols-[1.25fr_.9fr]">
        <div>
          <span className="mb-3.5 inline-block border border-white/40 px-3 text-sm text-[#f3e3b5]">{t(s.kicker, s.kickerEn)}</span>
          <h1 className="mb-3.5 text-[29px] !text-white md:text-[42px]">{lang === "en" ? s.titleEn : s.title}</h1>
          <p className="max-w-xl text-base text-[#dfe9e2] md:text-lg">{t(s.text, s.textEn)}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={s.a.href} className="btn btn-gold">{t(s.a.bn, s.a.en)}</Link>
            <Link href={s.b.href} className="btn btn-white">{t(s.b.bn, s.b.en)}</Link>
          </div>
        </div>
        <div className="hidden border-t-4 border-gold bg-white p-5 text-ink shadow-[0_10px_30px_rgba(0,0,0,.25)] lg:block">
          <h3 className="border-b border-line pb-2 text-xl"><T bn="এক নজরে সোসাইটি" en="At a Glance" /></h3>
          <ul>
            {[
              ["মোট তহবিল সংগ্রহ", "Total funds raised", money(4850000) + "+"],
              ["কর্জে হাসানাহ বিতরণ", "Qard disbursed", money(3680000) + "+"],
              ["আদায়ের হার", "Recovery rate", bn("৯৮.৬") + "%"],
              ["দাতা সদস্য", "Donor members", bn(642) + " জন"],
              ["প্রতি ৳১ দানে সুদমুক্ত ঋণ", "Loan per ৳1 donated", "৳" + bn("৫.৬")],
            ].map(([a, b, v]) => (
              <li key={a} className="flex justify-between gap-2.5 border-b border-dashed border-[#e3dfd2] py-1.5 text-[15px] last:border-0">
                <span>{t(a, b)}</span><b className="text-brand">{v}</b>
              </li>
            ))}
          </ul>
          <Link href="/transparency" className="mt-2 inline-block text-sm font-semibold"><T bn="পূর্ণ রিপোর্ট দেখুন →" en="View full report →" /></Link>
        </div>
      </div>
      <button onClick={() => go(i - 1)} aria-label="আগের স্লাইড" className="absolute left-0 top-1/2 hidden h-[52px] w-10 -translate-y-1/2 bg-black/25 text-2xl text-white hover:bg-gold md:block">‹</button>
      <button onClick={() => go(i + 1)} aria-label="পরের স্লাইড" className="absolute right-0 top-1/2 hidden h-[52px] w-10 -translate-y-1/2 bg-black/25 text-2xl text-white hover:bg-gold md:block">›</button>
      <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
        {SLIDES.map((_, n) => (
          <button key={n} onClick={() => go(n)} aria-label={`স্লাইড ${n + 1}`} className={`h-3 w-3 rounded-full border-2 ${n === i ? "border-gold bg-gold" : "border-white"}`} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Animated counter ---------------- */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1600);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{prefix}{bn(n.toLocaleString("en-IN"))}{suffix}</span>;
}

/* ---------------- Program card ---------------- */
export function ProgramCard({ p }: { p: Program }) {
  const { t } = useLang();
  return (
    <div className="group relative flex flex-col border border-b-[3px] border-line border-b-transparent bg-white p-6 transition hover:border-b-gold hover:shadow-[0_8px_20px_rgba(0,0,0,.07)]">
      <span className="absolute right-4 top-3 font-head text-3xl font-bold leading-none text-[#ece6d4]">{bn(String(p.no).padStart(2, "0"))}</span>
      <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
        <Icon name={p.icon} className="h-7 w-7" />
      </div>
      <h3 className="mb-2 text-[19px]">{t(p.bn, p.en)}</h3>
      {p.amount && <span className="mb-2.5 inline-block w-fit border border-line bg-cream px-2.5 text-[13.5px] text-brand-dark"><T bn="বিতরণ:" en="Disbursed:" /> {p.amount}</span>}
      <p className="mb-2.5 text-[15px] text-[#555]">{p.desc}</p>
      <Link href="/programs" className="mt-auto text-[14.5px] font-semibold"><T bn="বিস্তারিত →" en="Details →" /></Link>
    </div>
  );
}
