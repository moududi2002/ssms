"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, ORG, TICKER, type NavItem } from "@/lib/data";
import { LangSwitch, T, useLang } from "@/lib/i18n";
import { Icon } from "./Icon";
import { notifyHash } from "./ui";

const isActive = (path: string, item: NavItem) =>
  item.href === "/" ? path === "/" : path === item.href || !!item.children?.some((c) => path === c.href.split("#")[0]);

export function Logo({ size = 74, className = "" }: { size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={ORG.logo} alt={ORG.nameEn + " logo"} width={size} height={size} className={`rounded-full bg-white object-contain ${className}`} style={{ width: size, height: size }} />;
}

function TopBar() {
  return (
    <div className="no-print bg-brand-deep text-sm text-[#cfdcd2]">
      <div className="wrap flex min-h-[38px] items-center justify-between gap-5">
        <div className="hidden flex-wrap gap-5 sm:flex">
          <span className="flex items-center gap-1.5"><Icon name="phone" className="h-3.5 w-3.5 text-gold" /> <T bn="হেল্পলাইন:" en="Helpline:" /> {ORG.hotline}</span>
          <span className="flex items-center gap-1.5"><Icon name="mail" className="h-3.5 w-3.5 text-gold" /> {ORG.email}</span>
          <span className="hidden items-center gap-1.5 lg:flex"><Icon name="clock" className="h-3.5 w-3.5 text-gold" /> {ORG.officeHours}</span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden gap-1.5 md:flex">
            {[["f", "Facebook"], ["▶", "YouTube"], ["w", "WhatsApp"]].map(([s, n]) => (
              <a key={n} href="#" aria-label={n} onClick={(e) => e.preventDefault()} className="inline-flex h-[26px] w-[26px] items-center justify-center border border-[#2f5a40] text-xs font-bold text-[#cfdcd2] hover:border-gold hover:bg-gold hover:text-white">{s}</a>
            ))}
          </div>
          <LangSwitch dark />
        </div>
      </div>
    </div>
  );
}

function Ticker() {
  return (
    <div className="no-print border-b border-line bg-white text-sm">
      <div className="wrap flex items-stretch">
        <div className="relative z-[1] whitespace-nowrap bg-gold px-3 py-1.5 font-semibold text-white after:absolute after:-right-2.5 after:top-0 after:border-y-[18px] after:border-l-[10px] after:border-y-transparent after:border-l-gold">
          <T bn="সর্বশেষ" en="Latest" />
        </div>
        <div className="flex-1 overflow-hidden whitespace-nowrap py-1.5 pl-6">
          <div className="inline-block animate-tick pl-[100%] hover:[animation-play-state:paused]">
            {TICKER.map((t, i) => (
              <Link key={i} href="/notice" className="mr-10 text-[#333] hover:text-brand"><span className="mr-2 align-[2px] text-[10px] text-gold">◆</span>{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3.5 text-inherit hover:text-inherit">
      <Logo size={74} className="hidden border border-line sm:block" />
      <Logo size={52} className="border border-line sm:hidden" />
      <div>
        <div className="font-head text-lg font-bold leading-tight text-brand sm:text-[25px]">{ORG.nameEn}</div>
        <div className="text-[13.5px] text-[#444] sm:text-base">{ORG.nameBn}</div>
        <div className="hidden text-[13px] tracking-wide text-gold-dark sm:block">{ORG.site}</div>
      </div>
    </Link>
  );
}

function HeaderBox({ icon, top, bottom }: { icon: "phone" | "mail" | "pin"; top: React.ReactNode; bottom: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-sm leading-snug">
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full border-2 border-brand-soft text-brand"><Icon name={icon} /></span>
      <div><span className="text-muted">{top}</span><strong className="block text-[15px] text-brand-dark">{bottom}</strong></div>
    </div>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const { t } = useLang();
  const [drawer, setDrawer] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [hoverOff, setHoverOff] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer]);

  const onNavClick = () => {
    notifyHash();
    setDrawer(false);
    // ক্লিকের পর ড্রপডাউন বন্ধ করতে হোভার সাময়িক নিষ্ক্রিয়
    setHoverOff(true);
    setTimeout(() => setHoverOff(false), 400);
  };

  return (
    <>
      <TopBar />
      <Ticker />
      <header className="bg-white">
        <div className="wrap flex items-center justify-between gap-5 py-2.5 sm:py-4">
          <Brand />
          <div className="hidden items-center gap-6 lg:flex">
            <div className="hidden xl:block"><HeaderBox icon="mail" top={<T bn="ইমেইল করুন" en="Email us" />} bottom={ORG.email} /></div>
            <HeaderBox icon="phone" top={<T bn="হেল্পলাইন" en="Helpline" />} bottom={ORG.hotline} />
            <Link href="/donate" className="btn btn-gold"><T bn="দান করুন" en="Donate Now" /></Link>
          </div>
        </div>
      </header>

      {/* Main navigation bar */}
      <nav className="no-print sticky top-0 z-50 border-b-[3px] border-gold bg-brand" aria-label="Main">
        <div className="wrap flex items-center justify-between">
          <ul className={`hidden lg:flex ${hoverOff ? "[&_.sub]:!invisible" : ""}`}>
            {NAV.map((item) => {
              const active = isActive(path, item);
              return (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    onClick={onNavClick}
                    className={`block border-r border-white/10 px-3 py-3.5 text-[15px] font-medium text-white first:border-l hover:bg-brand-dark hover:text-white xl:px-4 xl:text-[15.5px] ${active ? "bg-brand-dark shadow-[inset_0_-3px_0_var(--color-gold)]" : ""}`}
                  >
                    {t(item.bn, item.en)}
                    {item.children && <span className="ml-1 text-[10px] opacity-80">▼</span>}
                  </Link>
                  {item.children && (
                    <ul className="sub invisible absolute left-0 top-full z-[60] min-w-[240px] translate-y-2 border-t-[3px] border-gold bg-white opacity-0 shadow-[0_6px_14px_rgba(0,0,0,.15)] transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={onNavClick} className="block border-b border-[#eee] px-4 py-2 text-[15px] text-[#333] transition-all hover:bg-brand-soft hover:pl-5 hover:text-brand">
                            {t(c.bn, c.en)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <button className="py-2.5 pr-2 text-white lg:hidden" onClick={() => setDrawer(true)} aria-label="মেনু খুলুন">
            <Icon name="menu" className="h-7 w-7" />
          </button>
          <span className="font-head text-white lg:hidden"><T bn="মেনু" en="Menu" /></span>

          <Link href="/portal" className="ml-auto inline-flex items-center gap-1.5 bg-gold px-3.5 py-1.5 text-[14.5px] font-semibold text-white hover:bg-gold-dark hover:text-white lg:ml-0">
            <Icon name="lock" className="h-4 w-4" /> <span className="hidden sm:inline"><T bn="সদস্য পোর্টাল" en="Member Portal" /></span><span className="sm:hidden"><T bn="লগইন" en="Login" /></span>
          </Link>
        </div>
      </nav>

      {/* Mobile drawer (ডিজাইন ইমেজ ৩ অনুযায়ী) */}
      <div className={`fixed inset-0 z-[90] bg-black/45 transition-opacity lg:hidden ${drawer ? "visible opacity-100" : "invisible opacity-0"}`} onClick={() => setDrawer(false)} />
      <aside className={`fixed bottom-0 left-0 top-0 z-[100] flex w-[300px] max-w-[86vw] flex-col overflow-y-auto bg-white transition-transform duration-300 lg:hidden ${drawer ? "translate-x-0" : "-translate-x-full"}`} aria-hidden={!drawer}>
        <div className="flex items-center gap-2.5 border-b border-line p-3.5">
          <Logo size={44} />
          <div><b className="block font-head leading-tight text-brand">{ORG.nameEn}</b><small className="text-muted">{ORG.site}</small></div>
          <button className="ml-auto text-3xl leading-none text-[#555]" onClick={() => setDrawer(false)} aria-label="বন্ধ">×</button>
        </div>
        <ul>
          {NAV.map((item) => {
            const active = isActive(path, item);
            const open = openSub === item.href;
            return (
              <li key={item.href} className="border-b border-[#eee]">
                {item.children ? (
                  <>
                    <button onClick={() => setOpenSub(open ? null : item.href)} className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[15.5px] ${active ? "font-bold text-brand" : "font-medium text-[#333]"}`}>
                      {t(item.bn, item.en)} <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {open && (
                      <ul className="bg-[#f7f7f2]">
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} onClick={onNavClick} className="block border-t border-[#ecece4] py-2 pl-8 pr-4 text-[14.5px] text-[#333]">{t(c.bn, c.en)}</Link></li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} onClick={onNavClick} className={`block px-4 py-2.5 text-[15.5px] ${active ? "font-bold text-brand" : "font-medium text-[#333]"}`}>{t(item.bn, item.en)}</Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className="m-4 border border-brand bg-brand-soft p-3">
          <b className="flex items-center gap-1.5 text-brand"><Icon name="lock" className="h-4 w-4" /> <T bn="সদস্য পোর্টাল ও ফান্ড ট্র্যাকিং" en="Member Portal & Fund Tracking" /></b>
          <small className="mb-2 block text-[#555]">(Member Portal & Fund Tracking)</small>
          <Link href="/portal" onClick={onNavClick} className="btn btn-sm"><T bn="লগইন / Login" en="Login" /></Link>
        </div>
        <div className="mt-auto border-t border-line px-4 py-3.5 text-sm">
          <T bn="সহায়তা / হেল্পলাইন:" en="Support / Helpline:" /><br /><b>{ORG.hotline}</b>
          <div className="mt-2"><LangSwitch /></div>
        </div>
      </aside>
    </>
  );
}
