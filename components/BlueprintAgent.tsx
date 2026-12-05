"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { channels, detectByRules, plan, processes, risks, toText, type ChannelId, type Detected, type ProcessId, type RiskId } from "@/lib/blueprint";
import { ctaHref, type Lang } from "@/lib/site";

const ui = {
  en: { desc: "Describe one repetitive process (sent to our server and, if enabled, a model provider; no passwords or personal data)", read: "Read my description", reading: "Reading…", llm: "Read by a language model; check the ticks below.", rules: "Matched with keyword rules; check the ticks below.", process: "Process", channels: "Tools and channels", risks: "Sensitive points", vol: "Items per month", min: "Minutes per item today", out: "Your first blueprint", guards: "Safeguards", tests: "Acceptance tests", hours: "Hours you spend on this per month, from your numbers (not a savings promise):", copy: "Copy blueprint", copied: "Copied", pilot: "Try lead response free for 14 days", send: "Send it with your brief", note: "A first draft, not a proposal. Scope and price are agreed in writing." },
  fa: { desc: "یک کار تکراری را توضیح دهید (متن به سرور ما و در صورت فعال بودن به ارائه‌دهنده‌ی مدل می‌رود؛ رمز و اطلاعات شخصی ننویسید)", read: "توضیحم را بخوان", reading: "در حال خواندن…", llm: "یک مدل زبانی خواند؛ تیک‌های پایین را کنترل کنید.", rules: "با قانون‌های کلیدواژه‌ای تطبیق شد؛ تیک‌های پایین را کنترل کنید.", process: "فرایند", channels: "ابزارها و کانال‌ها", risks: "نقاط حساس", vol: "تعداد در ماه", min: "دقیقه برای هر مورد (امروز)", out: "نقشه‌ی اولیه‌ی شما", guards: "کنترل‌های ایمنی", tests: "آزمون‌های پذیرش", hours: "ساعتی که طبق عددهای خودتان در ماه صرف این کار می‌شود (وعده‌ی صرفه‌جویی نیست):", copy: "کپی نقشه", copied: "کپی شد", pilot: "پاسخ به سرنخ را ۱۴ روز رایگان آزمایش کنید", send: "همراه درخواست مشاوره بفرستید", note: "پیش‌نویس اولیه است، نه پیشنهاد رسمی. محدوده و قیمت مکتوب توافق می‌شود." },
};
const field = "w-full rounded-lg border border-white/15 bg-black/40 p-3 text-sm";

export default function BlueprintAgent({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"llm" | "rules" | null>(null);
  const [proc, setProc] = useState<ProcessId>("lead");
  const [ch, setCh] = useState<ChannelId[]>([]);
  const [rk, setRk] = useState<RiskId[]>([]);
  const [vol, setVol] = useState("");
  const [min, setMin] = useState("");
  const [copied, setCopied] = useState(false);
  const input = { process: proc, channels: ch, risks: rk, perMonth: Number(vol), minutes: Number(min) };
  const b = plan(input, lang);

  async function read() {
    setBusy(true);
    let d: Detected = detectByRules(text);
    let m: "llm" | "rules" = "rules";
    try {
      const r = await fetch("/api/blueprint", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
      const j = (await r.json()) as { mode?: string; detected?: Detected };
      if (r.ok && j.mode === "llm" && j.detected) { d = j.detected; m = "llm"; }
    } catch { /* offline or static preview: keep the rule result */ }
    setProc(d.process ?? "other"); setCh(d.channels); setRk(d.risks); setMode(m); setCopied(false); setBusy(false);
  }
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const checks = <K extends string>(title: string, map: Record<K, { label: { en: string; fa: string } }>, sel: K[], set: (v: K[]) => void) => (
    <fieldset>
      <legend className="mb-2 text-sm text-white/70">{title}</legend>
      <div className="flex flex-wrap gap-3">
        {(Object.keys(map) as K[]).map((k) => (
          <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={sel.includes(k)} onChange={() => set(toggle(sel, k))} />{map[k].label[lang]}</label>
        ))}
      </div>
    </fieldset>
  );
  const list = (title: string, items: string[]) => items.length > 0 && (
    <div><h3 className="font-medium">{title}</h3><ol className="mt-2 list-decimal space-y-1 ps-5 text-sm text-white/70">{items.map((x) => <li key={x}>{x}</li>)}</ol></div>
  );

  return (
    <div className="grid gap-6">
      <div className="glass-card space-y-5 p-6">
        <label className="block text-sm text-white/70">{t.desc}
          <textarea className={`${field} mt-2`} rows={3} maxLength={600} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <Button size="sm" onClick={read} disabled={busy || !text.trim()}>{busy ? t.reading : t.read}</Button>
        <p aria-live="polite" className="text-xs text-white/50">{mode ? t[mode] : ""}</p>
        <label className="block text-sm text-white/70">{t.process}
          <select className={`${field} mt-2`} value={proc} onChange={(e) => setProc(e.target.value as ProcessId)}>
            {(Object.keys(processes) as ProcessId[]).map((p) => <option key={p} value={p}>{processes[p].label[lang]}</option>)}
          </select>
        </label>
        {checks(t.channels, channels, ch, setCh)}
        {checks(t.risks, risks, rk, setRk)}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm text-white/70">{t.vol}<input type="number" min="0" className={`${field} mt-2`} value={vol} onChange={(e) => setVol(e.target.value)} /></label>
          <label className="text-sm text-white/70">{t.min}<input type="number" min="0" className={`${field} mt-2`} value={min} onChange={(e) => setMin(e.target.value)} /></label>
        </div>
      </div>
      <section className="glass-card space-y-5 p-6">
        <h2 className="text-xl font-medium">{t.out}</h2>
        {list(processes[proc].label[lang], b.steps)}
        {list(t.guards, b.guards)}
        {list(t.tests, b.tests)}
        <p className="text-[#4da3ff]">{b.planNote}</p>
        {b.hours !== null && <p className="text-sm text-white/70">{t.hours} <strong>{b.hours}</strong></p>}
        <div className="flex flex-wrap gap-3">
          <Button size="sm" onClick={() => navigator.clipboard.writeText(toText(input, b, lang)).then(() => setCopied(true), () => {})}>{copied ? t.copied : t.copy}</Button>
          <Button size="sm" asChild><a href={ctaHref(lang)}>{t.send}</a></Button>
          <Button size="sm" asChild><a href={lang === "fa" ? "/fa/pilot" : "/pilot"}>{t.pilot}</a></Button>
        </div>
        <p className="text-xs text-white/50">{t.note}</p>
      </section>
    </div>
  );
}
