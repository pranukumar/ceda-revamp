import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description: `${SITE.title} — Outcomes and delivery proofs`,
};

export default function Page() {
  return <PlaceholderPage title="Case Studies & Impact" />;
}