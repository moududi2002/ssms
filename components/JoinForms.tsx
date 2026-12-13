"use client";

import { useEffect, useRef, useState } from "react";
import { bn } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Field, Modal, useHash, useToast } from "./ui";

const TYPES = [
  { id: "general", bn: "সাধারণ সদস্য", en: "General", fee: "মাসিক ৳১০০" },
  { id: "life", bn: "আজীবন সদস্য", en: "Life", fee: "এককালীন ৳১০,০০০" },
  { id: "donor", bn: "দাতা সদস্য", en: "Donor", fee: "মাসিক ৳৫০০+" },
  { id: "qard", bn: "কর্জে হাসানাহ সদস্য", en: "Qard beneficiary", fee: "ফি নেই" },
];
const BRANCHES = ["আলমপুর ব্রাঞ্চ", "সাভার ব্রাঞ্চ", "জয়পুরহাট সদর ব্রাঞ্চ", "পাঁচবিবি ব্রাঞ্চ"];

type Form = Record<string, string>;
const empty: Form = { type: "general", name: "", father: "", phone: "", email: "", nid: "", dob: "", gender: "পুরুষ", occupation: "", branch: BRANCHES[0], address: "", nominee: "", relation: "" };

export function MembershipForm() {
  const { t } = useLang();
  const toast = useToast();
  const [f, setF] = useState<Form>(empty);
  const [photo, setPhoto] = useState<string | null>(null);
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast(t("শুধু ছবি ফাইল দিন", "Image files only"), "err");
    if (file.size > 2 * 1024 * 1024) return toast(t("ছবির সাইজ ২MB-এর কম হতে হবে", "Image must be under 2MB"), "err");
    const r = new FileReader();
    r.onload = () => setPhoto(String(r.result));
    r.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 3) er.name = t("পূর্ণ নাম লিখুন", "Enter full name");
    if (f.father.trim().length < 3) er.father = t("পিতা/স্বামীর নাম লিখুন", "Enter father/husband name");
    if (!/^01[3-9]\d{8}$/.test(f.phone)) er.phone = t("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন", "Valid 11-digit mobile");
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = t("সঠিক ইমেইল দিন", "Valid email");
    if (!/^(\d{10}|\d{13}|\d{17})$/.test(f.nid)) er.nid = t("এনআইডি ১০, ১৩ বা ১৭ ডিজিটের হতে হবে", "NID must be 10, 13 or 17 digits");
    if (!f.dob) er.dob = t("জন্ম তারিখ দিন", "Enter date of birth");
    if (f.address.trim().length < 6) er.address = t("পূর্ণ ঠিকানা লিখুন", "Enter full address");
    if (!agree) er.agree = t("ঘোষণায় সম্মতি দিন", "Please accept the declaration");
    setErr(er);
    if (Object.keys(er).length) {
      toast(t(`${bn(Object.keys(er).length)}টি ঘর সঠিকভাবে পূরণ হয়নি`, "Please fix the highlighted fields"), "err");
      document.querySelector(".input.err")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const id = "APP-" + Date.now().toString().slice(-6);
    try {
      const list = JSON.parse(localStorage.getItem("ssms_applications") || "[]");
      list.unshift({ id, ...f, nid: "****" + f.nid.slice(-4), submittedAt: new Date().toISOString() });
      localStorage.setItem("ssms_applications", JSON.stringify(list));
    } catch {}
    setDone(id);
    setF(empty); setPhoto(null); setAgree(false);
  };

  const inp = (k: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input value={f[k]} onChange={set(k)} className={`input ${err[k] ? "err" : ""}`} {...extra} />
  );

  return (
    <>
      <form onSubmit={submit} noValidate className="border border-line bg-white p-5 md:p-7">
        <h2 className="text-[24px]"><T bn="সদস্য ভর্তি ফরম" en="Membership Application" /></h2>
        <p className="text-sm text-muted"><T bn="তারকা (*) চিহ্নিত ঘরগুলো অবশ্যই পূরণ করতে হবে।" en="Fields marked * are required." /></p>

        <fieldset className="mb-5 border border-line p-4">
          <legend className="px-2 font-head font-semibold text-brand-dark"><T bn="সদস্যপদের ধরন" en="Membership type" /></legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {TYPES.map((ty) => (
              <label key={ty.id} className={`flex cursor-pointer items-center gap-2.5 border p-2.5 ${f.type === ty.id ? "border-brand bg-brand-soft" : "border-line"}`}>
                <input type="radio" name="type" value={ty.id} checked={f.type === ty.id} onChange={set("type")} className="accent-brand" />
                <span><b className="block text-[15px]">{t(ty.bn, ty.en)}</b><small className="text-muted">{ty.fee}</small></span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-5 border border-line p-4">
          <legend className="px-2 font-head font-semibold text-brand-dark"><T bn="ব্যক্তিগত তথ্য" en="Personal information" /></legend>
          <div className="grid gap-x-4 sm:grid-cols-[1fr_1fr_130px]">
            <Field label={t("পূর্ণ নাম", "Full name")} required error={err.name}>{inp("name")}</Field>
            <Field label={t("পিতা / স্বামীর নাম", "Father / Husband")} required error={err.father}>{inp("father")}</Field>
            <div className="row-span-2 mb-3.5">
              <span className="label"><T bn="ছবি" en="Photo" /></span>
              <label className="flex h-[120px] cursor-pointer items-center justify-center overflow-hidden border border-dashed border-[#bbb] bg-cream text-center text-xs text-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : <span><T bn="ছবি আপলোড (২MB)" en="Upload (2MB)" /></span>}
                <input type="file" accept="image/*" onChange={onPhoto} className="hidden" />
              </label>
            </div>
            <Field label={t("মোবাইল নম্বর", "Mobile")} required error={err.phone}>{inp("phone", { placeholder: "01XXXXXXXXX", inputMode: "tel" })}</Field>
            <Field label={t("ইমেইল", "Email")} error={err.email}>{inp("email", { type: "email" })}</Field>
            <Field label={t("জাতীয় পরিচয়পত্র নম্বর", "NID number")} required error={err.nid}>{inp("nid", { inputMode: "numeric" })}</Field>
            <Field label={t("জন্ম তারিখ", "Date of birth")} required error={err.dob}>{inp("dob", { type: "date" })}</Field>
            <Field label={t("লিঙ্গ", "Gender")}>
              <select value={f.gender} onChange={set("gender")} className="input"><option>পুরুষ</option><option>নারী</option></select>
            </Field>
            <Field label={t("পেশা", "Occupation")}>{inp("occupation")}</Field>
            <Field label={t("নিকটস্থ শাখা", "Nearest branch")}>
              <select value={f.branch} onChange={set("branch")} className="input">{BRANCHES.map((b) => <option key={b}>{b}</option>)}</select>
            </Field>
            <Field label={t("বর্তমান ঠিকানা", "Present address")} required error={err.address} className="sm:col-span-3">
              <textarea rows={2} value={f.address} onChange={set("address")} className={`input ${err.address ? "err" : ""}`} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="mb-5 border border-line p-4">
          <legend className="px-2 font-head font-semibold text-brand-dark"><T bn="নমিনি" en="Nominee" /></legend>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field label={t("নমিনির নাম", "Nominee name")}>{inp("nominee")}</Field>
            <Field label={t("সম্পর্ক", "Relation")}>{inp("relation")}</Field>
          </div>
        </fieldset>

        <label className="flex items-start gap-2 text-[15px]"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1.5 accent-brand" /><T bn="আমি ঘোষণা করছি যে প্রদত্ত তথ্য সঠিক এবং সোসাইটির গঠনতন্ত্র ও নিয়মাবলি মেনে চলব।" en="I declare that the information is correct and I will abide by the society's constitution." /></label>
        {err.agree && <div className="text-[13px] text-danger">{err.agree}</div>}

        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-5">
          <button className="btn btn-gold"><T bn="আবেদন জমা দিন" en="Submit application" /></button>
          <button type="reset" onClick={() => { setF(empty); setErr({}); setPhoto(null); }} className="btn btn-line"><T bn="রিসেট" en="Reset" /></button>
        </div>
      </form>

      <Modal open={!!done} onClose={() => setDone(null)} title={t("আবেদন জমা হয়েছে", "Application submitted")} footer={<button className="btn btn-sm" onClick={() => setDone(null)}>ঠিক আছে</button>}>
        <div className="mb-3 border border-[#b5d3bb] bg-[#eaf4ec] px-4 py-3 text-[#174d27]">আপনার আবেদন সফলভাবে জমা হয়েছে। যাচাই শেষে সদস্য আইডি ও পোর্টালের পাসওয়ার্ড এসএমএসে পাঠানো হবে।</div>
        <p className="m-0">আবেদন নম্বর: <b className="font-head text-lg text-brand">{done}</b></p>
      </Modal>
    </>
  );
}

export function VolunteerForm() {
  const { t } = useLang();
  const toast = useToast();
  const hash = useHash();
  const ref = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [areas, setAreas] = useState<string[]>([]);
  const AREAS = ["ত্রাণ বিতরণ", "শিক্ষা", "স্বাস্থ্য ক্যাম্প", "আইটি / ডিজাইন", "মাঠ জরিপ"];

  useEffect(() => {
    if (hash === "volunteer") setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth" }), 80);
  }, [hash]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3 || !/^01[3-9]\d{8}$/.test(phone)) return toast(t("নাম ও সঠিক মোবাইল নম্বর দিন", "Enter name and valid mobile"), "err");
    if (!areas.length) return toast(t("অন্তত একটি কাজের ক্ষেত্র বেছে নিন", "Pick at least one area"), "err");
    try {
      const list = JSON.parse(localStorage.getItem("ssms_volunteers") || "[]");
      list.unshift({ name, phone, areas });
      localStorage.setItem("ssms_volunteers", JSON.stringify(list));
    } catch {}
    setName(""); setPhone(""); setAreas([]);
    toast(t("ধন্যবাদ! স্বেচ্ছাসেবক নিবন্ধন সম্পন্ন হয়েছে।", "Thank you! Volunteer registration complete."));
  };

  return (
    <form id="volunteer" ref={ref} onSubmit={submit} className="mt-8 scroll-mt-16 border border-t-4 border-line border-t-gold bg-white p-5 md:p-7">
      <h2 className="text-[22px]"><T bn="স্বেচ্ছাসেবক হোন" en="Become a Volunteer" /></h2>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field label={t("নাম", "Name")} required><input value={name} onChange={(e) => setName(e.target.value)} className="input" /></Field>
        <Field label={t("মোবাইল", "Mobile")} required><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className="input" /></Field>
      </div>
      <span className="label"><T bn="আগ্রহের ক্ষেত্র" en="Areas of interest" /></span>
      <div className="mb-4 flex flex-wrap gap-2">
        {AREAS.map((a) => {
          const on = areas.includes(a);
          return <button type="button" key={a} onClick={() => setAreas(on ? areas.filter((x) => x !== a) : [...areas, a])} className={`border px-3 py-1 text-[14.5px] ${on ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>{on ? "✓ " : ""}{a}</button>;
        })}
      </div>
      <button className="btn"><T bn="নিবন্ধন করুন" en="Register" /></button>
    </form>
  );
}
