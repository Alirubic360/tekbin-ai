import type { Metadata } from "next";
import BlueprintPage, { blueprintMeta } from "@/components/BlueprintPage";

export const metadata: Metadata = {
  title: blueprintMeta.en.title,
  description: blueprintMeta.en.description,
  alternates: { canonical: "/blueprint", languages: { en: "/blueprint", fa: "/fa/blueprint", "x-default": "/blueprint" } },
};

export default function Page() {
  return <BlueprintPage lang="en" />;
}
