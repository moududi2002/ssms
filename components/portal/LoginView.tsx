"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ORG } from "@/lib/data";
import { LangSwitch, T, useLang } from "@/lib/i18n";
import { ROLES, login, resetPassword, useSessionUserId, type Role } from "@/lib/portal";
import { Logo } from "../SiteHeader";
import { Modal, useToast } from "../ui";

const DEMO: { id: string; role: Role }[] = [
  { id: "01711000001", role: "donor" },
  { id: "01711000005", role: "executive" },
  { id: "01711000002", role: "beneficiary" },
  { id: "01711000003", role: "collector" },
  { id: "01711000004", role: "admin" },
];

export function LoginView() {
  const { t } = useLang();
  const toast = useToast();
  const router = useRouter();
  const session = useSessionUserId();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [role, setRole] = useState<Role>("donor");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // ভুলে যাওয়া পাসওয়ার্ড
  const [fp, setFp] = useState(false);
  const [fpStep, setFpStep] = useState(1);
  const [fpId, setFpId] = useState("");
  const [otp, setOtp] = useState("");
  const [np, setNp] = useState("");

  useEffect(() => { if (session) router.replace("/portal/dashboard"); }, [session, router]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!id.trim() || !pw) return setError(t("সদস্য আইডি / মোবাইল এবং পাসওয়ার্ড দিন।", "Enter ID / mobile and password."));
    setBusy(true);
    setTimeout(() => {
      const r = login(id, pw, role, remember);
      setBusy(false);
      if (!r.ok) return setError(r.error);
      toast(t(`স্বাগতম, ${r.user.name}`, `Welcome, ${r.user.name}`));
      router.push("/portal/dashboard");
    }, 500);
  };

  const fill = (d: (typeof DEMO)[number]) => { setId(d.id); setPw("123456"); setRole(d.role); setError(""); };

  const fpNext = () => {
    if (fpStep === 1) {
      if (!/^01[3-9]\d{8}$/.test(fpId)) return toast(t("সঠিক মোবাইল নম্বর দিন", "Valid mobile"), "err");
      setFpStep(2); toast(t("ডেমো OTP: 123456 পাঠানো হয়েছে", "Demo OTP 123456 sent"), "info");
    } else {
      if (otp !== "123456") return toast(t("OTP সঠিক নয় (ডেমো OTP: 123456)", "Wrong OTP (demo: 123456)"), "err");
      if (np.length < 6) return toast(t("পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে", "Min 6 characters"), "err");
      if (!resetPassword(fpId, np)) return toast(t("এই নম্বরে কোনো অ্যাকাউন্ট নেই", "No account for this number"), "err");
      toast(t("পাসওয়ার্ড পরিবর্তন হয়েছে। নতুন পাসওয়ার্ডে লগইন করুন।", "Password changed."));
      setFp(false); setFpStep(1); setOtp(""); setNp(""); setId(fpId);
    }
  };

  return (
    <div className="bg-pattern flex min-h-screen flex-col">
      <div className="wrap flex w-full items-center justify-between py-3 text-sm text-[#d7e3da]">
        <Link href="/" className="text-[#d7e3da] hover:text-white">← <T bn="মূল ওয়েবসাইটে ফিরুন" en="Back to website" /></Link>
        <LangSwitch dark />
      </div>
      <div className="flex flex-1 items-start justify-center px-4 pb-12 pt-4">
        <div className="grid w-full max-w-[920px] overflow-hidden bg-white shadow-[0_10px_40px_rgba(0,0,0,.3)] md:grid-cols-[1fr_1.05fr]">
          <form onSubmit={submit} className="p-6 md:p-8" noValidate>
            <div className="mb-5 text-center">
              <Logo size={78} className="mx-auto mb-2 border border-line" />
              <h1 className="mb-0 text-[24px]"><T bn="সদস্য পোর্টাল লগইন" en="Member Portal Login" /></h1>
              <p className="m-0 text-sm text-muted">{ORG.nameEn}</p>
            </div>

            {error && <div role="alert" className="mb-4 border border-[#eac3bf] bg-[#fbeeed] px-3 py-2 text-[14.5px] text-[#7d2620]">{error}</div>}

            <label className="label" htmlFor="lid"><T bn="সদস্য আইডি / মোবাইল নম্বর" en="Member ID / Mobile" /></label>
            <input id="lid" value={id} onChange={(e) => setId(e.target.value)} placeholder="017XXXXXXXX" className="input mb-3.5" autoComplete="username" />

            <label className="label" htmlFor="lpw"><T bn="পাসওয়ার্ড" en="Password" /></label>
            <div className="relative mb-3.5">
              <input id="lpw" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} className="input pr-16" autoComplete="current-password" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-brand">{show ? t("লুকান", "Hide") : t("দেখুন", "Show")}</button>
            </div>

            <label className="label" htmlFor="lrole"><T bn="ক্যাটাগরি নির্বাচন" en="Select Role" /></label>
            <select id="lrole" value={role} onChange={(e) => setRole(e.target.value as Role)} className="input mb-3.5">
              {ROLES.map((r) => <option key={r.id} value={r.id}>{t(r.bn, r.en)}</option>)}
            </select>

            <div className="mb-4 flex items-center justify-between text-sm">
              <label className="flex items-center gap-1.5"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-brand" /> Remember Me</label>
              <button type="button" onClick={() => setFp(true)} className="text-brand hover:underline">Forgot Password</button>
            </div>

            <button disabled={busy} className="btn w-full">{busy ? t("যাচাই হচ্ছে…", "Checking…") : t("লগইন করুন (Login to Portal)", "Login to Portal")}</button>
            <p className="mb-0 mt-3 text-center text-sm text-muted">
              <T bn="আপনার মেম্বার আইডি ও পাসওয়ার্ড দিয়ে প্রবেশ করুন। নতুন রেজিস্ট্রেশনের জন্য" en="New member?" />{" "}
              <Link href="/join" className="font-semibold"><T bn="‘যুক্ত হোন’" en="Join Us" /></Link> <T bn="পেজে যান।" en="" />
            </p>
          </form>

          <div className="border-t border-line bg-cream p-6 md:border-l md:border-t-0 md:p-8">
            <h2 className="text-lg"><T bn="ডেমো অ্যাকাউন্ট" en="Demo accounts" /></h2>
            <p className="text-sm text-muted"><T bn="যেকোনো সারিতে ক্লিক করলে ফরম পূরণ হয়ে যাবে। সব পাসওয়ার্ড: 123456" en="Click a row to autofill. Password for all: 123456" /></p>
            <div className="space-y-2">
              {DEMO.map((d) => {
                const r = ROLES.find((x) => x.id === d.role)!;
                return (
                  <button key={d.id} type="button" onClick={() => fill(d)} className={`flex w-full items-center justify-between border bg-white px-3 py-2 text-left transition hover:border-brand ${id === d.id ? "border-brand shadow-[inset_3px_0_0_var(--color-gold)]" : "border-line"}`}>
                    <span><b className="block text-[15px]">{t(r.bn, r.en)}</b><small className="text-muted">{d.id}</small></span>
                    <span className="text-sm font-semibold text-brand"><T bn="ব্যবহার করুন" en="Use" /> →</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 border-l-4 border-gold bg-white p-3 text-[13.5px] text-[#555]">
              <b className="text-brand-dark"><T bn="ডেমো ফ্লো পরীক্ষা করুন:" en="Try the flow:" /></b> <T bn="মাঠকর্মী হিসেবে কালেকশন জমা দিন → অ্যাডমিন হিসেবে অনুমোদন দিন → কর্জে হাসানাহ সদস্য হিসেবে পাসবুকে আপডেট দেখুন।" en="Submit as collector → approve as admin → see the passbook update as beneficiary." />
            </div>
          </div>
        </div>
      </div>

      <Modal open={fp} onClose={() => { setFp(false); setFpStep(1); }} title={t("পাসওয়ার্ড পুনরুদ্ধার", "Reset password")} footer={<button className="btn btn-sm" onClick={fpNext}>{fpStep === 1 ? t("OTP পাঠান", "Send OTP") : t("পাসওয়ার্ড সেভ করুন", "Save password")}</button>}>
        {fpStep === 1 ? (
          <>
            <label className="label"><T bn="নিবন্ধিত মোবাইল নম্বর" en="Registered mobile" /></label>
            <input value={fpId} onChange={(e) => setFpId(e.target.value)} placeholder="017XXXXXXXX" className="input" />
          </>
        ) : (
          <>
            <div className="mb-3 border border-[#eadbb0] bg-[#fbf6e8] px-3 py-2 text-sm text-[#6b531a]">{fpId} <T bn="নম্বরে OTP পাঠানো হয়েছে (ডেমো OTP: 123456)" en="OTP sent (demo: 123456)" /></div>
            <label className="label">OTP</label>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} className="input mb-3" inputMode="numeric" />
            <label className="label"><T bn="নতুন পাসওয়ার্ড" en="New password" /></label>
            <input type="password" value={np} onChange={(e) => setNp(e.target.value)} className="input" />
          </>
        )}
      </Modal>
    </div>
  );
}
