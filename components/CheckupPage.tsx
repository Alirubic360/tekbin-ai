import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { webAppSchema } from "@/lib/schema";
import CheckupWidget from "@/components/CheckupWidget";
import { checkupDicts } from "@/lib/checkup-content";
import { en, fa, type Dict } from "@/lib/content";
import { ctaHref, site, type Lang } from "@/lib/site";

export default function CheckupPage({ lang }: { lang: Lang }) {
  const t = checkupDicts[lang];
  const d: Dict = lang === "fa" ? fa : en;
  const path = lang === "fa" ? "/fa/lead-checkup" : "/lead-checkup";
  const other = lang === "fa" ? "/lead-checkup" : "/fa/lead-checkup";
  const pre = lang === "fa" ? "/fa" : "";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: lang === "fa" ? "خانه" : "Home", item: lang === "fa" ? `${site.url}/fa` : site.url },
            { "@type": "ListItem", position: 2, name: t.h1, item: `${site.url}${path}` },
          ],
        }}
      />
      <JsonLd data={webAppSchema({ name: t.h1, description: t.metaDescription, path, lang })} />
      <Navbar t={d} switchHref={other} />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <span className="text-sm text-[#4da3ff]">{t.badge}</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{t.h1}</h1>
        <p className="mt-4 text-white/65">{t.intro}</p>
        <p className="mt-2 text-xs text-white/55">{t.privacyNote}</p>
        <div className="mt-10">
          <CheckupWidget t={t} />
        </div>

        <section className="mt-16 space-y-8" aria-labelledby="explain-h">
          <h2 id="explain-h" className="text-2xl font-semibold tracking-tight">{t.explain.title}</h2>
          <div>
            <h3 className="text-lg font-medium">{t.explain.scoreTitle}</h3>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-white/70">
              {t.explain.score.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium">{t.explain.bandsTitle}</h3>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-white/70">
              {t.explain.bands.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium">{t.explain.whyTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{t.explain.why}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium">{t.explain.limitsTitle}</h3>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-white/70">
              {t.explain.limits.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium">{t.explain.faqTitle}</h3>
            <dl className="mt-3 space-y-4 text-sm leading-relaxed">
              {t.explain.faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-medium text-white/85">{f.q}</dt>
                  <dd className="mt-1 text-white/70">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <nav aria-label={lang === "fa" ? "ادامه مسیر" : "Next steps"} className="mt-12 space-y-2 border-t border-white/10 pt-6 text-sm">
          <p><a className="text-[#4da3ff] underline underline-offset-2" href={`${pre}/ai-automation-for-real-estate`}>{lang === "fa" ? "اتوماسیون هوش مصنوعی برای آژانس‌های املاک" : "AI automation for real estate agencies"}</a></p>
          <p><a className="text-[#4da3ff] underline underline-offset-2" href={`${pre}/cases/real-estate-lead-agent`}>{lang === "fa" ? "نمونه کار: ایجنت غربال سرنخ املاک" : "Case study: real estate lead agent"}</a></p>
          <p><a className="text-[#4da3ff] underline underline-offset-2" href={`${pre}/agent-demo`}>{lang === "fa" ? "دموی زنده: ایجنت غربال سرنخ را امتحان کنید" : "Live demo: try the lead-qualifying agent"}</a></p>
          <p><a className="text-[#4da3ff] underline underline-offset-2" href={`${pre}/ai-agent-development`}>{lang === "fa" ? "خدمات ساخت ایجنت هوش مصنوعی" : "AI agent development services"}</a></p>
          <p><a className="text-[#4da3ff] underline underline-offset-2" href={ctaHref(lang)}>{lang === "fa" ? "شرح پروژه را بفرستید" : "Send a project brief"}</a></p>
        </nav>
      </main>
      <Footer t={d} />
    </>
  );
}
