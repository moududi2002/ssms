"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { T } from "@/lib/i18n";

/* ---------------- Toast ---------------- */
type ToastKind = "ok" | "err" | "info";
const ToastCtx = createContext<(msg: string, kind?: ToastKind) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ msg: string; kind: ToastKind; id: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((msg: string, kind: ToastKind = "ok") => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ msg, kind, id: Math.random() });
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);
  const bg = toast?.kind === "err" ? "bg-danger" : toast?.kind === "info" ? "bg-[#333]" : "bg-brand";
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`no-print fixed bottom-6 left-1/2 z-[300] max-w-[90vw] -translate-x-1/2 px-5 py-2.5 text-center text-[15px] text-white shadow-lg transition-all duration-300 ${bg} ${toast ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        {toast?.msg}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);

/* ---------------- Modal ---------------- */
export function Modal({ open, onClose, title, children, footer, wide = false }: {
  open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; footer?: ReactNode; wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-black/55 px-4 py-14" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" className={`w-full animate-pop border-t-4 border-gold bg-white ${wide ? "max-w-3xl" : "max-w-xl"}`}>
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h3 className="m-0 text-xl">{title}</h3>
          <button onClick={onClose} aria-label="বন্ধ করুন" className="text-3xl leading-none text-[#666] hover:text-danger">×</button>
        </div>
        <div className="p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------------- Hash hook ---------------- */
/** Next.js Link-এ hash পরিবর্তনে hashchange ফায়ার হয় না, তাই কাস্টম ইভেন্টও শোনা হয় */
export const notifyHash = () => setTimeout(() => window.dispatchEvent(new Event("ssms:hash")), 30);

export function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash.replace("#", ""));
    read();
    window.addEventListener("hashchange", read);
    window.addEventListener("ssms:hash", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("hashchange", read);
      window.removeEventListener("ssms:hash", read);
      window.removeEventListener("popstate", read);
    };
  }, []);
  return hash;
}

/* ---------------- Accordion ---------------- */
export type AccItem = { id: string; title: ReactNode; sub?: ReactNode; body: ReactNode };

export function Accordion({ items, defaultOpen, followHash = false }: { items: AccItem[]; defaultOpen?: string; followHash?: boolean }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const hash = useHash();
  const ids = items.map((i) => i.id).join("|");
  const matched = followHash && !!hash && ids.split("|").includes(hash);
  // hash বদলালে রেন্ডারের সময়েই স্টেট সমন্বয় (React-প্রস্তাবিত প্যাটার্ন)
  const [seen, setSeen] = useState("");
  if (matched && hash !== seen) { setSeen(hash); setOpen(hash); }
  useEffect(() => {
    if (matched) setTimeout(() => document.getElementById("acc-" + hash)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }, [hash, matched]);

  return (
    <div className="border border-line bg-white">
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id} id={"acc-" + it.id} className="scroll-mt-20 border-b border-line last:border-b-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : it.id)}
              className={`flex w-full items-center justify-between gap-3 px-[18px] py-[14px] text-left text-[17px] font-semibold transition-colors ${isOpen ? "bg-brand text-white" : "bg-white text-ink hover:bg-[#fbfaf5]"}`}
            >
              <span>{it.title} {it.sub && <small className={`font-normal ${isOpen ? "text-[#cfe0d4]" : "text-muted"}`}>{it.sub}</small>}</span>
              <span className={`flex h-[26px] w-[26px] flex-none items-center justify-center border text-sm transition-transform duration-300 ${isOpen ? "rotate-180 border-white/40" : "border-line text-brand"}`}>▾</span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="prose-bn border-t border-line px-[22px] py-5">{it.body}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionTitle({ pre, preEn, title, titleEn, text, light = false }: {
  pre?: string; preEn?: string; title: string; titleEn?: string; text?: string; light?: boolean;
}) {
  return (
    <div className="mb-10 text-center">
      {pre && <div className={`text-[15px] font-semibold tracking-wide ${light ? "text-gold-light" : "text-gold-dark"}`}><T bn={pre} en={preEn} /></div>}
      <h2 className={`mb-2 mt-1 text-[25px] md:text-[32px] ${light ? "!text-white" : ""}`}><T bn={title} en={titleEn} /></h2>
      <div className="ornament"><i>◆</i></div>
      {text && <p className={`mx-auto mt-3 max-w-2xl ${light ? "text-[#d7e3da]" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

/* ---------------- Page banner + breadcrumb ---------------- */
export function PageBanner({ title, titleEn, text, crumbs = [] }: { title: string; titleEn?: string; text?: string; crumbs?: { href?: string; label: string }[] }) {
  return (
    <>
      <section className="bg-pattern py-9 text-center text-white md:py-12">
        <div className="wrap">
          <div className="ornament mb-2 !text-gold-light/80"><i>❖</i></div>
          <h1 className="mb-1 text-[27px] !text-white md:text-[36px]"><T bn={title} en={titleEn} /></h1>
          {titleEn && <span className="block text-sm text-[#b9cfc0]">{titleEn}</span>}
          {text && <p className="mx-auto mt-2 max-w-2xl text-[#d7e3da]">{text}</p>}
        </div>
      </section>
      <nav aria-label="breadcrumb" className="border-b border-line bg-white text-sm">
        <div className="wrap py-2">
          <Link href="/" className="text-[#555]"><T bn="হোম" en="Home" /></Link>
          {crumbs.map((c, i) => (
            <span key={i}>
              <span className="mx-2 text-[#aaa]">/</span>
              {c.href ? <Link href={c.href} className="text-[#555]">{c.label}</Link> : <span className="text-gold-dark">{c.label}</span>}
            </span>
          ))}
        </div>
      </nav>
    </>
  );
}

/* ---------------- Sidebar widget ---------------- */
export function Widget({ title, titleEn, children }: { title: string; titleEn?: string; children: ReactNode }) {
  return (
    <div className="mb-6 border border-line bg-white">
      <h4 className="widget-title"><T bn={title} en={titleEn} /></h4>
      <div className="p-4">{children}</div>
    </div>
  );
}

/* ---------------- Form field ---------------- */
export function Field({ label, required, error, children, className = "" }: { label: string; required?: boolean; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`mb-3.5 ${className}`}>
      <label className="label">{label} {required && <em className="not-italic text-danger">*</em>}</label>
      {children}
      {error && <div className="mt-0.5 text-[13px] text-danger">{error}</div>}
    </div>
  );
}
