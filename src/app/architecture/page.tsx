import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Architecture",
  description: "Architecture content placeholder pending approved publication.",
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <PlaceholderPage
      title="Architecture"
      subtitle="Detailed architecture documents will be published after formal review and approval."
    />
  );
}
