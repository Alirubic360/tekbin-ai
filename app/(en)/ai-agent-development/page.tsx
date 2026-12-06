import type { Metadata } from "next";
import { serviceSchema } from "@/lib/schema";
import LegalPage from "@/components/LegalPage";
import LegalClauses, { LegalIntro } from "@/components/LegalClauses";

import { agentEn, SERVICE_UPDATED_EN } from "@/lib/service-content";

export const metadata: Metadata = {
  title: agentEn.meta.title,
  description: agentEn.meta.description,
  alternates: { canonical: "/ai-agent-development", languages: { en: "/ai-agent-development", fa: "/fa/ai-agent-development", "x-default": "/ai-agent-development" } },
};

export default function Page() {
  return (
    <LegalPage switchHref="/fa/ai-agent-development" crumb={{ name: agentEn.h1, path: "/ai-agent-development" }} related={[{ label: "Live demo: try the lead-qualifying agent", href: "/agent-demo" }, {label: "n8n automation services", href: "/n8n-automation-services"}, {label: "AI automation for real estate agencies", href: "/ai-automation-for-real-estate"}, {label: "Case study: real estate lead agent", href: "/cases/real-estate-lead-agent"}, {label: "Ask the Tekbin assistant", href: "/assistant"}]} title={agentEn.h1} schema={serviceSchema({ name: agentEn.h1, description: agentEn.meta.description, path: "/ai-agent-development", lang: "en" })} updated={SERVICE_UPDATED_EN}>
      <LegalIntro text={agentEn.intro} />
      <LegalClauses clauses={agentEn.clauses} numbered={false} />
    </LegalPage>
  );
}
