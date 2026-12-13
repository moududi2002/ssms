"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, ORG, PROGRAMS } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Logo } from "./SiteHeader";
import { notifyHash, useToast } from "./ui";

function FootLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li className="py-1">
      <Link href={href} onClick={notifyHash} className="text-[#b9c9bd] hover:text-gold-light"><span className="mr-2 text-gold">›</span>{children}</Link>
    </li>
  );
}

function FootTitle({ bn, en }: { bn: string; en: string }) {
  return (
    <h4 className="relative mb-4 border-b border-[#1f4a30] pb-2.5 text-lg !text-white after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-12 after:bg-gold">
      <T bn={bn} en={en} />
    </h4>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [top, setTop] = useState(false);

  useEffect(() => {
    const on = () => setTop(window.scrollY > 500);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast(t("সঠিক ইমেইল ঠিকানা দিন", "Enter a valid email"), "err");
    try {
      const list: string[] = JSON.parse(localStorage.getItem("ssms_newsletter") || "[]");
      if (!list.includes(email)) list.push(email);
      localStorage.setItem("ssms_newsletter", JSON.stringify(list));
    } catch {}
    setEmail("");
    toast(t("ধন্যবাদ! নিউজলেটারে সাবস্ক্রাইব সম্পন্ন হয়েছে।", "Thank you! Subscribed."));
  };

  return (
    <footer className="no-print bg-brand-foot text-[15px] text-[#b9c9bd]">
      <div className="wrap grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <Logo size={60} />
            <b className="font-head text-lg leading-tight text-white">{ORG.nameEn}<span className="block text-sm font-normal text-[#b9c9bd]">{ORG.nameBn}</span></b>
          </div>
          <p className="mb-3"><T bn="১০০% সুদমুক্ত কর্জে হাসানাহ, সঞ্চয় ও মানবিক সেবার মাধ্যমে একটি স্বচ্ছল সমাজ গড়ার প্রত্যয়ে কাজ করছি — সকল ধর্ম-বর্ণের মানুষের জন্য।" en="Building a solvent society through 100% interest-free Qard-e-Hasanah, savings and humanitarian services — for people of all faiths." /></p>
          <p className="text-sm">{ORG.regNo}</p>
        </div>
        <div>
          <FootTitle bn="সংগঠন" en="Organization" />
          <ul>
            {NAV.slice(0, 4).map((n) => <FootLink key={n.href} href={n.href}>{t(n.bn, n.en)}</FootLink>)}
            <FootLink href="/notice">{t("নোটিশ বোর্ড", "Notice Board")}</FootLink>
            <FootLink href="/contact">{t("যোগাযোগ", "Contact")}</FootLink>
          </ul>
        </div>
        <div>
          <FootTitle bn="কার্যক্রম ও স্বচ্ছতা" en="Programs & Transparency" />
          <ul>
            {PROGRAMS.slice(0, 4).map((p) => <FootLink key={p.no} href="/programs">{t(p.bn, p.en)}</FootLink>)}
            <FootLink href="/transparency">{t("মাসিক হিসাব ও স্বচ্ছতা", "Transparency Report")}</FootLink>
            <FootLink href="/portal">{t("সদস্য পোর্টাল", "Member Portal")}</FootLink>
          </ul>
        </div>
        <div>
          <FootTitle bn="যোগাযোগ" en="Contact" />
          <ul className="space-y-2">
            <li className="flex gap-2"><Icon name="pin" className="mt-1 h-4 w-4 flex-none text-gold" />{t(ORG.address, ORG.addressEn)}</li>
            <li className="flex gap-2"><Icon name="phone" className="mt-1 h-4 w-4 flex-none text-gold" />{ORG.hotline}</li>
            <li className="flex gap-2"><Icon name="mail" className="mt-1 h-4 w-4 flex-none text-gold" />{ORG.email}</li>
          </ul>
          <form onSubmit={subscribe} className="mt-4">
            <label htmlFor="nl" className="mb-1 block text-sm text-white"><T bn="নিউজলেটার" en="Newsletter" /></label>
            <div className="flex">
              <input id="nl" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("আপনার ইমেইল", "Your email")} className="input !border-[#1f4a30] !bg-[#0d3a20] !text-white placeholder:text-[#8aa192]" />
              <button className="btn btn-gold !px-3.5"><T bn="সাবস্ক্রাইব" en="Subscribe" /></button>
            </div>
          </form>
        </div>
      </div>
      <div className="bg-brand-deep py-3.5 text-sm">
        <div className="wrap flex flex-wrap justify-between gap-2.5">
          <span>© ২০২৬ {ORG.nameEn}. <T bn="সর্বস্বত্ব সংরক্ষিত।" en="All rights reserved." /></span>
          <span className="flex gap-4">
            <Link href="/about" className="text-[#b9c9bd]"><T bn="শর্তাবলি" en="Terms" /></Link>
            <Link href="/about" className="text-[#b9c9bd]"><T bn="গোপনীয়তা নীতি" en="Privacy" /></Link>
            <Link href="/transparency" className="text-[#b9c9bd]"><T bn="স্বচ্ছতা" en="Transparency" /></Link>
          </span>
        </div>
      </div>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="উপরে যান" className={`fixed bottom-4 right-4 z-40 h-[42px] w-[42px] bg-gold text-xl text-white hover:bg-gold-dark ${top ? "block" : "hidden"}`}>↑</button>
    </footer>
  );
}
