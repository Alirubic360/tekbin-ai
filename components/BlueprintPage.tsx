import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import BlueprintAgent from "@/components/BlueprintAgent";
import { webAppSchema } from "@/lib/schema";
import { en, fa } from "@/lib/content";
import type { Lang } from "@/lib/site";

export const blueprintMeta = {
  en: { title: "Free automation blueprint agent", description: "Describe one repetitive task and get a first automation blueprint: steps, human approval points, acceptance tests and the closest plan." },
  fa: { title: "ایجنت رایگان طراحی نقشه‌ی اتوماسیون", description: "یک کار تکراری را توضیح دهید و نقشه‌ی اولیه‌ی اتوماسیون بگیرید: مراحل، نقاط تأیید انسانی، آزمون‌های پذیرش و پلن نزدیک." },
};
// Evidence a visitor can verify. Keep each label as honest as the page it links to.
const proof = {
  en: { title: "Check our work yourself", items: [["/agent-demo", "Live lead-agent demo (partly simulated, each step is labelled)"], ["/downloads/tekbin-lead-qualifier.workflow.json", "Download the n8n workflow (tested with fake servers, not real providers)"], ["/cases/real-estate-lead-agent", "Case study: figures reported by us for one client"], ["/assistant", "Ask the documentation assistant"]] },
  fa: { title: "کار ما را خودتان بررسی کنید", items: [["/fa/agent-demo", "دموی زنده‌ی ایجنت سرنخ (بخشی شبیه‌سازی است و هر گام برچسب دارد)"], ["/downloads/tekbin-lead-qualifier.workflow.json", "دانلود گردش‌کار n8n (با سرورهای ساختگی آزمایش شده، نه سرویس واقعی)"], ["/fa/cases/real-estate-lead-agent", "نمونه کار: عددهای گزارش‌شده توسط ما برای یک مشتری"], ["/fa/assistant", "از دستیار مستندات بپرسید"]] },
};

export default function BlueprintPage({ lang }: { lang: Lang }) {
  const m = blueprintMeta[lang];
  const d = lang === "fa" ? fa : en;
  return (
    <>
      <JsonLd data={webAppSchema({ name: m.title, description: m.description, path: lang === "fa" ? "/fa/blueprint" : "/blueprint", lang })} />
      <Navbar t={d} switchHref={lang === "fa" ? "/blueprint" : "/fa/blueprint"} />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{m.title}</h1>
        <p className="mb-10 mt-4 max-w-2xl text-white/65">{m.description}</p>
        <BlueprintAgent lang={lang} />
        <section className="mt-12">
          <h2 className="text-xl font-medium">{proof[lang].title}</h2>
          <ul className="mt-3 space-y-2 text-sm">{proof[lang].items.map(([href, label]) => <li key={href}><a className="text-[#4da3ff] underline underline-offset-2" href={href}>{label}</a></li>)}</ul>
        </section>
      </main>
      <Footer t={d} />
    </>
  );
}
