import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PilotForm from "@/components/PilotForm";
import { en, fa } from "@/lib/content";
import type { Lang } from "@/lib/site";

export const pilotMeta = {
  en: { title: "Free 14-day lead-response pilot", description: "Test an AI lead-response agent on one channel for 14 days, up to 100 conversations. No card, no auto-renewal." },
  fa: { title: "پایلوت رایگان ۱۴ روزه‌ی پاسخ به سرنخ", description: "ایجنت پاسخ به سرنخ را ۱۴ روز روی یک کانال و تا ۱۰۰ گفتگو آزمایش کنید. بدون کارت بانکی و بدون تمدید خودکار." },
};
const copy = {
  en: { inc: "What is included", items: ["One channel, set up with you", "Asks about need, budget, timing and area", "Labels each lead hot, warm or cold", "Up to 100 conversations in 14 days", "We take up to 4 businesses a month, because the team is small"], next: "After the pilot", plans: ["Starter (from $1,000): keep the workflow running, up to 3 connections", "Pro (from $3,000): more channels, follow-ups, human approval, CRM"], note: "The assistant says it is an AI. Replies can be wrong; hot leads should be handled by a person. We make no sales promise." },
  fa: { inc: "چه چیزی دریافت می‌کنید", items: ["یک کانال که همراه شما راه‌اندازی می‌شود", "پرسیدن نیاز، بودجه، زمان و منطقه", "برچسب داغ، گرم یا سرد برای هر سرنخ", "تا ۱۰۰ گفتگو در ۱۴ روز", "چون تیم کوچک است، هر ماه حداکثر ۴ کسب‌وکار می‌پذیریم"], next: "بعد از پایلوت", plans: ["Starter (از ۱۰۰۰ دلار): ادامه‌ی کار همان گردش‌کار، تا ۳ اتصال", "Pro (از ۳۰۰۰ دلار): کانال‌های بیشتر، پیگیری، تأیید انسانی و CRM"], note: "دستیار خود را هوش مصنوعی معرفی می‌کند. پاسخ ممکن است خطا داشته باشد و سرنخ داغ را باید انسان پیگیری کند. وعده‌ی فروش نمی‌دهیم." },
};

export default function PilotPage({ lang }: { lang: Lang }) {
  const m = pilotMeta[lang], c = copy[lang], d = lang === "fa" ? fa : en;
  const list = (title: string, items: string[]) => (
    <section className="mb-8"><h2 className="text-xl font-medium">{title}</h2><ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-white/70">{items.map((x) => <li key={x}>{x}</li>)}</ul></section>
  );
  return (
    <>
      <Navbar t={d} switchHref={lang === "fa" ? "/pilot" : "/fa/pilot"} />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{m.title}</h1>
        <p className="mb-10 mt-4 text-white/65">{m.description}</p>
        {list(c.inc, c.items)}
        {list(c.next, c.plans)}
        <PilotForm lang={lang} />
        <p className="mt-4 text-xs text-white/50">{c.note} <a className="underline" href={lang === "fa" ? "/fa/privacy" : "/privacy"}>{lang === "fa" ? "حریم خصوصی" : "Privacy"}</a></p>
      </main>
      <Footer t={d} />
    </>
  );
}
