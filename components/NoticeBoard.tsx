"use client";

import { useMemo, useState } from "react";
import { NOTICES, bn, bnDate, bnDay, bnMonShort, type Notice } from "@/lib/data";
import { T, useLang } from "@/lib/i18n";
import { Modal, useHash } from "./ui";

const CATS = ["সব", "সাধারণ", "জরুরি", "সভা", "নিয়োগ", "প্রকল্প"] as const;
const PER = 5;

export function NoticeBoard() {
  const { t } = useLang();
  const hash = useHash();
  const [cat, setCat] = useState<(typeof CATS)[number]>("সব");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Notice | null>(null);

  const [seen, setSeen] = useState("");
  if (hash !== seen) {
    setSeen(hash);
    const m = hash.match(/^n(\d+)$/);
    if (m) setOpen(NOTICES.find((n) => n.id === Number(m[1])) ?? null);
  }

  const list = useMemo(() => NOTICES.filter((n) => (cat === "সব" || n.cat === cat) && (!q || n.title.includes(q) || n.body.includes(q))), [cat, q]);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER, cur * PER);

  const close = () => { setOpen(null); if (location.hash) history.replaceState(null, "", location.pathname); };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button key={c} onClick={() => { setCat(c); setPage(1); }} className={`border px-3.5 py-1 text-[14.5px] font-medium ${cat === c ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>
              {c} {c !== "সব" && <small className="opacity-70">({bn(NOTICES.filter((n) => n.cat === c).length)})</small>}
            </button>
          ))}
        </div>
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder={t("নোটিশ খুঁজুন…", "Search notices…")} className="input ml-auto !w-full sm:!w-64" />
      </div>

      {shown.length === 0 && <div className="border border-dashed border-line bg-white p-8 text-center text-muted"><T bn="কোনো নোটিশ পাওয়া যায়নি" en="No notices found" /></div>}

      {shown.map((n) => (
        <article key={n.id} className="mb-2.5 flex gap-4 border border-line bg-white p-4">
          <div className="h-fit min-w-[62px] border border-brand text-center leading-tight">
            <b className="block bg-brand py-1 font-head text-xl text-white">{bnDay(n.date)}</b>
            <span className="block py-0.5 text-xs">{bnMonShort(n.date)}</span>
          </div>
          <div className="min-w-0 flex-1">
            <span className={`mb-1 inline-block border px-2 text-xs ${n.cat === "জরুরি" ? "border-[#efcfcc] bg-[#fbeceb] text-danger" : n.cat === "নিয়োগ" ? "border-[#eadbb0] bg-[#f7efd9] text-gold-dark" : "border-[#cddccf] bg-brand-soft text-brand"}`}>{n.cat}</span>
            <h3 className="mb-1 text-lg"><button onClick={() => setOpen(n)} className="text-left hover:text-gold-dark">{n.title}</button></h3>
            <p className="mb-1.5 line-clamp-2 text-[15px] text-[#555]">{n.body}</p>
            <button onClick={() => setOpen(n)} className="text-sm font-semibold text-brand"><T bn="বিস্তারিত পড়ুন →" en="Read more →" /></button>
          </div>
        </article>
      ))}

      {pages > 1 && (
        <div className="mt-5 flex justify-center gap-1.5">
          <button disabled={cur === 1} onClick={() => setPage(cur - 1)} className="h-9 min-w-9 border border-line bg-white px-2 disabled:opacity-40">‹</button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`h-9 min-w-9 border font-semibold ${cur === i + 1 ? "border-brand bg-brand text-white" : "border-line bg-white"}`}>{bn(i + 1)}</button>
          ))}
          <button disabled={cur === pages} onClick={() => setPage(cur + 1)} className="h-9 min-w-9 border border-line bg-white px-2 disabled:opacity-40">›</button>
        </div>
      )}

      <Modal open={!!open} onClose={close} title={t("নোটিশ", "Notice")} footer={<><button className="btn btn-line btn-sm" onClick={() => window.print()}><T bn="প্রিন্ট" en="Print" /></button><button className="btn btn-sm" onClick={close}><T bn="বন্ধ করুন" en="Close" /></button></>}>
        {open && (
          <div>
            <div className="mb-2 text-sm text-muted">{bnDate(open.date)} · {open.cat}</div>
            <h3 className="text-xl">{open.title}</h3>
            <p className="mb-4">{open.body}</p>
            <div className="border-t border-line pt-3 text-right text-sm">
              <b>সাধারণ সম্পাদক</b><br />Social Solvency Human Society
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
