import type { Metadata } from "next";
import PilotPage, { pilotMeta } from "@/components/PilotPage";

export const metadata: Metadata = {
  title: pilotMeta.en.title,
  description: pilotMeta.en.description,
  alternates: { canonical: "/pilot", languages: { en: "/pilot", fa: "/fa/pilot", "x-default": "/pilot" } },
};

export default function Page() {
  return <PilotPage lang="en" />;
}
