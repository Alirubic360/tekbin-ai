import type { Metadata } from "next";
import PilotPage, { pilotMeta } from "@/components/PilotPage";

export const metadata: Metadata = {
  title: pilotMeta.fa.title,
  description: pilotMeta.fa.description,
  alternates: { canonical: "/fa/pilot", languages: { en: "/pilot", fa: "/fa/pilot", "x-default": "/pilot" } },
};

export default function Page() {
  return <PilotPage lang="fa" />;
}
