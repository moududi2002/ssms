"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "bn" | "en";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (bn: string, en?: string) => string };

const LangContext = createContext<Ctx>({ lang: "bn", setLang: () => {}, t: (bn) => bn });

const langListeners = new Set<() => void>();
const readLang = (): Lang => {
  try { return localStorage.getItem("ssms_lang") === "en" ? "en" : "bn"; } catch { return "bn"; }
};
const subscribeLang = (l: () => void) => {
  langListeners.add(l);
  window.addEventListener("storage", l);
  return () => { langListeners.delete(l); window.removeEventListener("storage", l); };
};

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "bn" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    try { localStorage.setItem("ssms_lang", l); } catch {}
    langListeners.forEach((fn) => fn());
  }, []);

  const t = useCallback((bn: string, en?: string) => (lang === "en" && en ? en : bn), [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** দ্বিভাষিক টেক্সট: <T bn="..." en="..." /> */
export function T({ bn, en }: { bn: string; en?: string }) {
  const { t } = useLang();
  return <>{t(bn, en)}</>;
}

export function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const base = dark ? "border-[#2f5a40]" : "border-[#c9c3ae] bg-white";
  const on = dark ? "bg-gold text-white" : "bg-brand text-white";
  const off = dark ? "text-[#cfdcd2]" : "text-[#555]";
  return (
    <div className={`inline-flex overflow-hidden rounded-full border ${base}`} role="group" aria-label="Language">
      <button type="button" onClick={() => setLang("en")} className={`px-3 text-[13px] font-semibold ${lang === "en" ? on : off}`}>EN</button>
      <button type="button" onClick={() => setLang("bn")} className={`px-3 text-[13px] font-semibold ${lang === "bn" ? on : off}`}>বাং</button>
    </div>
  );
}
