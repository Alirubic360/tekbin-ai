"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { site, type Lang } from "@/lib/site";

// n8n production webhook of the "Tekbin 14-Day Lead Pilot" workflow (public endpoint, not a secret).
const endpoint = (process.env.NEXT_PUBLIC_PILOT_URL ?? "").trim() || "https://rubic360.app.n8n.cloud/webhook/tekbin-pilot-apply";

const ui = {
  en: { name: "Your name", business: "Business", email: "Work email", channel: "Channel to test", leads: "Inbound leads or messages per month", process: "What should it answer? (optional)", consent: "I agree that these details are stored in n8n Cloud to review my application. See the privacy policy.", send: "Apply for the free pilot", sending: "Sending…", done: "Application received. We will reply by email.", dup: "This email has already applied.", low: "Application received. The pilot is aimed at 20 or more messages a month, so we may suggest another option.", fail: "Could not send. Please email", form: "Website form" },
  fa: { name: "نام شما", business: "کسب‌وکار", email: "ایمیل", channel: "کانال مورد آزمایش", leads: "تعداد سرنخ یا پیام ورودی در ماه", process: "ایجنت به چه چیزی پاسخ دهد؟ (اختیاری)", consent: "موافقم این اطلاعات برای بررسی درخواست در n8n Cloud ذخیره شود. سیاست حریم خصوصی را ببینید.", send: "درخواست پایلوت رایگان", sending: "در حال ارسال…", done: "درخواست شما ثبت شد. با ایمیل پاسخ می‌دهیم.", dup: "با این ایمیل قبلاً درخواست ثبت شده است.", low: "درخواست ثبت شد. پایلوت برای دست‌کم ۲۰ پیام در ماه است و شاید گزینه‌ی دیگری پیشنهاد کنیم.", fail: "ارسال نشد. لطفاً ایمیل بزنید:", form: "فرم سایت" },
};
const field = "mt-2 w-full rounded-lg border border-white/15 bg-black/40 p-3 text-sm";

export default function PilotForm({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [state, setState] = useState<"idle" | "busy" | "done" | "dup" | "low" | "fail">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(f), monthlyLeads: Number(f.get("monthlyLeads")), consent: f.get("consent") === "on", lang }) });
      const j = (await r.json()) as { ok?: boolean; duplicate?: boolean; qualified?: boolean };
      if (!r.ok || !j.ok) return setState("fail");
      setState(j.duplicate ? "dup" : j.qualified === false ? "low" : "done");
    } catch { setState("fail"); }
  }
  if (state === "done" || state === "dup" || state === "low") return <p role="status" className="glass-card p-6">{t[state]}</p>;
  const input = (name: string, label: string, type = "text", max = 120) => (
    <label className="block text-sm text-white/70">{label}<input name={name} type={type} required maxLength={max} min={type === "number" ? 0 : undefined} className={field} /></label>
  );
  return (
    <form onSubmit={submit} className="glass-card space-y-4 p-6">
      {input("contactName", t.name, "text", 80)}
      {input("business", t.business)}
      {input("email", t.email, "email")}
      <label className="block text-sm text-white/70">{t.channel}
        <select name="channel" className={field}><option value="form">{t.form}</option><option value="telegram">Telegram</option><option value="bale">{lang === "fa" ? "بله" : "Bale"}</option><option value="whatsapp">WhatsApp Business</option></select>
      </label>
      {input("monthlyLeads", t.leads, "number")}
      <label className="block text-sm text-white/70">{t.process}<textarea name="process" rows={3} maxLength={600} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex gap-2 text-sm text-white/70"><input name="consent" type="checkbox" required />{t.consent}</label>
      <Button size="sm" type="submit" disabled={state === "busy"}>{state === "busy" ? t.sending : t.send}</Button>
      <p aria-live="polite" className="text-sm text-red-300">{state === "fail" ? <>{t.fail} <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></> : null}</p>
    </form>
  );
}
