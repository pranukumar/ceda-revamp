import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description: `${SITE.title} — Playbooks, templates, and whitepapers`,
};

export default function Page() {
  return <PlaceholderPage title="Knowledge Hub" />;
}