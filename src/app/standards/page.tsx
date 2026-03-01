import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Standards",
  description: "Standards repository placeholder pending approved publication.",
  path: "/standards",
});

export default function StandardsPage() {
  return (
    <PlaceholderPage
      title="Standards"
      subtitle="Standards and framework documents will be published once approved for public release."
    />
  );
}
