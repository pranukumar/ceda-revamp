import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Knowledge Hub",
  description: "Knowledge hub for playbooks, templates, guidance notes, and whitepapers.",
  path: "/knowledge-hub",
});

export default function Page() {
  return <PlaceholderPage title="Knowledge Hub" />;
}
