"use client";

import { useState } from "react";
import { T, useLang } from "@/lib/i18n";
import { Field, useToast } from "./ui";

const SUBJECTS = ["সাধারণ জিজ্ঞাসা", "সদস্যপদ", "কর্জে হাসানাহ আবেদন", "দান সংক্রান্ত", "অভিযোগ / পরামর্শ"];

export function ContactForm() {
  const { t } = useLang();
  const toast = useToast();
  const [f, setF] = useState({ name: "", phone: "", email: "", subject: SUBJECTS[0], message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = t("নাম লিখুন", "Enter name");
    if (!/^01[3-9]\d{8}$/.test(f.phone)) er.phone = t("সঠিক মোবাইল নম্বর দিন", "Valid mobile");
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = t("সঠিক ইমেইল দিন", "Valid email");
    if (f.message.trim().length < 10) er.message = t("বার্তা অন্তত ১০ অক্ষরের হতে হবে", "Message min 10 chars");
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    setTimeout(() => {
      try {
        const list = JSON.parse(localStorage.getItem("ssms_messages") || "[]");
        list.unshift({ ...f, at: new Date().toISOString() });
        localStorage.setItem("ssms_messages", JSON.stringify(list));
      } catch {}
      setBusy(false); setSent(true);
      setF({ name: "", phone: "", email: "", subject: SUBJECTS[0], message: "" });
      toast(t("বার্তা পাঠানো হয়েছে", "Message sent"));
    }, 700);
  };

  return (
    <form onSubmit={submit} noValidate className="border border-line bg-white p-5 md:p-7">
      <h2 className="text-[24px]"><T bn="আমাদের বার্তা পাঠান" en="Send us a message" /></h2>
      {sent && <div className="mb-4 border border-[#b5d3bb] bg-[#eaf4ec] px-4 py-3 text-[#174d27]"><T bn="ধন্যবাদ! আপনার বার্তা পেয়েছি। ২৪ ঘণ্টার মধ্যে যোগাযোগ করা হবে।" en="Thank you! We'll get back within 24 hours." /></div>}
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field label={t("আপনার নাম", "Your name")} required error={err.name}><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={`input ${err.name ? "err" : ""}`} /></Field>
        <Field label={t("মোবাইল", "Mobile")} required error={err.phone}><input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="01XXXXXXXXX" className={`input ${err.phone ? "err" : ""}`} /></Field>
        <Field label={t("ইমেইল", "Email")} error={err.email}><input value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={`input ${err.email ? "err" : ""}`} /></Field>
        <Field label={t("বিষয়", "Subject")}>
          <select value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} className="input">{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
        </Field>
        <Field label={t("বার্তা", "Message")} required error={err.message} className="sm:col-span-2">
          <textarea rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`input ${err.message ? "err" : ""}`} />
        </Field>
      </div>
      <button disabled={busy} className="btn btn-gold">{busy ? t("পাঠানো হচ্ছে…", "Sending…") : t("বার্তা পাঠান", "Send message")}</button>
    </form>
  );
}
