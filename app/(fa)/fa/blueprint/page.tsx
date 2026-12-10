import type { Metadata } from "next";
import BlueprintPage, { blueprintMeta } from "@/components/BlueprintPage";

export const metadata: Metadata = {
  title: blueprintMeta.fa.title,
  description: blueprintMeta.fa.description,
  alternates: { canonical: "/fa/blueprint", languages: { en: "/blueprint", fa: "/fa/blueprint", "x-default": "/blueprint" } },
};

export default function Page() {
  return <BlueprintPage lang="fa" />;
}
